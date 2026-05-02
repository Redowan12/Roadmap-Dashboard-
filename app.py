from flask import Flask, request, jsonify, render_template, session, redirect
from flask_cors import CORS
from flask_socketio import SocketIO, emit, join_room, leave_room
from zoneinfo import ZoneInfo
import psycopg2
from psycopg2 import pool
import psycopg2.extras
import hashlib
import os
from datetime import datetime, date, timedelta
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'roadmap-secret-key')
CORS(app, supports_credentials=True)
socketio = SocketIO(
    app,
    cors_allowed_origins="*",
    manage_session=False,
    async_mode='eventlet',
    logger=False,
    engineio_logger=False
)
DATABASE_URL = os.environ.get('DATABASE_URL')

def calculate_level(xp):
    return int((xp / 50) ** 0.5) + 1

def now_bd():
    return datetime.now(ZoneInfo("Asia/Dhaka"))

def get_db():
    conn = psycopg2.connect(DATABASE_URL, sslmode="require")
    conn.cursor_factory = psycopg2.extras.RealDictCursor
    return conn



db_pool = None

def init_pool():
    global db_pool
    db_pool = psycopg2.pool.ThreadedConnectionPool(
        minconn=1,
        maxconn=10,
        dsn=os.environ.get('DATABASE_URL'),
        sslmode='require'
    )

def get_db():
    conn = db_pool.getconn()
    conn.cursor_factory = psycopg2.extras.RealDictCursor
    return conn

def release_db(conn):
    db_pool.putconn(conn)






def init_db():
    conn = get_db()
    cur = conn.cursor()
    cur.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            display_name TEXT DEFAULT '',
            avatar_data TEXT DEFAULT '',
            xp INTEGER DEFAULT 0,
            level INTEGER DEFAULT 1,
            created_at TIMESTAMP DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS progress (
            id SERIAL PRIMARY KEY,
            user_id INTEGER NOT NULL REFERENCES users(id),
            track_id TEXT NOT NULL,
            day_id TEXT NOT NULL,
            done INTEGER DEFAULT 0,
            start_date TEXT DEFAULT '',
            note TEXT DEFAULT '',
            updated_at TIMESTAMP DEFAULT NOW(),
            UNIQUE(user_id, track_id, day_id)
        );
        CREATE TABLE IF NOT EXISTS activity (
            id SERIAL PRIMARY KEY,
            user_id INTEGER NOT NULL REFERENCES users(id),
            activity_date TEXT NOT NULL,
            completions INTEGER DEFAULT 0,
            UNIQUE(user_id, activity_date)
        );
        CREATE TABLE IF NOT EXISTS badges (
            id SERIAL PRIMARY KEY,
            user_id INTEGER NOT NULL REFERENCES users(id),
            badge_id TEXT NOT NULL,
            earned_at TIMESTAMP DEFAULT NOW(),
            UNIQUE(user_id, badge_id)
        );
        CREATE TABLE IF NOT EXISTS conversations (
            id SERIAL PRIMARY KEY,
            user1_id INTEGER REFERENCES users(id),
            user2_id INTEGER REFERENCES users(id),
            created_at TIMESTAMP DEFAULT NOW(),
            UNIQUE(user1_id, user2_id)
        );
        CREATE TABLE IF NOT EXISTS direct_messages (
            id SERIAL PRIMARY KEY,
            conversation_id INTEGER REFERENCES conversations(id),
            sender_id INTEGER REFERENCES users(id),
            content TEXT NOT NULL,
            sent_at TIMESTAMP DEFAULT NOW(),
            is_read BOOLEAN DEFAULT FALSE
        );
        CREATE TABLE IF NOT EXISTS track_messages (
            id SERIAL PRIMARY KEY,
            track_id TEXT NOT NULL,
            sender_id INTEGER REFERENCES users(id),
            content TEXT NOT NULL,
            sent_at TIMESTAMP DEFAULT NOW()
        );
    ''')
    conn.commit()
    cur.close()
    release_db(conn)

def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()

def record_activity(cur, user_id):
    today = now_bd().date().isoformat()
    cur.execute('''
        INSERT INTO activity (user_id, activity_date, completions)
        VALUES (%s, %s, 1)
        ON CONFLICT(user_id, activity_date)
        DO UPDATE SET completions = activity.completions + 1
    ''', (user_id, today))

def compute_streak(cur, user_id):
    cur.execute(
        'SELECT activity_date FROM activity WHERE user_id = %s ORDER BY activity_date DESC',
        (user_id,)
    )
    rows = cur.fetchall()
    if not rows:
        return 0, 0
    dates = [date.fromisoformat(r['activity_date']) for r in rows]
    today = now_bd().date()
    date_set = set(dates)
    current = 0
    check = today
    while check in date_set:
        current += 1
        check -= timedelta(days=1)
    if today not in date_set:
        check = today - timedelta(days=1)
        current = 0
        while check in date_set:
            current += 1
            check -= timedelta(days=1)
    longest = 1
    streak = 1
    for i in range(1, len(dates)):
        if (dates[i-1] - dates[i]).days == 1:
            streak += 1
            longest = max(longest, streak)
        else:
            streak = 1
    longest = max(longest, current)
    return current, longest

# ── AUTH ──

@app.route('/auth')
def auth_page():
    return render_template('auth.html')


@app.route('/')
def index():
    # Login না থাকলে auth page এ redirect
    if 'user_id' not in session:
        return redirect('/auth')
    return render_template('index.html')

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    email = data.get('email', '').strip().lower()
    password = data.get('password', '')
    if not email or not password:
        return jsonify({'error': 'Email and password required'}), 400
    if len(password) < 6:
        return jsonify({'error': 'Password must be at least 6 characters'}), 400
    conn = get_db()
    cur = conn.cursor()
    try:
        cur.execute('INSERT INTO users (email, password_hash) VALUES (%s, %s)',
                    (email, hash_password(password)))
        conn.commit()
        cur.execute('SELECT id, email FROM users WHERE email = %s', (email,))
        user = cur.fetchone()
        session['user_id'] = user['id']
        session['email'] = user['email']
        return jsonify({'success': True, 'email': user['email'], 'user_id': user['id']})
    except psycopg2.IntegrityError:
        return jsonify({'error': 'Email already registered'}), 409
    finally:
        cur.close()
        release_db(conn)

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email', '').strip().lower()
    password = data.get('password', '')
    conn = get_db()
    cur = conn.cursor()
    cur.execute('SELECT id, email FROM users WHERE email = %s AND password_hash = %s',
                (email, hash_password(password)))
    user = cur.fetchone()
    cur.close()
    release_db(conn)
    if not user:
        return jsonify({'error': 'Invalid email or password'}), 401
    session['user_id'] = user['id']
    session['email'] = user['email']
    return jsonify({'success': True, 'email': user['email'], 'user_id': user['id']})

@app.route('/api/logout', methods=['POST'])
def logout():
    session.clear()
    return jsonify({'success': True})

@app.route('/api/me')
def me():
    if 'user_id' not in session:
        return jsonify({'logged_in': False})
    return jsonify({'logged_in': True, 'email': session['email'], 'user_id': session['user_id']})

# ── PROFILE ──
@app.route('/api/profile', methods=['GET'])
def get_profile():
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    conn = get_db()
    cur = conn.cursor()
    cur.execute('SELECT email, display_name, avatar_data, xp, level FROM users WHERE id=%s',
                (session['user_id'],))
    user = cur.fetchone()
    cur.close()
    release_db(conn)
    return jsonify({
        'email': user['email'],
        'display_name': user['display_name'] or '',
        'avatar_data': user['avatar_data'] or '',
        'xp': user['xp'],
        'level': user['level']
    })

@app.route('/api/profile', methods=['POST'])
def update_profile():
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    data = request.json
    display_name = data.get('display_name', '').strip()
    avatar_data = data.get('avatar_data', '')
    if len(avatar_data) > 2 * 1024 * 1024:
        return jsonify({'error': 'Image too large. Max 2MB'}), 400
    conn = get_db()
    cur = conn.cursor()
    cur.execute('UPDATE users SET display_name=%s, avatar_data=%s WHERE id=%s',
                (display_name, avatar_data, session['user_id']))
    conn.commit()
    cur.close()
    release_db(conn)
    return jsonify({'success': True, 'display_name': display_name})

# ── PROGRESS ──
@app.route('/api/progress', methods=['GET'])
def get_progress():
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    conn = get_db()
    cur = conn.cursor()
    cur.execute('SELECT track_id, day_id, done, start_date, note FROM progress WHERE user_id = %s',
                (session['user_id'],))
    rows = cur.fetchall()
    cur.close()
    release_db(conn)
    result = {}
    for row in rows:
        key = f"{row['track_id']}_{row['day_id']}"
        result[key] = {'done': bool(row['done']), 'start_date': row['start_date'], 'note': row['note']}
    return jsonify(result)

@app.route('/api/progress', methods=['POST'])
def save_progress():
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    data = request.json
    track_id = data.get('track_id')
    day_id = data.get('day_id')
    done = 1 if data.get('done') else 0
    start_date = data.get('start_date', '')
    note = data.get('note', '')
    now = now_bd().isoformat()
    conn = get_db()
    cur = conn.cursor()
    cur.execute('SELECT done FROM progress WHERE user_id=%s AND track_id=%s AND day_id=%s',
                (session['user_id'], track_id, day_id))
    prev = cur.fetchone()
    prev_done = prev['done'] if prev else 0
    cur.execute('''
        INSERT INTO progress (user_id, track_id, day_id, done, start_date, note, updated_at)
        VALUES (%s, %s, %s, %s, %s, %s, %s)
        ON CONFLICT(user_id, track_id, day_id) DO UPDATE SET
            done=EXCLUDED.done, start_date=EXCLUDED.start_date,
            note=EXCLUDED.note, updated_at=EXCLUDED.updated_at
    ''', (session['user_id'], track_id, day_id, done, start_date, note, now))
    if done and not prev_done:
        record_activity(cur, session['user_id'])
        cur.execute('UPDATE users SET xp = xp + 10 WHERE id=%s', (session['user_id'],))
    cur.execute('SELECT xp FROM users WHERE id=%s', (session['user_id'],))
    user = cur.fetchone()
    new_level = calculate_level(user['xp'])
    cur.execute('UPDATE users SET level=%s WHERE id=%s', (new_level, session['user_id']))
    conn.commit()
    cur.close()
    release_db(conn)
    return jsonify({'success': True})

@app.route('/api/streak')
def get_streak():
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    conn = get_db()
    cur = conn.cursor()
    current, longest = compute_streak(cur, session['user_id'])
    cur.close()
    release_db(conn)
    return jsonify({'current': current, 'longest': longest})

@app.route('/api/activity')
def get_activity():
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    conn = get_db()
    cur = conn.cursor()
    cur.execute('''SELECT activity_date, SUM(completions) as count
                   FROM activity WHERE user_id = %s
                   GROUP BY activity_date''', (session['user_id'],))
    rows = cur.fetchall()
    cur.close()
    release_db(conn)
    return jsonify([{"date": r["activity_date"], "count": r["count"]} for r in rows])

@app.route('/api/activity-30')
def activity_30():
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    conn = get_db()
    cur = conn.cursor()
    today = now_bd().date()
    last_30 = [today - timedelta(days=i) for i in range(29, -1, -1)]
    cur.execute('''SELECT activity_date, SUM(completions) as count
                   FROM activity WHERE user_id = %s
                   GROUP BY activity_date''', (session['user_id'],))
    rows = cur.fetchall()
    cur.close()
    release_db(conn)
    db_map = {r['activity_date']: r['count'] for r in rows}
    return jsonify([{"date": d.isoformat(), "count": db_map.get(d.isoformat(), 0)} for d in last_30])

@app.route('/api/badges', methods=['GET'])
def get_badges():
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    conn = get_db()
    cur = conn.cursor()
    cur.execute('SELECT badge_id, earned_at FROM badges WHERE user_id = %s', (session['user_id'],))
    rows = cur.fetchall()
    cur.close()
    release_db(conn)
    return jsonify([{'badge_id': r['badge_id'], 'earned_at': str(r['earned_at'])} for r in rows])

@app.route('/api/badges', methods=['POST'])
def award_badge():
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    data = request.json
    badge_id = data.get('badge_id')
    if not badge_id:
        return jsonify({'error': 'badge_id required'}), 400
    conn = get_db()
    cur = conn.cursor()
    try:
        cur.execute('INSERT INTO badges (user_id, badge_id) VALUES (%s, %s)',
                    (session['user_id'], badge_id))
        conn.commit()
        return jsonify({'success': True, 'new': True})
    except psycopg2.IntegrityError:
        conn.rollback()
        return jsonify({'success': True, 'new': False})
    finally:
        cur.close()
        release_db(conn)

@app.route('/api/add-xp', methods=['POST'])
def add_xp():
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    data = request.json
    xp_gain = data.get('xp', 0)
    conn = get_db()
    cur = conn.cursor()
    cur.execute('SELECT xp, level FROM users WHERE id=%s', (session['user_id'],))
    user = cur.fetchone()
    new_xp = user['xp'] + xp_gain
    new_level = calculate_level(new_xp)
    cur.execute('UPDATE users SET xp=%s, level=%s WHERE id=%s',
                (new_xp, new_level, session['user_id']))
    conn.commit()
    cur.close()
    release_db(conn)
    return jsonify({"xp": new_xp, "level": new_level})

@app.route('/api/user-stats')
def user_stats():
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    conn = get_db()
    cur = conn.cursor()
    cur.execute('SELECT xp, level FROM users WHERE id=%s', (session['user_id'],))
    user = cur.fetchone()
    cur.close()
    release_db(conn)
    return jsonify({"xp": user['xp'], "level": user['level']})

# ── USERS LIST (for DM) ──
@app.route('/api/users')
def get_users():
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    conn = get_db()
    cur = conn.cursor()
    cur.execute('''SELECT id, email, display_name, avatar_data
                   FROM users WHERE id != %s
                   ORDER BY display_name, email''', (session['user_id'],))
    rows = cur.fetchall()
    cur.close()
    release_db(conn)
    return jsonify([{
        'id': r['id'],
        'email': r['email'],
        'display_name': r['display_name'] or r['email'].split('@')[0],
        'avatar_data': r['avatar_data'] or ''
    } for r in rows])

# ── DIRECT MESSAGES ──
@app.route('/api/dm/<int:other_user_id>', methods=['GET'])
def get_dm(other_user_id):
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    me = session['user_id']
    u1, u2 = min(me, other_user_id), max(me, other_user_id)
    conn = get_db()
    cur = conn.cursor()
    # conversation খোঁজো বা বানাও
    cur.execute('SELECT id FROM conversations WHERE user1_id=%s AND user2_id=%s', (u1, u2))
    conv = cur.fetchone()
    if not conv:
        cur.execute('INSERT INTO conversations (user1_id, user2_id) VALUES (%s, %s) RETURNING id',
                    (u1, u2))
        conv = cur.fetchone()
        conn.commit()
    conv_id = conv['id']
    # messages load
    cur.execute('''
        SELECT dm.id, dm.content, dm.sent_at, dm.is_read,
               dm.sender_id, u.display_name, u.avatar_data, u.email
        FROM direct_messages dm
        JOIN users u ON dm.sender_id = u.id
        WHERE dm.conversation_id = %s
        ORDER BY dm.sent_at ASC
        LIMIT 100
    ''', (conv_id,))
    msgs = cur.fetchall()
    # unread mark as read
    cur.execute('''UPDATE direct_messages SET is_read=TRUE
                   WHERE conversation_id=%s AND sender_id!=%s AND is_read=FALSE''',
                (conv_id, me))
    conn.commit()
    cur.close()
    release_db(conn)
    return jsonify({
        'conv_id': conv_id,
        'messages': [{
            'id': m['id'],
            'content': m['content'],
            'sent_at': str(m['sent_at']),
            'sender_id': m['sender_id'],
            'sender_name': m['display_name'] or m['email'].split('@')[0],
            'avatar': m['avatar_data'] or '',
            'is_read': m['is_read']
        } for m in msgs]
    })

# ── TRACK GROUP CHAT ──
@app.route('/api/track-chat/<track_id>', methods=['GET'])
def get_track_chat(track_id):
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    conn = get_db()
    cur = conn.cursor()
    cur.execute('''
        SELECT tm.id, tm.content, tm.sent_at, tm.sender_id,
               u.display_name, u.avatar_data, u.email
        FROM track_messages tm
        JOIN users u ON tm.sender_id = u.id
        WHERE tm.track_id = %s
        ORDER BY tm.sent_at ASC
        LIMIT 100
    ''', (track_id,))
    msgs = cur.fetchall()
    cur.close()
    release_db(conn)
    return jsonify([{
        'id': m['id'],
        'content': m['content'],
        'sent_at': str(m['sent_at']),
        'sender_id': m['sender_id'],
        'sender_name': m['display_name'] or m['email'].split('@')[0],
        'avatar': m['avatar_data'] or ''
    } for m in msgs])

# ── UNREAD COUNT ──
@app.route('/api/unread-count')
def unread_count():
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    me = session['user_id']
    conn = get_db()
    cur = conn.cursor()
    cur.execute('''
        SELECT COUNT(*) as cnt FROM direct_messages dm
        JOIN conversations c ON dm.conversation_id = c.id
        WHERE (c.user1_id=%s OR c.user2_id=%s)
          AND dm.sender_id != %s
          AND dm.is_read = FALSE
    ''', (me, me, me))
    row = cur.fetchone()
    cur.close()
    release_db(conn)
    return jsonify({'count': row['cnt']})








@app.route('/api/my-conversations')
def my_conversations():
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    me = session['user_id']
    conn = get_db()
    cur = conn.cursor()
    cur.execute('''
        SELECT 
            c.id as conv_id,
            CASE WHEN c.user1_id = %s THEN c.user2_id ELSE c.user1_id END as other_id,
            u.display_name, u.email, u.avatar_data,
            (SELECT content FROM direct_messages 
             WHERE conversation_id = c.id 
             ORDER BY sent_at DESC LIMIT 1) as last_msg,
            (SELECT sent_at FROM direct_messages 
             WHERE conversation_id = c.id 
             ORDER BY sent_at DESC LIMIT 1) as last_time,
            (SELECT COUNT(*) FROM direct_messages 
             WHERE conversation_id = c.id 
             AND sender_id != %s 
             AND is_read = FALSE) as unread
        FROM conversations c
        JOIN users u ON u.id = CASE WHEN c.user1_id = %s THEN c.user2_id ELSE c.user1_id END
        WHERE c.user1_id = %s OR c.user2_id = %s
        ORDER BY last_time DESC NULLS LAST
    ''', (me, me, me, me, me))
    rows = cur.fetchall()
    cur.close()
    release_db(conn)
    return jsonify([{
        'conv_id': r['conv_id'],
        'other_id': r['other_id'],
        'display_name': r['display_name'] or r['email'].split('@')[0],
        'email': r['email'],
        'avatar_data': r['avatar_data'] or '',
        'last_msg': r['last_msg'] or '',
        'last_time': str(r['last_time']) if r['last_time'] else '',
        'unread': r['unread']
    } for r in rows])

# ── SOCKETIO EVENTS ──
@socketio.on('join_dm')
def on_join_dm(data):
    room = f"dm_{data['conv_id']}"
    join_room(room)

@socketio.on('leave_dm')
def on_leave_dm(data):
    room = f"dm_{data['conv_id']}"
    leave_room(room)

@socketio.on('send_dm')
def on_send_dm(data):
    if 'user_id' not in session:
        return
    conv_id = data['conv_id']
    content = data['content'].strip()
    if not content:
        return
    conn = get_db()
    cur = conn.cursor()
    cur.execute('''INSERT INTO direct_messages (conversation_id, sender_id, content)
                   VALUES (%s, %s, %s) RETURNING id, sent_at''',
                (conv_id, session['user_id'], content))
    row = cur.fetchone()
    cur.execute('SELECT display_name, avatar_data, email FROM users WHERE id=%s',
                (session['user_id'],))
    user = cur.fetchone()
    conn.commit()
    cur.close()
    release_db(conn)
    room = f"dm_{conv_id}"
    emit('new_dm', {
        'id': row['id'],
        'conv_id': conv_id,
        'content': content,
        'sent_at': str(row['sent_at']),
        'sender_id': session['user_id'],
        'sender_name': user['display_name'] or user['email'].split('@')[0],
        'avatar': user['avatar_data'] or ''
    }, room=room)

@socketio.on('join_track')
def on_join_track(data):
    join_room(f"track_{data['track_id']}")

@socketio.on('leave_track')
def on_leave_track(data):
    leave_room(f"track_{data['track_id']}")

@socketio.on('send_track_msg')
def on_send_track_msg(data):
    if 'user_id' not in session:
        emit('error', {'msg': 'Not logged in'})
        return
    track_id = data.get('track_id', '').strip()
    content = data.get('content', '').strip()
    if not content or not track_id:
        return
    conn = get_db()
    cur = conn.cursor()
    cur.execute('''INSERT INTO track_messages (track_id, sender_id, content)
                   VALUES (%s, %s, %s) RETURNING id, sent_at''',
                (track_id, session['user_id'], content))
    row = cur.fetchone()
    cur.execute('SELECT display_name, avatar_data, email FROM users WHERE id=%s',
                (session['user_id'],))
    user = cur.fetchone()
    conn.commit()
    cur.close()
    release_db(conn)
    emit('new_track_msg', {
        'id': row['id'],
        'track_id': track_id,
        'content': content,
        'sent_at': str(row['sent_at']),
        'sender_id': session['user_id'],
        'sender_name': user['display_name'] or user['email'].split('@')[0],
        'avatar': user['avatar_data'] or ''
    }, room=f"track_{track_id}", include_self=True)



init_pool()
with app.app_context():
    init_db()

if __name__ == '__main__':
    socketio.run(app, debug=True, port=5000)