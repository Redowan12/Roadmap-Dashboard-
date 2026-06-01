window.TRACKS = [{
  id: "java-full",
  color: "#7c6fff",
  en: {
    title: "Java → Spring Boot → DS → ML",
    days: "365 days"
  },
  phases: [{
    en: {
      name: "Phase 1 — Java Basics",
      tip: "💡 Do not rush. Every concept here is a building block. Spend 2–3 hours per day. Redo exercises until they feel natural."
    },
    weeks: [{
      en: "Week 1–2 — Setup & Java Syntax",
      days: [{
        en: "Install JDK 17 + IntelliJ IDEA Community. Understand folder structure. Write Hello World. Read what JVM, JDK, JRE mean."
      },
      {
        en: "Variables: int, double, float, long, char, boolean. Declare and print each. Understand memory size differences."
      },
      {
        en: "String type: concatenation, length(), toUpperCase(), toLowerCase(). Type casting: int to double and back."
      },
      {
        en: "Operators: +, -, *, /, % (modulo). Relational: ==, !=, <, >. Write 10 small expressions."
      },
      {
        en: "Logical operators: && (AND), || (OR), ! (NOT). Combine conditions. Write truth table programs."
      },
      {
        en: "Scanner class: take name, age, salary input from user. Print formatted output. Build a simple bio printer."
      },
      {
        en: "Review Day: Redo all 6 days mini programs from memory. Fix errors. Do not look at notes for 30 minutes."
      },
      {
        en: "if / else if / else: age checker, grade calculator. Nested if. Write 5 conditional programs."
      },
      {
        en: "switch statement: day of week printer, month name printer. When to use switch vs if-else."
      },
      {
        en: "for loop: print 1–100, sum of N numbers, multiplication table. Write 5 for-loop programs."
      },
      {
        en: "while loop: user keeps entering numbers until -1 is typed. do-while: menu system that runs at least once."
      },
      {
        en: "Nested loops: star pyramid, rectangle of stars, number triangle. Practice 4 patterns."
      },
      {
        en: "break and continue: skip even numbers, stop at first negative. Combine with Scanner input."
      },
      {
        en: "Review Day: Build a simple console menu app — show options, take input, run logic, loop until user exits."
      }]
    },
    {
      en: "Week 3–4 — Arrays & Methods",
      days: [{
        en: "1D arrays: declare, initialize with values, iterate with for loop. Find sum, max, min of an array."
      },
      {
        en: "Array with Scanner: take 5 numbers from user, store in array, print reverse order."
      },
      {
        en: "Sorting manually: bubble sort on an integer array. Understand what each pass does."
      },
      {
        en: "2D arrays: declare a 3x3 matrix. Fill it with user input. Print it as a grid. Add two 3x3 matrices."
      },
      {
        en: "Methods: define a method, call it, pass parameters, return value. Rewrite sum/max/min using methods."
      },
      {
        en: "Method overloading: same method name, different parameter types. Write add(int,int), add(double,double)."
      },
      {
        en: "Review Day: Calculator app using methods — add, subtract, multiply, divide, modulo. Each operation is a separate method."
      },
      {
        en: "Pass array to method: write a method that takes int[] and returns sum. Write average() method."
      },
      {
        en: "String methods deep dive: charAt(), substring(), indexOf(), contains(), replace(), split(). Practice 10 examples."
      },
      {
        en: "StringBuilder: why it is faster than concatenation in loops. Build a sentence word by word using StringBuilder."
      },
      {
        en: "String problems: count vowels in a string, reverse a string, check if palindrome."
      },
      {
        en: "Math class: Math.abs(), Math.pow(), Math.sqrt(), Math.random(). Build a random number guessing game."
      },
      {
        en: "Wrapper classes: Integer, Double, Boolean. parseInt(), valueOf(). Autoboxing and unboxing concept."
      },
      {
        en: "Review Day: Word frequency counter — user enters a sentence, count how many times each word appears."
      }]
    },
    {
      en: "Week 5–6 — OOP Foundations",
      days: [{
        en: "What is OOP? Why? Class vs Object analogy. Define a Student class with name, age, grade fields."
      },
      {
        en: "Constructors: default constructor vs parameterized constructor. Create 3 Student objects with different data."
      },
      {
        en: "this keyword: use it inside constructor to assign fields. this() to call another constructor."
      },
      {
        en: "Encapsulation: make fields private. Write getters and setters. Why this protects data."
      },
      {
        en: "toString() method: override it so printing an object shows readable info."
      },
      {
        en: "BankAccount class: fields — balance, owner. Methods — deposit(), withdraw() with validation, getBalance()."
      },
      {
        en: "Review Day: Build a Student Registry — create 5 students, store in array, print all, find by name."
      },
      {
        en: "Static fields and methods: counter that tracks how many objects were created. Math utility class with static methods."
      },
      {
        en: "ArrayList basics: add(), get(), remove(), size(), contains(), clear(). vs plain array — when to use each."
      },
      {
        en: "ArrayList with custom objects: ArrayList<Student>. Add, remove, loop through, find by condition."
      },
      {
        en: "LinkedList basics: how it differs from ArrayList. add to front, add to back, peek, poll."
      },
      {
        en: "for-each loop with collections. Iterator pattern. Loop through ArrayList with index and with for-each."
      },
      {
        en: "Nested classes intro: inner class concept. When you might use it."
      },
      {
        en: "Review Day: Student Management console app — add student, list all, search by name, delete by index."
      }]
    },
    {
      en: "Week 7–8 — Inheritance, Interfaces & Exceptions",
      days: [{
        en: "Inheritance: extends keyword. Animal → Dog, Cat. What is inherited, what is not."
      },
      {
        en: "super keyword: call parent constructor, call parent method. Build a Person → Employee → Manager hierarchy."
      },
      {
        en: "Method overriding: @Override annotation. Why override. Runtime behavior."
      },
      {
        en: "Polymorphism: Animal ref pointing to Dog object. Call overridden methods. Why this is powerful."
      },
      {
        en: "instanceof operator: check type before casting. Upcasting vs downcasting."
      },
      {
        en: "Abstract classes: abstract methods that subclasses must implement. Shape → Circle, Rectangle."
      },
      {
        en: "Review Day: Build a shape calculator — create Circle, Rectangle, Triangle classes, each has area() and perimeter()."
      },
      {
        en: "Interfaces: define a contract. Printable interface with print() method. Implement in multiple classes."
      },
      {
        en: "Multiple interfaces: a class implements Printable and Saveable. Difference from abstract class."
      },
      {
        en: "Exception handling basics: try, catch, finally. What happens when exception is not caught."
      },
      {
        en: "Multiple catch blocks. Exception hierarchy: Exception → RuntimeException → specific exceptions."
      },
      {
        en: "throw and throws: create and throw custom exception. InvalidAgeException for age < 0."
      },
      {
        en: "Checked vs unchecked exceptions. When to use each. try-with-resources."
      },
      {
        en: "Review Day + Project: Library Book system — Book class, LibraryManager class, add/borrow/return books with exceptions."
      }]
    }]
  },
  {
    en: {
      name: "Phase 2 — Java Advanced",
      tip: "⚡ Collections and Streams are used every day in real jobs. Master them deeply before moving on."
    },
    weeks: [{
      en: "Week 9–10 — Collections Framework Deep Dive",
      days: [{
        en: "HashMap: put(), get(), remove(), containsKey(), entrySet(). Word frequency counter using HashMap."
      },
      {
        en: "HashMap iteration: for-each over entrySet(). Merge strategy: getOrDefault(), putIfAbsent()."
      },
      {
        en: "HashSet: no duplicates. add(), contains(), remove(). Find duplicate elements in a list using Set."
      },
      {
        en: "TreeMap: sorted by key. TreeSet: sorted set. When to use over HashMap/HashSet."
      },
      {
        en: "LinkedHashMap: maintains insertion order. Build an LRU cache simulation."
      },
      {
        en: "Queue interface: LinkedList as Queue. offer(), poll(), peek(). Simulate a bank queue system."
      },
      {
        en: "Review Day: Solve 5 problems — anagram check, two-sum with HashMap, find first non-repeating char."
      },
      {
        en: "Stack: push(), pop(), peek(). Balanced parentheses checker. Reverse a string using stack."
      },
      {
        en: "ArrayDeque: faster than Stack and LinkedList. Use as both stack and queue."
      },
      {
        en: "Generics: <T> type parameter. Write a generic Pair<A,B> class. Generic swap method."
      },
      {
        en: "Bounded generics: <T extends Comparable<T>>. Write a generic findMax() method."
      },
      {
        en: "Collections utility class: sort(), shuffle(), reverse(), min(), max(), frequency()."
      },
      {
        en: "Comparable vs Comparator: sort students by GPA, then by name. Custom sort logic."
      },
      {
        en: "Review Day: Inventory system — track products (name, price, quantity) in HashMap, sort by price."
      }]
    },
    {
      en: "Week 11–12 — Functional Java & Streams",
      days: [{
        en: "Lambda expressions: what they replace (anonymous inner classes). Write Runnable, Comparator with lambda."
      },
      {
        en: "Functional interfaces: @FunctionalInterface annotation. Why it exists."
      },
      {
        en: "Predicate<T>: test(). Chain with and(), or(), negate(). Filter a list of students."
      },
      {
        en: "Function<T,R>: apply(). andThen(), compose(). Transform a list of strings to uppercase."
      },
      {
        en: "Consumer<T>: accept(). BiConsumer. Method references with :: operator."
      },
      {
        en: "Supplier<T>: get(). Use for lazy initialization. UnaryOperator, BinaryOperator."
      },
      {
        en: "Review Day: Refactor Student Registry using Predicate for search, Comparator for sort, Consumer for print."
      },
      {
        en: "Stream basics: stream(), filter(), map(), collect(). Process a list of numbers."
      },
      {
        en: "Terminal operations: forEach(), count(), reduce(), min(), max(), findFirst(), anyMatch()."
      },
      {
        en: "Collectors: toList(), toSet(), toMap(), groupingBy(), joining()."
      },
      {
        en: "sorted(), distinct(), limit(), skip(), flatMap(). Chaining multiple stream operations."
      },
      {
        en: "Optional<T>: avoid NullPointerException. isPresent(), orElse(), map(), filter() on Optional."
      },
      {
        en: "Date and Time API: LocalDate, LocalTime, LocalDateTime, Period, Duration, DateTimeFormatter."
      },
      {
        en: "Review Day: Rewrite Student Management app using Streams — filter by GPA, group by department, get top 3."
      }]
    },
    {
      en: "Week 13–14 — DSA for Interviews",
      days: [{
        en: "Big-O notation: O(1), O(n), O(n²), O(log n), O(n log n). Analyze your past code."
      },
      {
        en: "Time vs space complexity. Best, average, worst case. Amortized analysis concept."
      },
      {
        en: "Bubble sort: code it, trace it, measure iterations. Selection sort. Insertion sort."
      },
      {
        en: "Merge sort: divide and conquer. Code recursively. Understand why O(n log n)."
      },
      {
        en: "Quick sort: pivot selection. Average O(n log n), worst O(n²). When to use."
      },
      {
        en: "Binary search: iterative and recursive. Only works on sorted array. Solve 3 variations."
      },
      {
        en: "Review Day: Time your sorting implementations on 1000 elements. Predict before measuring."
      },
      {
        en: "Recursion: base case + recursive case. Factorial, fibonacci, power. Stack trace walkthrough."
      },
      {
        en: "Recursion problems: sum of digits, count occurrences, flatten nested structure."
      },
      {
        en: "Linked list: Node class, insert at head/tail, delete, traverse. No built-in LinkedList."
      },
      {
        en: "Linked list problems: reverse a linked list, detect cycle, find middle node."
      },
      {
        en: "Two pointer technique: find pair with target sum, check palindrome array."
      },
      {
        en: "Sliding window: maximum sum of k consecutive elements. Count substrings."
      },
      {
        en: "Review Day: Solve 5 LeetCode Easy problems. Pick: two-sum, reverse string, fizzbuzz, palindrome, count vowels."
      }]
    },
    {
      en: "Week 15–16 — Design Patterns & Git & Maven",
      days: [{
        en: "Singleton pattern: private constructor, static instance. Thread-safe version. When to avoid it."
      },
      {
        en: "Factory pattern: ShapeFactory creates Circle/Rectangle based on string input. Why useful."
      },
      {
        en: "Builder pattern: build a complex Pizza object with optional ingredients step by step."
      },
      {
        en: "Observer pattern: EventManager notifies listeners. Implement a simple event system."
      },
      {
        en: "Strategy pattern: SortingContext takes different sorting strategies. Swap at runtime."
      },
      {
        en: "Repository pattern: separate data access from business logic. StudentRepository interface."
      },
      {
        en: "Review Day: Refactor Library system using appropriate patterns. Push to GitHub."
      },
      {
        en: "Git: init, add, commit, status, log. Understand staging area. Write good commit messages."
      },
      {
        en: "Git branches: create, switch, merge, delete. Merge conflicts: how to resolve them."
      },
      {
        en: "GitHub: create repo, push local project, pull changes. README.md with project description."
      },
      {
        en: "Maven: what is it, why use it. pom.xml structure. Add a dependency (Gson, Lombok)."
      },
      {
        en: "Maven lifecycle: validate, compile, test, package, install. Run mvn commands."
      },
      {
        en: "Lombok: @Data, @Builder, @NoArgsConstructor, @AllArgsConstructor, @Slf4j. Reduce boilerplate."
      },
      {
        en: "Review Day: Full mini project — Console Student Management app with Lombok, Maven, pushed to GitHub."
      }]
    }]
  },
  {
    en: {
      name: "Phase 3 — Spring Boot",
      tip: "⚡ This is the hardest phase. Do not skip any day. If lost, add 2–3 weeks buffer. This is where most beginners give up — do not give up."
    },
    weeks: [{
      en: "Week 17–18 — Spring Core Concepts",
      days: [{
        en: "What problem does Spring solve? Without Spring: manually create objects, wire dependencies. Why IoC is powerful."
      },
      {
        en: "Dependency Injection types: constructor injection, setter injection, field injection. Which is best and why."
      },
      {
        en: "Create first Spring Boot project via start.spring.io. Understand generated files: main class, pom.xml, application.properties."
      },
      {
        en: "@Component: register a class as a Spring bean. @Autowired: inject it. ApplicationContext: the bean container."
      },
      {
        en: "@Service, @Repository, @Controller: specialized @Component. What each means. Stereotype annotations."
      },
      {
        en: "@Configuration + @Bean: manually create beans. When to use over @Component."
      },
      {
        en: "Review Day: Build a greeting service — GreetingService injected into GreetingController. Print via REST."
      },
      {
        en: "application.properties: custom properties. @Value annotation to inject property values."
      },
      {
        en: "Profiles: @Profile, spring.profiles.active. Dev vs prod configuration."
      },
      {
        en: "@Scope: singleton (default), prototype, request, session. Understand lifecycle."
      },
      {
        en: "Bean initialization: @PostConstruct, @PreDestroy. InitializingBean. When to use."
      },
      {
        en: "Spring Boot auto-configuration: how it works behind @SpringBootApplication. Understand @EnableAutoConfiguration."
      },
      {
        en: "Actuator: add dependency, /actuator/health, /actuator/info, /actuator/metrics."
      },
      {
        en: "Review Day: Create a multi-layer Spring app — Controller → Service → Repository (in-memory list). Add Actuator."
      }]
    },
    {
      en: "Week 19–21 — REST APIs",
      days: [{
        en: "HTTP protocol deep dive: request/response structure, headers, body, status codes (200, 201, 400, 401, 404, 500)."
      },
      {
        en: "REST principles: stateless, uniform interface, resource-based URLs. Good vs bad API design."
      },
      {
        en: "@RestController vs @Controller. @RequestMapping at class level. Return JSON automatically."
      },
      {
        en: "@GetMapping, @PostMapping, @PutMapping, @DeleteMapping, @PatchMapping. Write all 5 for a resource."
      },
      {
        en: "@PathVariable: /users/{id}. @RequestParam: /users?name=John. Combine both."
      },
      {
        en: "@RequestBody: receive JSON payload. Map to a Java DTO class. Print back to user."
      },
      {
        en: "Review Day: Full CRUD Todo API — GET all, GET by ID, POST create, PUT update, DELETE. No database yet."
      },
      {
        en: "ResponseEntity<T>: control status codes, headers, body explicitly. Return 201 Created with location header."
      },
      {
        en: "DTO pattern: separate API request/response objects from entity classes. Why important."
      },
      {
        en: "Validation: @Valid, @NotNull, @NotBlank, @Size, @Email, @Min, @Max in DTO. Return validation errors."
      },
      {
        en: "@ControllerAdvice + @ExceptionHandler: global exception handler. Custom error response format."
      },
      {
        en: "Custom exceptions: ResourceNotFoundException, BadRequestException. Map to correct HTTP status."
      },
      {
        en: "Postman: create collection, write tests, environment variables, save and share requests."
      },
      {
        en: "Review Day: Finalize Todo REST API with proper error handling, validation, DTO, tested in Postman."
      },
      {
        en: "CORS configuration: @CrossOrigin, global CORS config. Why browsers block cross-origin requests."
      },
      {
        en: "Pagination and sorting: Pageable, PageRequest, Page<T>. Add to Todo GET all endpoint."
      },
      {
        en: "Swagger/OpenAPI: springdoc-openapi dependency. @Tag, @Operation, @ApiResponse annotations."
      },
      {
        en: "Logging: @Slf4j, log.info(), log.debug(), log.error(). Log levels. Trace a request end to end."
      },
      {
        en: "Content negotiation: Accept header, produce XML vs JSON. MessageConverter."
      },
      {
        en: "Filter vs Interceptor vs AOP: when to use each. Write a request logging filter."
      },
      {
        en: "Review Day: Complete Blog API — posts, comments, categories. Validation, error handling, Swagger docs, Postman collection."
      }]
    },
    {
      en: "Week 22–24 — JPA & Database",
      days: [{
        en: "What is ORM? Why not write raw SQL? JPA as a specification. Hibernate as implementation."
      },
      {
        en: "H2 in-memory database setup. application.properties: spring.h2.console, show-sql=true."
      },
      {
        en: "@Entity, @Table, @Id, @GeneratedValue(strategy=IDENTITY). Map a class to a table."
      },
      {
        en: "@Column: name, nullable, unique, length. @Transient: field not saved to DB."
      },
      {
        en: "JpaRepository: extend it, get findAll, findById, save, deleteById for free."
      },
      {
        en: "Custom queries: @Query with JPQL. @Query(nativeQuery=true) with raw SQL."
      },
      {
        en: "Review Day: Connect Todo API to H2. All CRUD operations hit database. View data in H2 console."
      },
      {
        en: "Derived query methods: findByName(), findByAgeGreaterThan(), findByEmailContaining(). Spring generates SQL."
      },
      {
        en: "Pagination with Spring Data: Pageable parameter in repository method."
      },
      {
        en: "@OneToMany + @ManyToOne: User has many Posts. Configure cascade, fetch type (LAZY vs EAGER)."
      },
      {
        en: "@ManyToMany: User and Role. Join table. Extra columns in join table using @JoinTable."
      },
      {
        en: "@OneToOne: User and Profile. Bidirectional vs unidirectional."
      },
      {
        en: "N+1 problem: what it is, how it kills performance. Fix with JOIN FETCH."
      },
      {
        en: "Review Day: Switch from H2 to PostgreSQL. Install PostgreSQL locally or use Docker. Update application.properties."
      },
      {
        en: "Flyway/Liquibase: database migrations. Why not rely on DDL auto-create in production."
      },
      {
        en: "@Transactional: what it does, when to add, propagation levels, rollback rules."
      },
      {
        en: "Auditing: @CreatedDate, @LastModifiedDate, @EnableJpaAuditing. Auto-fill timestamps."
      },
      {
        en: "Soft delete: add isDeleted field. Override findAll to exclude deleted. @Where annotation."
      },
      {
        en: "Specifications API: dynamic queries. Filter by multiple optional criteria."
      },
      {
        en: "Repository pattern: wrap JpaRepository in a service layer. Why you should not call repo directly from controller."
      },
      {
        en: "Review Day: Full Blog API with PostgreSQL, relationships (User, Post, Comment, Category), migrations, Swagger."
      }]
    },
    {
      en: "Week 25–27 — Spring Security & JWT",
      days: [{
        en: "What is Spring Security? Default behavior: login form, in-memory user. How the filter chain works."
      },
      {
        en: "SecurityFilterChain: configure in @Bean. Disable default form login. Permit all vs authenticate."
      },
      {
        en: "UserDetailsService: load user from database. UserDetails interface. Implement it."
      },
      {
        en: "Password encoding: BCryptPasswordEncoder. Never store plain text. Encode on registration."
      },
      {
        en: "Authentication flow: request → filter → AuthenticationManager → UserDetailsService → success/failure."
      },
      {
        en: "Register endpoint: take username, password, hash password, save to DB, return success."
      },
      {
        en: "Review Day: In-memory user login working. Database user login working. Postman tests for both."
      },
      {
        en: "JWT: what it is, 3 parts (header.payload.signature). Decode on jwt.io. Understand claims."
      },
      {
        en: "JWT library: io.jsonwebtoken (jjwt). Generate token on login. Set expiry."
      },
      {
        en: "JWT filter: intercept every request, extract token from Authorization header, validate, set SecurityContext."
      },
      {
        en: "Secure endpoints: only authenticated users can access. Return 401 for missing/invalid token."
      },
      {
        en: "Role-based access: ROLE_ADMIN, ROLE_USER. @PreAuthorize on controller methods."
      },
      {
        en: "Refresh tokens: short-lived access token + long-lived refresh token. Implement refresh endpoint."
      },
      {
        en: "Review Day: Secure Blog API — register, login, get JWT, use JWT in Postman, admin vs user routes."
      },
      {
        en: "Method-level security: @PreAuthorize, @PostAuthorize, @Secured. hasRole(), hasAuthority()."
      },
      {
        en: "OAuth2 concept: understand the flow. Spring Security OAuth2 client — login with Google (optional)."
      },
      {
        en: "CORS with security: configure properly so frontend can call secured API."
      },
      {
        en: "Security testing: unit test SecurityConfig. Integration test with @WithMockUser."
      },
      {
        en: "Common vulnerabilities: CSRF, XSS, SQL injection prevention in Spring."
      },
      {
        en: "Review Day: Full secured Blog API — auth, roles, JWT, refresh token, Swagger with bearer auth, Postman collection."
      }]
    },
    {
      en: "Week 28–30 — Advanced Spring & Docker & Deployment",
      days: [{
        en: "Spring AOP: what is cross-cutting concern. @Aspect, @Before, @After, @Around, @AfterReturning, @AfterThrowing."
      },
      {
        en: "AOP use case: log method name, parameters, execution time for every service method."
      },
      {
        en: "Pointcut expressions: execution(), within(), @annotation(). Combine with &&, ||."
      },
      {
        en: "Caching: @EnableCaching, @Cacheable, @CacheEvict, @CachePut. Use Caffeine cache."
      },
      {
        en: "@Async: run method in background thread. @EnableAsync. Return Future<T> or CompletableFuture."
      },
      {
        en: "@Scheduled: run code at fixed rate, fixed delay, or cron expression."
      },
      {
        en: "Review Day: Add AOP logging + caching + async email task to Blog API."
      },
      {
        en: "JUnit 5 basics: @Test, @BeforeEach, @AfterEach, @DisplayName, assertions."
      },
      {
        en: "Mockito: @Mock, @InjectMocks, when().thenReturn(), verify(). Test service layer in isolation."
      },
      {
        en: "Test slices: @WebMvcTest for controller, @DataJpaTest for repository. MockMvc for HTTP tests."
      },
      {
        en: "@SpringBootTest: full integration test. TestRestTemplate. Use H2 for test DB."
      },
      {
        en: "Code coverage: JaCoCo plugin. Aim for 70%+ on service layer."
      },
      {
        en: "Docker: what it is. Install Docker Desktop. Run postgres in Docker container."
      },
      {
        en: "Review Day: Write 20 tests for Blog API (service + controller + integration). Measure coverage."
      },
      {
        en: "Dockerfile: FROM, WORKDIR, COPY, RUN, EXPOSE, ENTRYPOINT. Build image for Spring Boot app."
      },
      {
        en: "docker-compose: define app + postgres + pgAdmin in one file. docker compose up."
      },
      {
        en: "Environment variables in Docker: pass DB credentials via environment section."
      },
      {
        en: "Deploy to Render.com: connect GitHub, set env vars, deploy PostgreSQL, deploy app."
      },
      {
        en: "Troubleshoot common deploy issues: port binding, env vars missing, connection string wrong."
      },
      {
        en: "Final Swagger docs: all endpoints documented. README with setup instructions."
      },
      {
        en: "Review Day: Blog API live on Render. Share URL. Write GitHub README with tech stack, setup, endpoints."
      }]
    }]
  },
  {
    en: {
      name: "Phase 4 — Data Science",
      tip: "🐍 Python syntax is easy after Java. Focus on thinking with data, not on syntax."
    },
    weeks: [{
      en: "Week 31–34 — Python, NumPy, Pandas & Visualization",
      days: [{
        en: "Python setup: Anaconda + VS Code. Jupyter Notebook basics. Cell types. Run first notebook."
      },
      {
        en: "Python vs Java: no types, no semicolons, indentation matters. Variables, print, comments."
      },
      {
        en: "Strings, lists, tuples, sets, dicts: create, access, modify. Compare to Java equivalents."
      },
      {
        en: "Control flow: if/elif/else, for, while, break, continue, pass. List comprehensions."
      },
      {
        en: "Functions: def, return, default args, *args, **kwargs. Lambda functions."
      },
      {
        en: "Modules: import math, import os. Create your own module. pip install and use external library."
      },
      {
        en: "Review Day: Rewrite Java Student Manager in Python. Feel the difference."
      },
      {
        en: "NumPy: install, import as np. ndarray vs Python list. Create arrays: zeros, ones, arange, linspace."
      },
      {
        en: "NumPy: indexing, slicing, 2D arrays. Element-wise operations. Broadcasting."
      },
      {
        en: "NumPy: math operations: sum, mean, std, min, max, dot product. reshape(), transpose()."
      },
      {
        en: "Pandas: Series and DataFrame. pd.read_csv(), head(), tail(), info(), describe(), shape."
      },
      {
        en: "Pandas: loc[], iloc[], column selection, filtering with conditions. Boolean masks."
      },
      {
        en: "Pandas: add column, rename, drop, sort_values(), value_counts(), unique()."
      },
      {
        en: "Review Day: Load Titanic CSV. Answer 5 questions using Pandas: survival rate, avg age, male vs female count."
      },
      {
        en: "Pandas: groupby(), agg(), pivot_table(). Group Titanic by class, find survival rate per class."
      },
      {
        en: "Pandas: merge(), join(), concat(). Combine two DataFrames. Handle different key columns."
      },
      {
        en: "Data cleaning: isnull(), fillna(), dropna(), duplicated(), drop_duplicates()."
      },
      {
        en: "Matplotlib: line plot, bar chart, histogram, scatter plot. Titles, labels, legends."
      },
      {
        en: "Matplotlib: subplots, figure size, color, style. Save plot as image."
      },
      {
        en: "Seaborn: heatmap, pairplot, boxplot, countplot, violinplot, regplot. Built on Matplotlib."
      },
      {
        en: "Review Day: Titanic EDA — 8 visualizations. Who survived more: men or women? First class vs third class?"
      },
      {
        en: "Plotly Express: interactive charts. Bar, scatter, pie, map. Works in Jupyter with one line."
      },
      {
        en: "Outlier detection: IQR method, Z-score. Visualize before and after removal."
      },
      {
        en: "Feature engineering basics: create new columns from existing data. Age groups from Age column."
      },
      {
        en: "Datetime handling in Pandas: parse dates, extract year/month/day, resample by month."
      },
      {
        en: "Apply and map: apply a function to each row or column. map() for element-wise transformation."
      },
      {
        en: "Review Day: Full EDA project on a dataset of your choice. Jupyter notebook with 10+ visualizations. Push to GitHub."
      }]
    },
    {
      en: "Week 35–38 — Statistics & SQL",
      days: [{
        en: "Descriptive stats: mean, median, mode, variance, standard deviation, range, IQR. When to use each."
      },
      {
        en: "Distributions: normal, skewed left, skewed right. Why normal distribution matters. Central limit theorem."
      },
      {
        en: "Probability basics: events, sample space, P(A), P(A and B), P(A or B), conditional probability."
      },
      {
        en: "Binomial distribution: n trials, k successes. Coin flips simulation in Python."
      },
      {
        en: "Poisson distribution: events per unit time. Real-world examples."
      },
      {
        en: "Correlation: Pearson coefficient, Spearman rank. Correlation vs causation. Spurious correlations."
      },
      {
        en: "Review Day: Statistical analysis on Titanic dataset. Correlate features with survival."
      },
      {
        en: "Hypothesis testing: null vs alternative hypothesis. p-value meaning. Significance level."
      },
      {
        en: "t-test: one-sample, two-sample, paired. Run with scipy.stats.ttest_ind(). Interpret result."
      },
      {
        en: "Chi-square test: test association between categorical variables. scipy.stats.chi2_contingency()."
      },
      {
        en: "Confidence intervals: what they mean, how to compute, common misconceptions."
      },
      {
        en: "A/B testing: design an experiment, set sample size, run t-test, make decision."
      },
      {
        en: "Sampling methods: random, stratified, systematic. Why sample matters."
      },
      {
        en: "Review Day: Design and simulate an A/B test. Write findings as a notebook report."
      },
      {
        en: "SQL basics: what is a relational database. Install SQLite or use online SQL editor."
      },
      {
        en: "SELECT, FROM, WHERE, ORDER BY, LIMIT, DISTINCT. Run 10 queries."
      },
      {
        en: "Aggregation: COUNT, SUM, AVG, MIN, MAX. GROUP BY, HAVING."
      },
      {
        en: "JOINs: INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN. Draw Venn diagrams."
      },
      {
        en: "Subqueries: in WHERE clause, in FROM clause. When subquery vs JOIN."
      },
      {
        en: "CTEs: WITH clause. Why cleaner than nested subqueries."
      },
      {
        en: "Review Day: SQL exercises on a mock database with customers, orders, products. 10 business questions."
      },
      {
        en: "Window functions: ROW_NUMBER(), RANK(), DENSE_RANK(). PARTITION BY."
      },
      {
        en: "Window functions: LAG(), LEAD(), FIRST_VALUE(), LAST_VALUE(). Running totals."
      },
      {
        en: "Python to SQL: SQLAlchemy basics, pd.read_sql(), to_sql(). Connect pandas to postgres."
      },
      {
        en: "Indexes: what they are, when they help. EXPLAIN ANALYZE on slow queries."
      },
      {
        en: "Normalization: 1NF, 2NF, 3NF. Why denormalize for analytics (star schema)."
      },
      {
        en: "Review Day: SQL capstone — 15 business questions on a sales dataset. Mix aggregation, joins, windows."
      }]
    }]
  },
  {
    en: {
      name: "Phase 5 — Machine Learning",
      tip: "🤖 ML is a field, not a finish line. These 8 weeks give you a strong launchpad. Go deep on projects, not breadth of algorithms."
    },
    weeks: [{
      en: "Week 39–42 — Core ML Algorithms",
      days: [{
        en: "What is ML? Supervised, unsupervised, reinforcement. Types of problems: regression, classification, clustering."
      },
      {
        en: "sklearn: fit/predict pattern. Train/test split. train_test_split(). Why split?"
      },
      {
        en: "Overfitting: model memorizes training data. Underfitting: model too simple. Bias-variance tradeoff."
      },
      {
        en: "Linear regression: equation of a line, cost function (MSE), gradient descent intuition."
      },
      {
        en: "Linear regression with sklearn: fit, predict, coefficients, intercept. House price prediction."
      },
      {
        en: "Evaluation metrics (regression): MAE, MSE, RMSE, R-squared. Interpret each."
      },
      {
        en: "Review Day: End-to-end linear regression project — load data, explore, clean, train, evaluate, visualize."
      },
      {
        en: "Logistic regression: sigmoid function, log loss, decision boundary. Binary classification."
      },
      {
        en: "Classification metrics: accuracy, precision, recall, F1-score. Confusion matrix. When precision > recall matters."
      },
      {
        en: "Decision tree: splitting criterion (Gini, entropy), max_depth, min_samples_split. Visualize tree."
      },
      {
        en: "Random forest: ensemble of trees, bagging, feature importance. Why better than single tree."
      },
      {
        en: "Gradient Boosting: XGBoost. Boosting concept: each tree corrects previous errors."
      },
      {
        en: "KNN: k nearest neighbors. Distance metrics. Choosing k. Curse of dimensionality."
      },
      {
        en: "Review Day: Compare Logistic, DT, RF, XGBoost on Titanic. Accuracy, F1, confusion matrix for each."
      },
      {
        en: "Naive Bayes: Bayes theorem intuition. GaussianNB. Great for text classification."
      },
      {
        en: "SVM: hyperplane, margin, support vectors. Kernel trick: RBF for nonlinear data."
      },
      {
        en: "K-Means clustering: centroids, inertia, elbow method. Segment customers."
      },
      {
        en: "Hierarchical clustering: dendrogram, linkage methods. DBSCAN: finds arbitrary shapes."
      },
      {
        en: "Feature scaling: StandardScaler, MinMaxScaler, RobustScaler. When each matters."
      },
      {
        en: "Encoding categorical variables: LabelEncoder, OneHotEncoder, pd.get_dummies(). Ordinal vs nominal."
      },
      {
        en: "Review Day: Full ML project — Customer Churn Prediction. 3 classifiers, confusion matrix, feature importance."
      },
      {
        en: "PCA: dimensionality reduction. Explained variance. Visualize high-dimensional data in 2D."
      },
      {
        en: "Handling imbalanced data: SMOTE, class_weight='balanced', undersampling."
      },
      {
        en: "Pipeline: chain preprocessing + model in one object. Prevent data leakage."
      },
      {
        en: "Cross-validation: k-fold, stratified k-fold. cross_val_score(). Why better than single split."
      },
      {
        en: "Hyperparameter tuning: GridSearchCV, RandomizedSearchCV. Optimize model."
      },
      {
        en: "Feature selection: SelectKBest, RFE (Recursive Feature Elimination), feature importance."
      },
      {
        en: "Review Day: Hyperparameter-tuned pipeline on Heart Disease dataset. Full notebook with all steps documented."
      }]
    },
    {
      en: "Week 43–46 — Deep Learning & Deployment",
      days: [{
        en: "What is deep learning? When to use vs classical ML. Neuron, layer, activation function."
      },
      {
        en: "Forward pass: input → weights → activation → output. Manual calculation on paper."
      },
      {
        en: "Loss function: MSE for regression, cross-entropy for classification. What minimizing loss means."
      },
      {
        en: "Backpropagation: chain rule. Gradient flows backward to update weights. High-level understanding."
      },
      {
        en: "Optimizers: SGD, Adam, RMSProp. Learning rate: too high, too low. Learning rate schedulers."
      },
      {
        en: "Keras/TensorFlow: Sequential model. Dense layers. relu, sigmoid, softmax activations. Compile."
      },
      {
        en: "Review Day: Train a fully connected net on MNIST. Achieve 97%+ accuracy. Plot loss and accuracy curves."
      },
      {
        en: "Overfitting in neural nets: Dropout, L2 regularization, early stopping, validation data."
      },
      {
        en: "Batch normalization: why it speeds training. Where to add in network."
      },
      {
        en: "CNN: convolution operation, filters, feature maps. MaxPooling. Flatten. Fully connected."
      },
      {
        en: "CNN with Keras: Conv2D, MaxPooling2D, Flatten, Dense. Train on CIFAR-10."
      },
      {
        en: "Data augmentation: ImageDataGenerator. Rotation, flip, zoom. Reduces overfitting."
      },
      {
        en: "Transfer learning: use EfficientNetB0 pre-trained on ImageNet. Fine-tune last layers."
      },
      {
        en: "Review Day: Image classifier with transfer learning on a custom dataset (flowers, cats/dogs). Compare to CNN from scratch."
      },
      {
        en: "NLP basics: tokenization, stopwords, stemming, lemmatization. NLTK, spaCy."
      },
      {
        en: "TF-IDF: term frequency-inverse document frequency. Bag of words. Vectorize text."
      },
      {
        en: "Text classification: sentiment analysis on movie reviews. Logistic regression + TF-IDF."
      },
      {
        en: "Word embeddings: Word2Vec, GloVe. words as vectors in high-dimensional space."
      },
      {
        en: "Transformer concept: attention mechanism, BERT, GPT at a high level. Fine-tune BERT with Hugging Face."
      },
      {
        en: "Save model: model.save(), joblib.dump(). Load and make predictions on new data."
      },
      {
        en: "Review Day: Sentiment analysis API — fine-tuned model, served via FastAPI. Test in Postman."
      },
      {
        en: "MLflow: tracking experiments. Log params, metrics, artifacts. Compare runs in UI."
      },
      {
        en: "Model versioning: register model in MLflow. Load by version name."
      },
      {
        en: "FastAPI for ML: POST endpoint that accepts input, preprocesses, predicts, returns JSON."
      },
      {
        en: "Docker for ML API: containerize FastAPI + model. docker-compose with API and model volume."
      },
      {
        en: "Deploy ML API to Render: push Docker image, set up free instance."
      },
      {
        en: "Monitor predictions: log inputs and outputs. Detect drift: when model degrades."
      },
      {
        en: "Capstone Day: Full ML pipeline — data collection, EDA, feature engineering, multiple models, best model deployed as API, GitHub README."
      }]
    }]
  }]
},
{
  id: "java-spring",
  color: "#f59e0b",
  en: {
    title: "Java → Spring Boot Only",
    days: "180 days"
  },
  phases: [{
    en: {
      name: "Phase 1 — Java Fundamentals",
      tip: "💡 Do not rush. Master every concept before moving to Spring Boot. Spring will make zero sense without solid Java."
    },
    weeks: [{
      en: "Week 1–4 — Java Syntax, OOP & Collections",
      days: [{
        en: "Install JDK 17 + IntelliJ IDEA. Write Hello World. Understand JVM, JDK, JRE differences."
      },
      {
        en: "Variables: int, double, float, long, char, boolean, String. Type casting. Scanner input."
      },
      {
        en: "Operators: arithmetic, relational, logical, ternary. Write 10 programs."
      },
      {
        en: "Conditionals: if, else if, else, switch. Build a grade calculator and a menu system."
      },
      {
        en: "Loops: for, while, do-while, for-each. Nested loops. Star patterns. break and continue."
      },
      {
        en: "Arrays: 1D and 2D. Sum, max, min, reverse. Pass arrays to methods."
      },
      {
        en: "Methods: define, call, parameters, return values. Method overloading. Build a calculator with methods."
      },
      {
        en: "String methods: length, charAt, substring, split, replace, indexOf, contains. StringBuilder."
      },
      {
        en: "OOP: classes, objects, constructors, this keyword. Define Student, BankAccount classes."
      },
      {
        en: "Encapsulation: private fields, getters, setters. toString() override."
      },
      {
        en: "Static vs instance: static counter, utility methods. Math class usage."
      },
      {
        en: "Inheritance: extends, super, method overriding. Animal → Dog, Cat hierarchy."
      },
      {
        en: "Polymorphism: parent reference, child object. instanceof, upcasting, downcasting."
      },
      {
        en: "Abstract classes and interfaces. Shape → Circle, Rectangle. Multiple interfaces."
      },
      {
        en: "Exception handling: try, catch, finally, throw, throws. Custom exceptions."
      },
      {
        en: "ArrayList and LinkedList: add, remove, get, size, contains, sort."
      },
      {
        en: "HashMap and HashSet: common operations. Word frequency counter."
      },
      {
        en: "Generics basics: <T>. Write generic swap method. Comparable and Comparator."
      },
      {
        en: "Java 8 Lambdas: replace anonymous classes. Predicate, Function, Consumer, Supplier."
      },
      {
        en: "Streams: filter, map, collect, reduce, sorted, distinct, groupingBy."
      },
      {
        en: "Optional: avoid NullPointerException. Date/Time API: LocalDate, LocalDateTime."
      },
      {
        en: "Design patterns: Singleton, Factory, Builder. When and why to use each."
      },
      {
        en: "DSA light: Big-O notation, bubble sort, binary search. HashMap problems: two-sum, anagram."
      },
      {
        en: "Git: init, add, commit, branch, merge. GitHub: create repo, push project."
      },
      {
        en: "Maven: pom.xml, add dependency, mvn package. Lombok: @Data, @Builder."
      },
      {
        en: "Review Day: Student Management app — ArrayList<Student>, search, sort by GPA, Streams, Lombok, GitHub."
      },
      {
        en: "Review Day: BankAccount system — deposit, withdraw, transfer, exception on overdraft, design patterns."
      },
      {
        en: "Review Day: Fix any weak areas. Write 5 LeetCode Easy problems. Check GitHub has clean commit history."
      }]
    }]
  },
  {
    en: {
      name: "Phase 2 — Spring Boot Core",
      tip: "⚡ Go slow on IoC and DI — understanding them deeply saves days of debugging later."
    },
    weeks: [{
      en: "Week 5–7 — Spring Fundamentals & REST APIs",
      days: [{
        en: "What is Spring? IoC and DI explained with real examples. Without Spring vs with Spring."
      },
      {
        en: "Create project from start.spring.io: Web, Lombok dependencies. Explore generated files."
      },
      {
        en: "@Component, @Service, @Repository, @Controller. @Autowired. Bean lifecycle."
      },
      {
        en: "@Configuration, @Bean. Manually register beans. When to use vs @Component."
      },
      {
        en: "application.properties: custom properties. @Value. Profiles: dev vs prod."
      },
      {
        en: "Lombok: @Data, @Builder, @NoArgsConstructor, @AllArgsConstructor, @Slf4j."
      },
      {
        en: "Review Day: Multi-layer app — Controller → Service → in-memory Repository. Print user list."
      },
      {
        en: "HTTP methods: GET, POST, PUT, DELETE. REST principles. Status codes."
      },
      {
        en: "@RestController, @GetMapping, @PostMapping, @PutMapping, @DeleteMapping."
      },
      {
        en: "@PathVariable, @RequestParam, @RequestBody. Build full CRUD for a resource."
      },
      {
        en: "ResponseEntity: control status code and body. Return 201 with location header."
      },
      {
        en: "DTO pattern: separate input/output DTOs from entity. Why important."
      },
      {
        en: "Validation: @Valid, @NotNull, @NotBlank, @Size, @Email on DTO fields."
      },
      {
        en: "@ControllerAdvice + @ExceptionHandler: global error handler. Custom error response."
      },
      {
        en: "Custom exceptions: ResourceNotFoundException, BadRequestException. Map to HTTP codes."
      },
      {
        en: "Postman: collection, tests, environment. Swagger: springdoc-openapi."
      },
      {
        en: "Review Day: Finalize Todo REST API. Validation, error handling, Swagger, Postman collection on GitHub."
      },
      {
        en: "Pagination: Pageable, PageRequest, Page<T>. Add to GET all endpoint."
      },
      {
        en: "Logging: @Slf4j, log levels. Request logging filter. AOP intro."
      },
      {
        en: "CORS configuration. Content negotiation. Build Blog API (posts, comments)."
      },
      {
        en: "Review Day: Blog API fully functional. Clean architecture: controller/service/dto layers."
      }]
    },
    {
      en: "Week 8–11 — JPA, PostgreSQL & Security",
      days: [{
        en: "What is ORM? JPA as specification, Hibernate as implementation. H2 setup."
      },
      {
        en: "@Entity, @Table, @Id, @GeneratedValue. @Column: nullable, unique, length."
      },
      {
        en: "JpaRepository: findAll, findById, save, deleteById. Connect Blog API to H2."
      },
      {
        en: "Derived query methods: findByTitle(), findByAuthorContaining(). Spring generates SQL."
      },
      {
        en: "@Query with JPQL and native SQL. Pagination in repository."
      },
      {
        en: "@OneToMany + @ManyToOne: User has many Posts. Cascade, fetch type (LAZY vs EAGER)."
      },
      {
        en: "@ManyToMany: Post and Tag. Join table. @OneToOne: User and Profile."
      },
      {
        en: "Review Day: Blog API with H2 — User, Post, Comment, Tag entities. All CRUD working."
      },
      {
        en: "Switch to PostgreSQL locally. Update spring.datasource properties. View tables in pgAdmin."
      },
      {
        en: "N+1 problem: detect with show-sql=true. Fix with JOIN FETCH."
      },
      {
        en: "@Transactional: what it does. Propagation, rollback. @CreatedDate, @LastModifiedDate."
      },
      {
        en: "Flyway migrations: V1__create_users.sql, V2__create_posts.sql. Why not rely on ddl-auto."
      },
      {
        en: "Specifications: dynamic filters — filter posts by author, date range, tag."
      },
      {
        en: "Review Day: Blog API fully working with PostgreSQL, migrations, relationships, Swagger, Postman."
      },
      {
        en: "Spring Security: filter chain concept. SecurityFilterChain. Disable default login."
      },
      {
        en: "UserDetailsService: load user from DB. BCryptPasswordEncoder."
      },
      {
        en: "JWT: generate token on login. Parse and validate in filter. Set SecurityContext."
      },
      {
        en: "Secure endpoints. Return 401 for unauthenticated requests."
      },
      {
        en: "Role-based: ROLE_ADMIN, ROLE_USER. @PreAuthorize. Admin can delete any post."
      },
      {
        en: "Refresh tokens. Register endpoint. Login endpoint."
      },
      {
        en: "Review Day: Secured Blog API — register, login, JWT in Postman, admin vs user access tested."
      },
      {
        en: "Caching: @Cacheable, @CacheEvict with Caffeine. Cache frequently read posts."
      },
      {
        en: "@Async: send welcome email asynchronously on register."
      },
      {
        en: "@Scheduled: daily cleanup job for old unverified accounts."
      },
      {
        en: "AOP: log all service method execution times."
      },
      {
        en: "Review Day: Add AOP + async + cache to Blog API. Measure speed improvement."
      }]
    },
    {
      en: "Week 12–15 — Testing & Docker & Deployment",
      days: [{
        en: "JUnit 5: @Test, @BeforeEach, assertions. Test pure Java utility classes."
      },
      {
        en: "Mockito: @Mock, @InjectMocks, when().thenReturn(), verify(). Test service layer."
      },
      {
        en: "@WebMvcTest: test controller without starting full context. MockMvc."
      },
      {
        en: "@DataJpaTest: test repository with embedded H2. Verify queries."
      },
      {
        en: "@SpringBootTest: full integration test. TestRestTemplate. Real HTTP calls."
      },
      {
        en: "Write 20 tests for Blog API: 5 service, 5 controller, 5 repository, 5 integration."
      },
      {
        en: "Review Day: All tests green. JaCoCo coverage report. Fix failing tests."
      },
      {
        en: "Docker basics: what is a container vs VM. Install Docker Desktop."
      },
      {
        en: "Dockerfile: FROM, COPY, RUN, EXPOSE, ENTRYPOINT. Build and run Spring Boot image."
      },
      {
        en: "docker-compose: app + postgres + pgAdmin. Start everything with one command."
      },
      {
        en: "Environment variables: pass DB credentials via docker-compose environment section."
      },
      {
        en: "Deploy to Render: connect GitHub, set env vars, deploy PostgreSQL, deploy app."
      },
      {
        en: "Troubleshoot deploy: port issues, connection string, env vars, health check."
      },
      {
        en: "Review Day: Blog API live on Render with PostgreSQL. Test all endpoints from Postman."
      },
      {
        en: "README: project description, tech stack, setup instructions, API endpoints, Postman link."
      },
      {
        en: "API versioning: /api/v1/. Why you need it from day one."
      },
      {
        en: "Rate limiting concept. Idempotency. Soft delete implementation."
      },
      {
        en: "Final Project: E-Commerce API — Users, Products, Orders, Reviews. Auth, roles, search, pagination."
      },
      {
        en: "Final Project: Tests for all layers. Docker setup. README documentation."
      },
      {
        en: "Final Project: Deploy to Render. Swagger docs. Share live URL."
      },
      {
        en: "Review Day: Final check — code quality, test coverage, docs, GitHub looks professional."
      }]
    }]
  }]
},
{
  id: "data-science",
  color: "#10b981",
  en: {
    title: "Data Science Only",
    days: "180 days"
  },
  phases: [{
    en: {
      name: "Phase 1 — Python & Data Tools",
      tip: "🐍 Know programming? Python syntax takes 3–4 days. Focus on Pandas and NumPy deeply — these are your daily tools."
    },
    weeks: [{
      en: "Week 1–3 — Python Fundamentals",
      days: [{
        en: "Install Anaconda. Open Jupyter Notebook. Markdown cells vs code cells. First notebook."
      },
      {
        en: "Variables, data types: int, float, str, bool, None. print(), type(), type conversion."
      },
      {
        en: "Strings: indexing, slicing, f-strings, upper, lower, strip, split, join, replace."
      },
      {
        en: "Operators: arithmetic, comparison, logical, identity (is), membership (in)."
      },
      {
        en: "Conditionals: if, elif, else. Nested if. Ternary expression."
      },
      {
        en: "Loops: for, while, range(), break, continue, pass. else on loop."
      },
      {
        en: "Functions: def, return, default args, *args, **kwargs. Scope: local vs global."
      },
      {
        en: "Lists: create, index, slice, append, insert, remove, pop, sort, reverse, len."
      },
      {
        en: "Tuples: immutable, packing, unpacking. When to use tuple vs list."
      },
      {
        en: "Dictionaries: create, access, update, delete, keys(), values(), items(), get()."
      },
      {
        en: "Sets: add, remove, union, intersection, difference, symmetric_difference."
      },
      {
        en: "List comprehensions. Dict comprehensions. Nested comprehensions."
      },
      {
        en: "Lambda, map(), filter(). When to use vs comprehension."
      },
      {
        en: "Modules: import, from...import. Create your own. pip install. virtual environment."
      },
      {
        en: "File I/O: open, read, write, append, with statement. CSV module. JSON module."
      },
      {
        en: "Exception handling: try, except, finally, raise. Custom exceptions."
      },
      {
        en: "OOP basics: class, __init__, self, methods. Inheritance. Why you need it for DS."
      },
      {
        en: "Review Day: Rewrite grade manager, word counter, simple data cleaner using Python."
      },
      {
        en: "Review Day: Write 10 Python functions used in data work: normalize, flatten, chunk, top_n."
      },
      {
        en: "Review Day: Practice problems — filter even numbers, group words by length, merge two dicts."
      }]
    },
    {
      en: "Week 4–6 — NumPy & Pandas Deep Dive",
      days: [{
        en: "NumPy install, import as np. ndarray vs list: speed and memory. Create: zeros, ones, arange, linspace, random."
      },
      {
        en: "NumPy indexing: 1D slicing, 2D row/column select, boolean masking, fancy indexing."
      },
      {
        en: "NumPy operations: element-wise math, broadcasting rules. Understand broadcasting with examples."
      },
      {
        en: "NumPy functions: sum, mean, std, min, max, cumsum. Axis=0 vs axis=1."
      },
      {
        en: "NumPy: reshape, transpose, concatenate, stack, split. Matrix multiplication: np.dot()."
      },
      {
        en: "NumPy: where(), clip(), argmin(), argmax(), unique(), sort(). Random module."
      },
      {
        en: "Review Day: Use NumPy to implement standardization, normalize array, create distance matrix."
      },
      {
        en: "Pandas: Series — create, index, operations. DataFrame — create from dict, list of lists."
      },
      {
        en: "Pandas: read_csv, read_excel, read_json. head(), tail(), info(), describe(), shape, dtypes."
      },
      {
        en: "Pandas: column selection — df['col'], df[['a','b']]. Row selection — loc (label), iloc (position)."
      },
      {
        en: "Pandas: boolean filtering — df[df['age'] > 25]. Multiple conditions with & | ~."
      },
      {
        en: "Pandas: add column, rename, drop, sort_values(), value_counts(), unique(), nunique()."
      },
      {
        en: "Pandas: apply() — apply a function to each row or column. map() for element-wise on Series."
      },
      {
        en: "Review Day: Load Titanic CSV. Answer 10 questions using Pandas. Explore every column."
      },
      {
        en: "Pandas: groupby() basics — single column, multiple columns. Mean, count, sum per group."
      },
      {
        en: "Pandas: agg() — multiple aggregations at once. Named aggregations."
      },
      {
        en: "Pandas: pivot_table() — rows, columns, values, aggfunc. Compare to groupby."
      },
      {
        en: "Pandas: merge() — inner, left, right, outer. how parameter. on vs left_on/right_on."
      },
      {
        en: "Pandas: concat() — stack DataFrames vertically and horizontally. ignore_index."
      },
      {
        en: "Pandas: isnull(), fillna(), dropna(), bfill(), ffill(). Handle missing data strategies."
      },
      {
        en: "Review Day: Group Titanic by class and sex. Merge two datasets. Handle missing age column."
      }]
    },
    {
      en: "Week 7–9 — Data Cleaning & Visualization",
      days: [{
        en: "Data cleaning: duplicated(), drop_duplicates(), reset_index(). Identify data quality issues."
      },
      {
        en: "Outlier detection: IQR method. Z-score. Box plot to visualize. Remove or cap outliers."
      },
      {
        en: "String cleaning: str.strip(), str.lower(), str.replace(), str.extract(), str.contains()."
      },
      {
        en: "Datetime: pd.to_datetime(), .dt.year, .dt.month, .dt.dayofweek, timedelta."
      },
      {
        en: "Categorical data: astype('category'), pd.Categorical. Memory savings."
      },
      {
        en: "Feature engineering: create BMI from height/weight, age group from age, day of week from date."
      },
      {
        en: "Review Day: Messy dataset cleaning exercise. Turn raw CSV into clean, typed, analysis-ready DataFrame."
      },
      {
        en: "Matplotlib basics: figure, axes, plot(). Line chart with labels, title, legend."
      },
      {
        en: "Matplotlib: bar, barh, histogram, scatter. Colors, markers, linestyles."
      },
      {
        en: "Matplotlib: subplots — fig, axes = plt.subplots(2,2). Share x/y axes. Figure size, DPI."
      },
      {
        en: "Seaborn: set theme. countplot, barplot, boxplot, violinplot with hue parameter."
      },
      {
        en: "Seaborn: heatmap (correlation matrix), pairplot (all numeric columns vs each other), regplot."
      },
      {
        en: "Seaborn: distplot/histplot, kdeplot. Compare distributions of two groups."
      },
      {
        en: "Review Day: Titanic EDA — 10 visualizations. Survival rate by class, sex, age, embarked. Clear story."
      },
      {
        en: "Plotly Express: interactive bar, scatter, pie, sunburst, choropleth map. Use in Jupyter."
      },
      {
        en: "Plotly: update_layout(), add_traces(), facet. Share interactive HTML."
      },
      {
        en: "Best practices: choose right chart type. Avoid misleading visualizations. Color accessibility."
      },
      {
        en: "EDA process: ask questions → visualize → interpret → new questions. Iterative."
      },
      {
        en: "Review Day: Full EDA on a new dataset (e-commerce or healthcare). 15 visualizations. Tell a data story."
      },
      {
        en: "Review Day: Polish notebook. Add markdown explanations for every visualization. Push to GitHub."
      },
      {
        en: "Review Day: Fix weak areas in Pandas. redo 5 exercises from memory."
      }]
    }]
  },
  {
    en: {
      name: "Phase 2 — Statistics & SQL",
      tip: "📊 Statistics is the language of data. Do not skip. You need this for every data job."
    },
    weeks: [{
      en: "Week 10–13 — Statistics",
      days: [{
        en: "Descriptive stats: population vs sample. Mean, median, mode. When each is the right choice."
      },
      {
        en: "Spread: variance, standard deviation, range, IQR. Compute by hand then with numpy."
      },
      {
        en: "Shape: skewness, kurtosis. Left skew vs right skew. Real data examples."
      },
      {
        en: "5-number summary: min, Q1, median, Q3, max. Box plot interpretation."
      },
      {
        en: "Normal distribution: bell curve, 68-95-99.7 rule. Standard normal (z-score)."
      },
      {
        en: "Other distributions: binomial (coin flips), Poisson (events per time), exponential."
      },
      {
        en: "Review Day: Compute all descriptive stats on a real dataset. Interpret each number in plain English."
      },
      {
        en: "Probability basics: experiment, outcome, event. P(A), P(not A), P(A and B), P(A or B)."
      },
      {
        en: "Conditional probability: P(A|B). Bayes theorem. Real example: medical test."
      },
      {
        en: "Sampling: random, stratified, systematic. Sampling bias. Central limit theorem."
      },
      {
        en: "Correlation: Pearson (linear), Spearman (rank). scipy.stats.pearsonr(), spearmanr()."
      },
      {
        en: "Correlation vs causation: examples of spurious correlations. Why this matters."
      },
      {
        en: "Covariance: what it means, sign and magnitude. Correlation = normalized covariance."
      },
      {
        en: "Review Day: Correlation matrix on a dataset. Heatmap. Find strongest predictors of target variable."
      },
      {
        en: "Hypothesis testing framework: H0 (null) vs H1 (alternative). Decision procedure."
      },
      {
        en: "p-value: what it means, common misconceptions. Significance level alpha = 0.05."
      },
      {
        en: "Type I error (false positive) vs Type II error (false negative). Power of a test."
      },
      {
        en: "One-sample t-test: is the mean different from a target? scipy.stats.ttest_1samp()."
      },
      {
        en: "Two-sample t-test: is group A different from group B? Independent samples."
      },
      {
        en: "Paired t-test: before and after. Chi-square test: association between categoricals."
      },
      {
        en: "Review Day: Run 3 hypothesis tests on a real dataset. Interpret each result in plain English."
      },
      {
        en: "Confidence intervals: construct for a mean. Interpretation — what it actually means."
      },
      {
        en: "ANOVA: compare means of 3+ groups. F-statistic. When to use over t-test."
      },
      {
        en: "A/B testing: design — control vs treatment, metric, sample size. Run t-test, make decision."
      },
      {
        en: "Feature engineering with statistics: log transform, binning, standardization, normalization."
      },
      {
        en: "Resampling: bootstrap sampling. Simulate many samples. Build intuition for uncertainty."
      },
      {
        en: "Review Day: Full statistical analysis project. A/B test simulation. Write report as Jupyter notebook."
      },
      {
        en: "Review Day: Review all stats concepts. Take a stats quiz online. Fix gaps."
      },
      {
        en: "Review Day: Statistical case study — analyze a marketing campaign dataset. Conclude with recommendation."
      }]
    },
    {
      en: "Week 14–17 — SQL",
      days: [{
        en: "What is a relational database? Tables, rows, columns, primary key, foreign key."
      },
      {
        en: "SELECT, FROM, WHERE, ORDER BY, LIMIT, DISTINCT. Run 15 queries on sample DB."
      },
      {
        en: "Filtering: comparison operators, BETWEEN, IN, LIKE, IS NULL, IS NOT NULL."
      },
      {
        en: "Aggregation: COUNT(*), COUNT(col), SUM, AVG, MIN, MAX. NULL behavior in aggregates."
      },
      {
        en: "GROUP BY: group then aggregate. HAVING: filter on aggregate (not WHERE)."
      },
      {
        en: "ORDER BY with multiple columns. ASC, DESC. Limit ranked results."
      },
      {
        en: "Review Day: SQL exercises — 10 queries on a customer/orders/products database."
      },
      {
        en: "INNER JOIN: rows that match in both tables. LEFT JOIN: all left rows, matching right."
      },
      {
        en: "RIGHT JOIN, FULL OUTER JOIN. Self-join: join a table to itself (manager hierarchy)."
      },
      {
        en: "Joining 3+ tables. Table aliases. Choose correct join type for each problem."
      },
      {
        en: "Subqueries in WHERE: find customers who bought product X. Correlated subqueries."
      },
      {
        en: "Subqueries in FROM: derived table. Subqueries in SELECT: scalar subquery."
      },
      {
        en: "CTEs: WITH clause. Recursive CTEs: hierarchy traversal. Why CTEs over subqueries."
      },
      {
        en: "Review Day: 15 JOIN + subquery problems on e-commerce dataset."
      },
      {
        en: "Window functions: OVER(). ROW_NUMBER(), RANK(), DENSE_RANK(). PARTITION BY."
      },
      {
        en: "Window functions: LAG(), LEAD() — compare to previous/next row. Running total with SUM() OVER."
      },
      {
        en: "Window functions: FIRST_VALUE(), LAST_VALUE(), NTILE(). Percent rank."
      },
      {
        en: "CASE WHEN: conditional logic in SQL. Pivot data using CASE WHEN + GROUP BY."
      },
      {
        en: "String functions: CONCAT, SUBSTRING, TRIM, UPPER, LOWER, REPLACE, COALESCE."
      },
      {
        en: "Date functions: EXTRACT, DATE_TRUNC, DATEDIFF, date arithmetic."
      },
      {
        en: "Review Day: 10 window function problems. Monthly revenue, top 3 per category, 7-day rolling average."
      },
      {
        en: "Query optimization: EXPLAIN ANALYZE. Index types. When indexes help vs hurt."
      },
      {
        en: "Normalization: 1NF, 2NF, 3NF. Star schema for analytics. Fact and dimension tables."
      },
      {
        en: "Python to SQL: psycopg2, SQLAlchemy engine, pd.read_sql(), df.to_sql()."
      },
      {
        en: "PostgreSQL setup: install locally or use Docker. pgAdmin. Create database and tables."
      },
      {
        en: "SQL capstone planning: load a dataset into PostgreSQL. Write 20 business questions."
      },
      {
        en: "SQL capstone: answer all 20 questions. Mix aggregation, joins, CTEs, windows."
      },
      {
        en: "Review Day: SQL capstone complete. Push queries to GitHub with comments explaining each."
      }]
    }]
  },
  {
    en: {
      name: "Phase 3 — Machine Learning",
      tip: "🎯 Focus on understanding algorithms deeply, not collecting them. One well-understood model beats five poorly understood ones."
    },
    weeks: [{
      en: "Week 18–22 — Core ML Algorithms",
      days: [{
        en: "ML types: supervised, unsupervised, semi-supervised, reinforcement. Problem types."
      },
      {
        en: "sklearn ecosystem: estimators, fit, predict, transform. Pipeline concept."
      },
      {
        en: "Train/test split: why you need it. Leakage: the most common beginner mistake."
      },
      {
        en: "Overfitting: model too complex. Underfitting: model too simple. Bias-variance tradeoff."
      },
      {
        en: "Linear regression: OLS, cost function (MSE), gradient descent. Fit a line to data."
      },
      {
        en: "Linear regression: coefficients interpretation, feature importance, multiple features."
      },
      {
        en: "Review Day: House price prediction — EDA, clean, train linear regression, evaluate, visualize residuals."
      },
      {
        en: "Polynomial features: non-linear relationships. Ridge: L2 regularization. Lasso: L1, feature selection."
      },
      {
        en: "Logistic regression: sigmoid, log loss, decision boundary. Binary and multiclass (OvR)."
      },
      {
        en: "Confusion matrix: TP, TN, FP, FN. Accuracy, precision, recall, F1. When each matters."
      },
      {
        en: "ROC curve: AUC-ROC. Interpret. Choose threshold based on business need."
      },
      {
        en: "Decision tree: Gini impurity, entropy, information gain. max_depth, min_samples_split."
      },
      {
        en: "Visualize decision tree: export_graphviz. Understand what the model learned."
      },
      {
        en: "Review Day: Titanic survival prediction — logistic regression vs decision tree. Full comparison."
      },
      {
        en: "Random forest: bagging, sampling with replacement. Feature importance. OOB score."
      },
      {
        en: "Gradient boosting: AdaBoost, Gradient Boosting, XGBoost, LightGBM. Key differences."
      },
      {
        en: "XGBoost: install, train, feature importance, early stopping, learning_rate, n_estimators."
      },
      {
        en: "KNN: distance metrics (Euclidean, Manhattan, Cosine). Choosing k. Scaling required."
      },
      {
        en: "SVM: hyperplane, margin, support vectors. Kernel trick: RBF kernel. C and gamma."
      },
      {
        en: "Naive Bayes: Bayes theorem, conditional independence assumption. GaussianNB, MultinomialNB."
      },
      {
        en: "Review Day: Compare 5 classifiers (LR, DT, RF, XGBoost, SVM) on same dataset. Table of metrics."
      },
      {
        en: "K-Means: centroids, inertia, elbow method, silhouette score. Customer segmentation."
      },
      {
        en: "Hierarchical clustering: dendrogram, Ward linkage. DBSCAN: density-based, no k needed."
      },
      {
        en: "PCA: explained variance, scree plot. Reduce to 2D, visualize clusters."
      },
      {
        en: "Handling imbalanced data: SMOTE (oversample minority), undersampling, class_weight."
      },
      {
        en: "Feature scaling: StandardScaler, MinMaxScaler, RobustScaler. What happens without scaling."
      },
      {
        en: "Encoding: LabelEncoder (ordinal), OneHotEncoder (nominal). pd.get_dummies. Target encoding."
      },
      {
        en: "Review Day: Full classification project — imbalanced medical dataset. Best model with all preprocessing."
      }]
    },
    {
      en: "Week 23–26 — Advanced ML & Deployment",
      days: [{
        en: "Pipeline: chain scaler + encoder + model. ColumnTransformer for mixed data types."
      },
      {
        en: "Cross-validation: k-fold, stratified k-fold. cross_val_score(), cross_validate()."
      },
      {
        en: "GridSearchCV: define param_grid, fit, best_params_, best_score_."
      },
      {
        en: "RandomizedSearchCV: faster for many params. Optuna: modern hyperparameter tuning."
      },
      {
        en: "Feature selection: SelectKBest (chi2, f_classif), RFE, feature importances from tree."
      },
      {
        en: "Model interpretation: SHAP values. Which features drive predictions most."
      },
      {
        en: "Review Day: Hyperparameter-tuned full pipeline on Churn dataset. SHAP visualization."
      },
      {
        en: "Save models: joblib.dump(), pickle. Load and predict on new data."
      },
      {
        en: "FastAPI intro: install uvicorn, create app, GET and POST routes, run server."
      },
      {
        en: "FastAPI: Pydantic model for request body. Predict endpoint that loads model and returns prediction."
      },
      {
        en: "MLflow: install, start server, log params, log metrics, log model. Compare runs in UI."
      },
      {
        en: "MLflow model registry: register best model, load by name and version in API."
      },
      {
        en: "Docker for ML API: Dockerfile, COPY model file, install requirements. Build and test."
      },
      {
        en: "Review Day: ML API containerized. Postman tests. Model loads and predicts correctly."
      },
      {
        en: "Deploy FastAPI to Render. Pass model as file or load from URL."
      },
      {
        en: "Monitor API: log each prediction, input, output, latency. Detect when distribution drifts."
      },
      {
        en: "A/B model deployment: run two models, split traffic, compare performance."
      },
      {
        en: "Capstone project planning: pick a real dataset. Define a business problem and success metric."
      },
      {
        en: "Capstone: EDA phase — 10+ visualizations, statistical analysis, data quality report."
      },
      {
        en: "Capstone: Feature engineering — create at least 5 new features. Document why each."
      },
      {
        en: "Capstone: Train 4 models. Cross-validate each. Compare with metrics table."
      },
      {
        en: "Capstone: Tune best model. SHAP analysis. Write model card (what it does, limitations)."
      },
      {
        en: "Capstone: Deploy as FastAPI on Render. MLflow tracking. Docker setup."
      },
      {
        en: "Capstone: GitHub repo with clean README, notebook, API code, requirements.txt, model card."
      },
      {
        en: "Review Day: Walk through full capstone out loud. Explain every decision. This is your interview story."
      },
      {
        en: "Review Day: Fix gaps. Review statistics and SQL once more. Practice 5 mock interview questions."
      },
      {
        en: "Review Day: Polish GitHub profile. Update LinkedIn. Write a project blog post."
      }]
    }]
  }]
},
{
  id: "ml-only",
  color: "#ec4899",
  en: {
    title: "Machine Learning Only",
    days: "240 days"
  },
  phases: [
    {
      en: {
        name: "Phase 1 — Python & Math Foundations",
        tip: "📐 Intuition first, formulas second. If you understand why, the math becomes easy."
      },
      weeks: [
        {
          en: "Week 1 — Python Basics",
          days: [
            { en: "Python setup: install Python 3, VS Code, extensions. Run your first print('hello world')." },
            { en: "Variables & data types: int, float, str, bool. Type conversion. f-strings." },
            { en: "Operators & expressions: arithmetic, comparison, logical. Precedence rules." },
            { en: "if / elif / else: write 5 programs using conditionals. Nested conditions." },
            { en: "for loops: range(), iterate over lists. Loop with index using enumerate()." },
            { en: "while loops: condition-based loops. break, continue, pass. Avoid infinite loops." },
            { en: "Review Day: Build a number-guessing game using all week 1 concepts." }
          ]
        },
        {
          en: "Week 2 — Python Intermediate",
          days: [
            { en: "Lists: create, index, slice, append, remove, sort, reverse. Nested lists." },
            { en: "Tuples & sets: immutability, set operations (union, intersection, difference)." },
            { en: "Dictionaries: key-value pairs, get(), update(), keys(), values(), items()." },
            { en: "Functions: def, parameters, return, default args, *args, **kwargs." },
            { en: "List comprehensions: [x*2 for x in range(10) if x%2==0]. Dict comprehensions." },
            { en: "Lambda functions: lambda x: x**2. Use with map(), filter(), sorted()." },
            { en: "Review Day: Build a simple student grade manager using lists, dicts, and functions." }
          ]
        },
        {
          en: "Week 3 — Python Advanced + OOP",
          days: [
            { en: "File I/O: open(), read(), write(), with statement. Read a CSV manually line by line." },
            { en: "Error handling: try/except/finally. Raise custom exceptions. Common error types." },
            { en: "Modules & imports: import, from x import y, __name__=='__main__'. os, sys, math." },
            { en: "OOP basics: class, __init__, self, instance variables, methods." },
            { en: "OOP advanced: inheritance, super(), method overriding, @staticmethod, @classmethod." },
            { en: "Iterators & generators: __iter__, __next__, yield. Memory-efficient loops." },
            { en: "Review Day: Build a Bank Account class with deposit, withdraw, and transaction history." }
          ]
        },
        {
          en: "Week 4 — NumPy & Pandas",
          days: [
            { en: "NumPy: array creation — np.array(), np.zeros(), np.ones(), np.arange(), np.linspace()." },
            { en: "NumPy: indexing, slicing, boolean masking, fancy indexing, reshaping." },
            { en: "NumPy: math ops — add, multiply, dot product, broadcasting rules." },
            { en: "Pandas: Series and DataFrame creation. read_csv(), head(), info(), describe()." },
            { en: "Pandas: filtering, loc[], iloc[], adding/dropping columns, rename()." },
            { en: "Pandas: groupby(), merge(), concat(), fillna(), dropna(), value_counts()." },
            { en: "Review Day: Load Titanic dataset, clean it, and answer 5 analysis questions." }
          ]
        },
        {
          en: "Week 5 — Visualization & Math",
          days: [
            { en: "Matplotlib: line, scatter, bar, histogram. Labels, titles, legends, subplots." },
            { en: "Seaborn: heatmap, boxplot, pairplot, violin plot. Style themes." },
            { en: "Linear algebra: scalar, vector, matrix. Notation. Why ML uses these." },
            { en: "Vector ops: addition, scalar multiply, dot product, magnitude, normalization." },
            { en: "Matrix ops: addition, multiplication, transpose. Identity matrix, inverse." },
            { en: "Calculus: derivative, chain rule, gradient — direction of steepest ascent." },
            { en: "Review Day: Implement dot product, matrix multiply, and gradient manually in NumPy." }
          ]
        },
        {
          en: "Week 6 — Statistics & Probability",
          days: [
            { en: "Stats: population vs sample. Mean, median, mode. Variance, standard deviation." },
            { en: "Distributions: normal, binomial, Poisson. Sample from each using NumPy." },
            { en: "Probability: P(A), P(A|B), Bayes theorem. Medical test example." },
            { en: "Gradient descent intuition: step downhill to minimize loss. Learning rate effect." },
            { en: "Implement gradient descent for y = x² from scratch. Watch it converge." },
            { en: "Eigenvalues & eigenvectors: intuition. Why PCA uses them." },
            { en: "Review Day: Full math notebook — all concepts with NumPy code and visualizations." }
          ]
        },
        {
          en: "Week 7 — Sklearn & ML Foundations",
          days: [
            { en: "Sklearn: estimator API — fit(), predict(), score(). Load built-in datasets." },
            { en: "Train/test split. Data leakage. Stratified split for imbalanced classes." },
            { en: "Evaluation (classification): accuracy, precision, recall, F1, AUC-ROC." },
            { en: "Confusion matrix: TP, TN, FP, FN. When precision matters more than recall." },
            { en: "Evaluation (regression): MAE, MSE, RMSE, R-squared. Residual plots." },
            { en: "Cross-validation: k-fold, cross_val_score(), stratified k-fold." },
            { en: "Review Day: End-to-end Iris pipeline — load, split, train 3 models, compare accuracy." },
            { en: "Pipeline: chain preprocessing and model. ColumnTransformer for mixed types." },
            { en: "Review Day: 4 classifiers, 3 metrics each, confusion matrix, ROC curve." }
          ]
        }
      ]
    },
    {
      en: {
        name: "Phase 2 — Classical ML Mastery",
        tip: "🤖 Go deeper on fewer algorithms. One algorithm understood deeply beats 10 run as black boxes."
      },
      weeks: [
        {
          en: "Week 8–9 — Supervised Learning: Regression & Classification",
          days: [
            { en: "Linear regression from scratch: hypothesis, MSE cost, gradient descent. Compare to sklearn." },
            { en: "Multiple linear regression: matrix form, OLS solution, assumptions." },
            { en: "Polynomial regression: PolynomialFeatures. Tradeoff: complexity vs overfitting." },
            { en: "Ridge (L2): what regularization does. Effect of alpha. Why it does not zero weights." },
            { en: "Lasso (L1): sparse solution. Feature selection effect. ElasticNet: mix of both." },
            { en: "Logistic regression from scratch: sigmoid, log loss, gradient update. vs sklearn." },
            { en: "Review Day: House price regression — baseline, feature engineering, Ridge, Lasso, compare." },
            { en: "Feature engineering: log transform, binning, interaction terms, datetime features." },
            { en: "Scaling: StandardScaler, MinMaxScaler, RobustScaler. When to use each." },
            { en: "Encoding: LabelEncoder, OneHotEncoder, OrdinalEncoder. Target encoding." },
            { en: "Missing values: SimpleImputer, KNNImputer, IterativeImputer. Strategy comparison." },
            { en: "Overfitting vs underfitting: bias-variance tradeoff. Learning curves." },
            { en: "Review Day: Full preprocessing pipeline on a messy real-world dataset." },
            { en: "Review Day: Regression project — energy consumption. All techniques applied." }
          ]
        },
        {
          en: "Week 10–11 — Tree Models & Ensembles",
          days: [
            { en: "Decision tree from scratch: splitting algorithm, Gini impurity calculation, recursion." },
            { en: "DT: max_depth, min_samples_split, min_samples_leaf. Effect of each on tree size." },
            { en: "Random forest: bagging theory. Out-of-bag error. Feature importance. Bootstrap sampling." },
            { en: "ExtraTrees: more random than RF. When it beats RF." },
            { en: "AdaBoost: weak learners, weighted voting, sequential training." },
            { en: "Gradient Boosting: additive model, each tree fits residuals. n_estimators, learning_rate, max_depth." },
            { en: "Review Day: Titanic — tune DT, RF, GBM with GridSearchCV. Feature importance comparison." },
            { en: "XGBoost: regularization terms, shrinkage, column sampling, hardware-optimized." },
            { en: "XGBoost: early stopping, eval_metric, learning curves, xgb.plot_importance()." },
            { en: "LightGBM: leaf-wise growth, categorical features natively, faster than XGBoost." },
            { en: "CatBoost: ordered boosting, handles categoricals without encoding." },
            { en: "Ensemble stacking: meta-learner on top of base models. StackingClassifier." },
            { en: "Voting: hard voting, soft voting. VotingClassifier with 3+ diverse models." },
            { en: "Review Day: Kaggle-style competition exercise — beat baseline by 3%+ using ensembles." }
          ]
        },
        {
          en: "Week 12 — SVM, KNN, Naive Bayes & Tuning",
          days: [
            { en: "SVM from scratch: support vectors, margin, convex optimization concept." },
            { en: "SVM kernels: linear, polynomial, RBF. How kernel trick maps to higher dimensions." },
            { en: "KNN: implement from scratch using distance matrix. Brute force vs KD-tree." },
            { en: "Naive Bayes: derive with Bayes theorem. Gaussian, Multinomial, Bernoulli variants." },
            { en: "Hyperparameter tuning: GridSearchCV, RandomizedSearchCV, Optuna (Bayesian)." },
            { en: "Feature selection: SelectKBest, RFE, Boruta, SHAP-based selection." },
            { en: "Review Day: Best model for Churn prediction. Full pipeline, tuned, with SHAP explanation." },
            { en: "Imbalanced data: SMOTE, ADASYN, BorderlineSMOTE. Class weight. Threshold moving." },
            { en: "Calibration: Platt scaling, isotonic regression. Reliability diagrams." },
            { en: "Review Day: Fraud detection — imbalanced, calibrated probabilities, threshold analysis." },
            { en: "Review Day: Classify text spam using Naive Bayes + TF-IDF pipeline." }
          ]
        },
        {
          en: "Week 13–14 — Unsupervised Learning",
          days: [
            { en: "K-Means from scratch: random init, assign clusters, update centroids, convergence." },
            { en: "Elbow method for k selection. Silhouette score. Inertia vs silhouette tradeoff." },
            { en: "K-Means++: smarter initialization. MiniBatchKMeans for large datasets." },
            { en: "Customer segmentation project: RFM analysis + K-Means. Interpret each cluster." },
            { en: "Hierarchical clustering: agglomerative approach. Linkage: ward, complete, average." },
            { en: "Dendrogram: read it, choose cut height. Compare to K-Means on same data." },
            { en: "Review Day: Cluster customers with both methods. Which gives more meaningful segments?" },
            { en: "DBSCAN: core points, border points, noise. eps and min_samples. No k needed." },
            { en: "HDBSCAN: hierarchical density. Handles clusters of varying density." },
            { en: "PCA from scratch: covariance matrix, eigenvectors, project data." },
            { en: "PCA with sklearn: n_components, explained_variance_ratio_, scree plot." },
            { en: "t-SNE: non-linear dimensionality reduction for visualization. perplexity parameter." },
            { en: "UMAP: faster than t-SNE, preserves global structure better." },
            { en: "Review Day: Reduce MNIST to 2D with PCA, t-SNE, UMAP. Plot colored by digit." },
            { en: "Anomaly detection: Isolation Forest, One-Class SVM, Local Outlier Factor." },
            { en: "Association rules: Apriori algorithm. Support, confidence, lift. Market basket analysis." },
            { en: "Matrix factorization: SVD, NMF. Application to recommendation systems." },
            { en: "Collaborative filtering: user-user, item-item. Simple recommender from scratch." },
            { en: "Review Day: Movie recommendation system using matrix factorization." },
            { en: "Review Day: Anomaly detection on network traffic data. Flag outliers." },
            { en: "Review Day: Full unsupervised project — cluster, reduce, visualize, interpret. GitHub." }
          ]
        }
      ]
    },
    {
      en: {
        name: "Phase 3 — Deep Learning",
        tip: "🧠 Neural networks are the foundation of modern AI. Understand them at every level — not just the API."
      },
      weeks: [
        {
          en: "Week 15–17 — Neural Networks & Deep Learning",
          days: [
            { en: "Biological neuron → artificial neuron. Perceptron: weights, bias, activation." },
            { en: "Activation functions: step, sigmoid, tanh, ReLU, Leaky ReLU, ELU, GELU, Softmax." },
            { en: "Network architecture: input layer, hidden layers, output layer. Universal approximation." },
            { en: "Forward pass: manual calculation for a 2-layer net on paper." },
            { en: "Loss functions: MSE, MAE, binary cross-entropy, categorical cross-entropy, Huber." },
            { en: "Backpropagation: chain rule for partial derivatives. Update each weight." },
            { en: "Review Day: Implement a 2-layer neural net in NumPy. No Keras. Train on XOR problem." },
            { en: "Optimizers: SGD (vanilla, momentum, Nesterov). Implement from scratch." },
            { en: "Adaptive optimizers: Adagrad, RMSProp, Adam. Why Adam is the default." },
            { en: "Learning rate: too high (diverge), too low (slow). LR schedulers: step, cosine, warmup." },
            { en: "Keras: Sequential, Dense, compile (optimizer, loss, metrics), fit, evaluate, predict." },
            { en: "Keras: callbacks — EarlyStopping, ModelCheckpoint, ReduceLROnPlateau." },
            { en: "MNIST with Keras: 3-layer Dense net, 99% accuracy. Plot learning curves." },
            { en: "Review Day: MNIST with different architectures — 1 layer vs 5 layers. Compare." },
            { en: "Overfitting in deep nets: Dropout (randomly zero neurons), L1/L2 weight regularization." },
            { en: "Batch normalization: normalize activations. Where to place. Effect on training speed." },
            { en: "Weight initialization: Xavier, He, random. Why wrong init causes vanishing gradients." },
            { en: "Gradient problems: vanishing (deep nets + sigmoid), exploding (RNNs). Mitigation." },
            { en: "Convolutional layer: filter, stride, padding, feature map. Edge detection from scratch." },
            { en: "CNN architecture: Conv2D → BatchNorm → ReLU → MaxPool → Flatten → Dense." },
            { en: "Review Day: CNN on CIFAR-10. Compare Conv1, Conv2, Conv3 versions. Visualize filters." },
            { en: "Data augmentation: ImageDataGenerator. Rotation, flip, zoom, shift, brightness." },
            { en: "Residual connections: skip connections, why they solve vanishing gradients. ResNet." },
            { en: "Transfer learning: pre-trained EfficientNetB0. Freeze base, train top layers." },
            { en: "Fine-tuning: unfreeze last N layers, train with very low LR." },
            { en: "Object detection intro: YOLO concept, bounding boxes, IoU. Not implementation, just understanding." },
            { en: "Image segmentation intro: semantic vs instance. U-Net architecture concept." },
            { en: "Review Day: Transfer learning on custom image dataset. Achieve 90%+ accuracy." }
          ]
        },
        {
          en: "Week 18 — RNNs & Time Series",
          days: [
            { en: "RNNs: sequence problem, hidden state, vanishing gradient over time." },
            { en: "LSTM: forget gate, input gate, output gate. Why better than vanilla RNN." },
            { en: "GRU: simpler than LSTM. Often similar performance." },
            { en: "Time series forecasting: sliding window, stateful vs stateless LSTM." },
            { en: "Seq2Seq: encoder-decoder architecture. Machine translation concept." },
            { en: "Review Day: Stock price direction prediction using LSTM. Feature engineering for time series." },
            { en: "Review Day: Full DL project — image or text. Pick one, do it deeply." }
          ]
        }
      ]
    },
    {
      en: {
        name: "Phase 4 — NLP & Transformers",
        tip: "📝 From TF-IDF to Transformers. Understand every step of the evolution."
      },
      weeks: [
        {
          en: "Week 19–21 — NLP & Transformers",
          days: [
            { en: "NLP pipeline: raw text → tokenize → clean → vectorize → model → output." },
            { en: "Tokenization: word, subword (BPE, WordPiece), character. Sentence tokenization." },
            { en: "Cleaning: stopwords, punctuation, case normalization. NLTK, spaCy." },
            { en: "Stemming vs lemmatization: porter stemmer, WordNetLemmatizer. When each matters." },
            { en: "Bag of words: CountVectorizer. TF-IDF: TfidfVectorizer. Feature matrix." },
            { en: "Sentiment analysis: TF-IDF + Logistic Regression on IMDB dataset." },
            { en: "Review Day: Text classification comparison — NB, LR, SVM on same dataset." },
            { en: "Word embeddings: Word2Vec (Skip-gram, CBOW). Word relationships via arithmetic." },
            { en: "GloVe: global co-occurrence stats. FastText: subword, handles OOV words." },
            { en: "spaCy embeddings: en_core_web_md. Sentence similarity. Text clustering." },
            { en: "Attention mechanism: why RNNs fail at long sequences. Scaled dot product attention." },
            { en: "Multi-head attention: attend to different aspects simultaneously." },
            { en: "Positional encoding: inject position into embeddings." },
            { en: "Review Day: Implement attention from scratch in NumPy. Visualize attention weights." },
            { en: "Transformer architecture: encoder-decoder, residual connections, layer norm." },
            { en: "BERT: bidirectional, masked language model. tokenizer, model, output." },
            { en: "Hugging Face: AutoTokenizer, AutoModel, AutoModelForSequenceClassification." },
            { en: "Fine-tune BERT on text classification: Trainer API, TrainingArguments." },
            { en: "GPT architecture: causal (left-to-right). Text generation, temperature, top-k, top-p." },
            { en: "Prompt engineering: zero-shot, few-shot. System prompts. Chain of thought." },
            { en: "Review Day: Fine-tuned BERT classifier on news categories dataset. Evaluate carefully." },
            { en: "LoRA: low-rank adaptation. Why full fine-tuning LLMs is impractical." },
            { en: "PEFT library: LoRA config, model wrapping, training with small GPU." },
            { en: "Llama / Mistral: load with bitsandbytes (4-bit quantization). Run locally." },
            { en: "Evaluate LLMs: BLEU, ROUGE, BERTScore, human eval. When metrics are misleading." },
            { en: "Review Day: Full NLP project — fine-tune a model, evaluate, deploy as API." },
            { en: "Review Day: Reproduce a Hugging Face model card. Understand every section." },
            { en: "Review Day: NLP recap — TF-IDF → embeddings → transformers. Explain the evolution." }
          ]
        }
      ]
    },
    {
      en: {
        name: "Phase 5 — MLOps & Deployment",
        tip: "🚀 Building the model is half the job. If you can't deploy and monitor it, it's useless in production."
      },
      weeks: [
        {
          en: "Week 22–26 — MLOps & Capstone",
          days: [
            { en: "MLOps concept: bridge between ML and engineering. Why models fail in production." },
            { en: "Experiment tracking: MLflow setup. Log params, metrics, artifacts per run." },
            { en: "MLflow model registry: register, stage (staging, production), load by name." },
            { en: "DVC: data version control. Track large datasets and model files with Git." },
            { en: "FastAPI: create ML serving API. Pydantic input schema. Predict endpoint." },
            { en: "Streaming predictions: Server-Sent Events with FastAPI for LLM text streaming." },
            { en: "Review Day: Serve trained XGBoost + FastAPI. Load from MLflow registry." },
            { en: "Docker: Dockerfile for Python ML app. Multi-stage builds to reduce image size." },
            { en: "Docker Compose: API + model server + MLflow. Start everything with one command." },
            { en: "Deploy to Render/Railway: env vars, Dockerfile deploy, free PostgreSQL." },
            { en: "Deploy to Hugging Face Spaces: Gradio or Streamlit frontend for your model." },
            { en: "Monitoring: log predictions, latency, error rate. Prometheus + Grafana concept." },
            { en: "Data drift: detect when input distribution shifts. Evidently AI library." },
            { en: "Review Day: Full MLOps pipeline — train, log, register, serve, monitor. Live on Render." },
            { en: "Capstone planning: define problem, dataset, success metric, deployment target." },
            { en: "Capstone: EDA and feature engineering. Document all decisions." },
            { en: "Capstone: Train 5 models. Cross-validate. Build best pipeline." },
            { en: "Capstone: Hyperparameter tuning with Optuna. SHAP analysis." },
            { en: "Capstone: FastAPI endpoint. Docker. MLflow tracking." },
            { en: "Capstone: Deploy to Render. Gradio UI on HF Spaces." },
            { en: "Capstone: GitHub README. Model card. Dataset card. Write a blog post." },
            { en: "Review Day: Walk through capstone out loud. Simulate a data science interview." },
            { en: "Review Day: Review all math, stats, algorithms. Identify and fix remaining gaps." },
            { en: "Review Day: Mock interview — 5 ML concept questions, 2 coding problems, 1 case study." }
          ]
        }
      ]
    }
  ]
},
{
  id: "csharp-dotnet",
  color: "#8b5cf6",
  en: {
    title: "C# → .NET Developer",
    days: "180 days"
  },
  phases: [{
    en: {
      name: "Phase 1 — C# Fundamentals",
      tip: "💡 C# and Java are similar. Focus on differences: properties, LINQ, async/await — these are where C# shines."
    },
    weeks: [{
      en: "Week 1–5 — C# Syntax, OOP & Advanced Features",
      days: [{
        en: "Install .NET 8 SDK + Visual Studio Community. Hello World. Solution and project structure."
      },
      {
        en: "Variables, types: int, double, decimal, string, bool. var keyword. Nullable types."
      },
      {
        en: "String interpolation: $\"Hello {name}\". Verbatim strings. String methods."
      },
      {
        en: "Operators: arithmetic, comparison, logical. Ternary. Null coalescing: ?? and ??=."
      },
      {
        en: "Control flow: if/else, switch expression (C# 8+), for, while, foreach, break, continue."
      },
      {
        en: "Arrays: single, multi-dimensional, jagged. List<T>, Dictionary<K,V>, HashSet<T>."
      },
      {
        en: "Review Day: Build a console calculator and a word frequency counter."
      },
      {
        en: "Classes: fields, constructors, properties, auto-properties ({get; set;})."
      },
      {
        en: "Access modifiers: public, private, protected, internal. Encapsulation."
      },
      {
        en: "Methods: overloading, params keyword, ref and out parameters."
      },
      {
        en: "Inheritance: base keyword, virtual, override, new, sealed."
      },
      {
        en: "Interfaces: implement multiple interfaces. Explicit implementation."
      },
      {
        en: "Abstract classes: abstract methods, abstract properties."
      },
      {
        en: "Review Day: Bank Account system with abstract Account, SavingsAccount, CheckingAccount."
      },
      {
        en: "Exceptions: try/catch/finally. Exception filters. throw vs throw ex."
      },
      {
        en: "Generics: class Pair<T,U>, method T Max<T>(). Constraints: where T : IComparable<T>."
      },
      {
        en: "Delegates: Func<T,TResult>, Action<T>, Predicate<T>. Multicast delegates."
      },
      {
        en: "Events: event keyword, EventHandler, EventArgs. Pub/Sub pattern."
      },
      {
        en: "Enums: define, cast, Enum.GetValues(), [Flags] attribute."
      },
      {
        en: "Structs: value type vs reference type. Records (C# 9): immutable data objects."
      },
      {
        en: "Review Day: Library system — Book record, LibraryService with events, BookNotFoundException."
      },
      {
        en: "Pattern matching: is, switch with patterns, property patterns, relational patterns."
      },
      {
        en: "Nullable reference types: enable in project, ?, !, null forgiving operator."
      },
      {
        en: "Tuples: (int x, int y). Deconstruction. ValueTuple vs Tuple."
      },
      {
        en: "File I/O: File.ReadAllText(), File.WriteAllText(), StreamReader, StreamWriter."
      },
      {
        en: "JSON with System.Text.Json: JsonSerializer.Serialize(), Deserialize(). [JsonPropertyName]."
      },
      {
        en: "Async/await: Task, Task<T>, async method, await, ConfigureAwait(false)."
      },
      {
        en: "Review Day: Async file processor — read JSON, process data, write results."
      },
      {
        en: "LINQ basics: Where(), Select(), OrderBy(), First(), FirstOrDefault(), Count(), Any(), All()."
      },
      {
        en: "LINQ: GroupBy(), Join(), Distinct(), Take(), Skip(), Sum(), Average(), Min(), Max()."
      },
      {
        en: "LINQ: query syntax vs method syntax. Deferred execution. ToList() vs IEnumerable."
      },
      {
        en: "Git + GitHub: branch, commit, PR workflow. NuGet: install packages, Package Manager."
      },
      {
        en: "Design patterns: Repository, Factory, Singleton, Builder, Strategy, Observer."
      },
      {
        en: "Review Day: Student Management system — full OOP, LINQ queries, JSON persistence, async file ops."
      },
      {
        en: "Review Day: Fix any weak areas. Write mini projects: grade calculator, todo list, number guesser."
      }]
    }]
  },
  {
    en: {
      name: "Phase 2 — ASP.NET Core Web APIs",
      tip: "⚡ ASP.NET Core is one of the fastest web frameworks in the world. Master the fundamentals before advanced topics."
    },
    weeks: [{
      en: "Week 6–9 — REST APIs & Validation & Middleware",
      days: [{
        en: "Create ASP.NET Core Web API project. Explore: Program.cs, launchSettings.json, appsettings."
      },
      {
        en: "Minimal APIs vs Controllers. Start with Controllers."
      },
      {
        en: "Controllers: [ApiController], [Route], [HttpGet], [HttpPost], [HttpPut], [HttpDelete]."
      },
      {
        en: "ActionResult<T>: return Ok(), Created(), NoContent(), BadRequest(), NotFound()."
      },
      {
        en: "Route templates: [Route(\"api/[controller]\")]. Attribute routing."
      },
      {
        en: "Model binding: [FromBody], [FromRoute], [FromQuery], [FromHeader]."
      },
      {
        en: "Review Day: Full CRUD for a Product API with in-memory list."
      },
      {
        en: "DTOs: request DTO, response DTO, update DTO. Separate from domain model."
      },
      {
        en: "AutoMapper: CreateMap<Source,Dest>. Map in controller. ProjectTo for EF queries."
      },
      {
        en: "Data Annotations: [Required], [MaxLength], [Range], [EmailAddress], [RegularExpression]."
      },
      {
        en: "FluentValidation: AbstractValidator<T>, RuleFor, Must, When. Register in DI."
      },
      {
        en: "Middleware pipeline: how it works, order matters. Write a custom middleware."
      },
      {
        en: "Dependency Injection: AddScoped, AddTransient, AddSingleton. Lifetime differences."
      },
      {
        en: "Review Day: Product API with DTOs, AutoMapper, FluentValidation, custom middleware."
      },
      {
        en: "Global exception handling: UseExceptionHandler(), ProblemDetails, custom middleware."
      },
      {
        en: "Logging: ILogger<T>, LogInformation, LogWarning, LogError. Serilog: structured logging."
      },
      {
        en: "Configuration: appsettings.json, appsettings.Development.json, user secrets, env vars."
      },
      {
        en: "Options pattern: IOptions<T>, bind config section to typed class."
      },
      {
        en: "Swagger with Swashbuckle: XML comments, [ProducesResponseType], bearer auth in Swagger."
      },
      {
        en: "API versioning: URL path, query string, header. Deprecated versions."
      },
      {
        en: "Review Day: Blog API with versioning, Swagger, Serilog, ProblemDetails error format."
      },
      {
        en: "Pagination: skip/take pattern. PagedResponse<T>. Cursor-based pagination concept."
      },
      {
        en: "Filtering and sorting: parse query params, apply to query."
      },
      {
        en: "CORS: AddCors(), UseCors(). AllowedOrigins, methods, headers."
      },
      {
        en: "Rate limiting (ASP.NET Core 7+): AddRateLimiter, fixed window, sliding window, token bucket."
      },
      {
        en: "Health checks: AddHealthChecks(), MapHealthChecks(). DB health check."
      },
      {
        en: "Review Day: Final Review — Blog API polished with all middleware, validation, logging, Swagger."
      },
      {
        en: "Review Day: Postman collection for entire Blog API. All happy path + error cases."
      }]
    },
    {
      en: "Week 10–13 — EF Core & Authentication",
      days: [{
        en: "EF Core: what it is. DbContext, DbSet<T>, Code First vs Database First."
      },
      {
        en: "Entity configuration: [Key], [Required], [MaxLength], [NotMapped]. Data annotations."
      },
      {
        en: "Fluent API: OnModelCreating(), HasKey(), HasRequired(), HasMaxLength(). Better than annotations."
      },
      {
        en: "Migrations: dotnet ef migrations add, dotnet ef database update. Migration file anatomy."
      },
      {
        en: "CRUD with EF: ToListAsync(), FindAsync(), AddAsync(), SaveChangesAsync(), Remove()."
      },
      {
        en: "Querying: Where(), OrderBy(), Include(), ThenInclude(), FirstOrDefaultAsync()."
      },
      {
        en: "Review Day: Connect Product API to SQLite. Migrate database. Test all CRUD."
      },
      {
        en: "Relationships: one-to-many, many-to-many (implicit join table in EF Core 5+), one-to-one."
      },
      {
        en: "Loading strategies: Eager (Include), Explicit (Load), Lazy (virtual + proxies). N+1 problem."
      },
      {
        en: "Raw SQL: FromSqlRaw(), ExecuteSqlRaw(). When and why."
      },
      {
        en: "Repository pattern: IRepository<T>, GenericRepository<T>. Separate EF from business."
      },
      {
        en: "Unit of Work: IUnitOfWork with multiple repositories. SaveChangesAsync() in one place."
      },
      {
        en: "Switch to PostgreSQL with Npgsql. Connection string. pgAdmin view."
      },
      {
        en: "Review Day: Blog API with PostgreSQL, all relationships, Repository + UoW pattern."
      },
      {
        en: "ASP.NET Core Identity: install, configure. IdentityUser, IdentityRole, UserManager."
      },
      {
        en: "Identity: register endpoint — hash password, save user. Login — verify password."
      },
      {
        en: "JWT: install Microsoft.AspNetCore.Authentication.JwtBearer. Configure in Program.cs."
      },
      {
        en: "Generate JWT: JwtSecurityToken, claims, signing key, expiry."
      },
      {
        en: "Validate JWT: [Authorize] attribute. Extract user claims from token."
      },
      {
        en: "Role-based: [Authorize(Roles=\"Admin\")]. Add roles via UserManager."
      },
      {
        en: "Review Day: Secured Blog API — register, login, JWT, role-based access. Test in Postman."
      },
      {
        en: "Refresh tokens: store hashed refresh token in DB. Refresh endpoint."
      },
      {
        en: "Policy-based auth: AddAuthorization(), IAuthorizationRequirement, custom policy handler."
      },
      {
        en: "Caching: IMemoryCache, IDistributedCache. Redis with StackExchange.Redis."
      },
      {
        en: "Background services: IHostedService, BackgroundService. Hosted service for email queue."
      },
      {
        en: "SignalR: real-time communication. Hub, client connections, broadcast."
      },
      {
        en: "Review Day: Add caching + background service + refresh tokens to Blog API."
      },
      {
        en: "Review Day: Postman collection updated with auth flow. All tokens tested."
      }]
    },
    {
      en: "Week 14–18 — Testing, Docker & Deployment",
      days: [{
        en: "xUnit: [Fact], [Theory], [InlineData]. Assertions: Assert.Equal, Assert.True, Assert.Throws."
      },
      {
        en: "Moq: new Mock<T>(), Setup().Returns(), Verify(). Test service layer in isolation."
      },
      {
        en: "Test controller: mock service. Use ObjectResult. Assert status code and value."
      },
      {
        en: "Integration tests: WebApplicationFactory<Program>. HttpClient. Test HTTP endpoints."
      },
      {
        en: "Test database: use SQLite in-memory for integration tests. Seed test data."
      },
      {
        en: "FluentAssertions: readable assertions. Should().BeEquivalentTo()."
      },
      {
        en: "Review Day: Write 25 tests for Blog API. All layers covered. All tests green."
      },
      {
        en: "Code coverage: Coverlet + ReportGenerator. Target 70%+ on service layer."
      },
      {
        en: "Docker: Dockerfile for .NET app. Multi-stage: build → runtime. Minimize image size."
      },
      {
        en: "Docker Compose: app + postgres + pgAdmin + redis. Environment variables."
      },
      {
        en: "Deploy to Azure App Service: publish, connection strings, app settings."
      },
      {
        en: "Deploy to Render: Docker deployment. PostgreSQL add-on. Environment variables."
      },
      {
        en: "CI/CD basics: GitHub Actions workflow. Build → test → publish on push to main."
      },
      {
        en: "Review Day: Blog API live. All endpoints accessible. Swagger UI public."
      },
      {
        en: "Final project planning: E-Commerce or Task Management API. Define entities, relationships, roles."
      },
      {
        en: "Final project: Entity design + EF migrations. All tables created."
      },
      {
        en: "Final project: Full CRUD for all resources. DTOs, AutoMapper, FluentValidation."
      },
      {
        en: "Final project: Auth — register, login, JWT, refresh, role-based."
      },
      {
        en: "Final project: Caching for product lists. Background service for order notifications."
      },
      {
        en: "Final project: 20 tests (unit + integration)."
      },
      {
        en: "Final project: Docker Compose. Deploy to Render. Swagger docs live."
      },
      {
        en: "Final project: README with tech stack, setup, API endpoints table, Postman link."
      },
      {
        en: "Review Day: Code review session. Clean up naming, remove unused code, add missing tests."
      },
      {
        en: "Review Day: Interview prep — 10 common .NET interview questions. Practice answers."
      },
      {
        en: "Review Day: LinkedIn update. GitHub profile. Write a project article."
      }]
    }]
  }]
},
{
  id: "game-dev",
  color: "#f97316",
  en: {
    title: "Game Development (Unity + C#)",
    days: "365 days"
  },
  phases: [{
    en: {
      name: "Phase 1 — C# & Unity Basics",
      tip: "🎮 Play games while learning. Keeps motivation high. Ship something every 4 weeks, even if tiny."
    },
    weeks: [{
      en: "Week 1–5 — C# for Unity",
      days: [{
        en: "Install Unity Hub + Unity 2022 LTS. VS Code with C# extension. Create first project."
      },
      {
        en: "C# basics: variables (int, float, string, bool), print Debug.Log(), comments."
      },
      {
        en: "Operators, conditionals: if/else, switch. Make a Debug decision tree."
      },
      {
        en: "Loops: for, while, foreach. Loops in Update() — what to avoid."
      },
      {
        en: "Arrays and Lists. Add/remove/access. Loop through a list of items."
      },
      {
        en: "Methods: define, call, parameters, return. Separate logic into methods."
      },
      {
        en: "Review Day: C# console program — number guessing game with loops, conditions, methods."
      },
      {
        en: "Classes: fields, constructors, methods, access modifiers."
      },
      {
        en: "Inheritance in C#. Base and derived class. Virtual and override."
      },
      {
        en: "Interfaces: IInteractable, IDamageable. Implement in multiple classes."
      },
      {
        en: "Properties: {get; set;}. Read-only: {get;}. Auto-properties."
      },
      {
        en: "Enums: GameState (Menu, Playing, Paused, GameOver). Switch on enum."
      },
      {
        en: "Generics: List<T> in context. Generic method example."
      },
      {
        en: "Review Day: C# mini project — RPG stat system with Character, Warrior, Mage classes."
      },
      {
        en: "Unity interface: Scene view, Game view, Hierarchy, Inspector, Project, Console."
      },
      {
        en: "GameObjects: create, rename, parent/child relationship. Transform component."
      },
      {
        en: "Components: what they are. Add Rigidbody, Collider. Inspector fields."
      },
      {
        en: "Scripts as components: MonoBehaviour. [SerializeField]. Drag reference in Inspector."
      },
      {
        en: "Start() vs Awake(): which runs first. Update() vs FixedUpdate() vs LateUpdate()."
      },
      {
        en: "Move a cube: transform.Translate(), transform.position +=. Frame rate independence with Time.deltaTime."
      },
      {
        en: "Review Day: Move a cube with keyboard input. Rotate with mouse. Constrain to bounds."
      },
      {
        en: "Input system (legacy): Input.GetKey(), GetAxis(), GetMouseButton(). WASD movement."
      },
      {
        en: "Collision detection: OnCollisionEnter(), OnTriggerEnter(). Tag and Layer checking."
      },
      {
        en: "Physics: Rigidbody, mass, drag. AddForce(). Freeze rotation."
      },
      {
        en: "Instantiate(): spawn objects at runtime. Destroy(): remove after time."
      },
      {
        en: "Prefabs: create, modify, break prefab connection. Prefab variants."
      },
      {
        en: "Scene management: SceneManager.LoadScene(). DontDestroyOnLoad()."
      },
      {
        en: "Review Day: Basic shooter prototype — move player, shoot bullets (Instantiate), hit targets."
      },
      {
        en: "Camera: follow player script. Offset, smooth follow with Lerp."
      },
      {
        en: "UI Canvas: Canvas modes. Text (TMP), Image, Button. Anchoring and scaling."
      },
      {
        en: "TextMeshPro: install, use TMP_Text, change text from script."
      },
      {
        en: "Button: OnClick event in Inspector vs AddListener() in script."
      },
      {
        en: "Health bar: Slider UI, update fill from script. Show/hide UI elements."
      },
      {
        en: "Review Day: UI for shooter — score counter, health bar, game over screen with restart."
      },
      {
        en: "Review Day: Shooter v1 complete — move, shoot, health, score, game over. Build and play."
      }]
    }]
  },
  {
    en: {
      name: "Phase 2 — 2D Game Development",
      tip: "🕹️ Build one complete 2D game. Polish matters more than adding features."
    },
    weeks: [{
      en: "Week 6–12 — 2D Mechanics & Complete Game",
      days: [{
        en: "2D setup: Physics 2D vs 3D. Gravity scale. Rigidbody2D, Collider2D types."
      },
      {
        en: "Sprites: import settings, pixels per unit. Sprite renderer, order in layer."
      },
      {
        en: "2D movement: AddForce, velocity set, MovePosition. Character feels."
      },
      {
        en: "Platformer jump: GroundCheck with Raycast2D or OverlapCircle. Single jump only."
      },
      {
        en: "Animator controller: create states (Idle, Run, Jump, Fall). Parameters: speed, isGrounded."
      },
      {
        en: "Animator transitions: conditions, exit time, can transition to self."
      },
      {
        en: "Review Day: Platformer character — move left/right, jump, land. Animations for each state."
      },
      {
        en: "Cinemachine: install, CinemachineVirtualCamera. Follow + confine to bounds."
      },
      {
        en: "Tilemap: create, paint tiles. Tile palette. Tilemap Collider 2D."
      },
      {
        en: "Rule Tiles: auto-tile based on neighbors. Animated tiles."
      },
      {
        en: "Background parallax scrolling: multiple layers moving at different speeds."
      },
      {
        en: "Enemy design: simple patrol (flip direction at wall). Chase player when near."
      },
      {
        en: "Enemy AI: State machine — Patrol, Chase, Attack, Dead. Enum-based."
      },
      {
        en: "Review Day: Level 1 — player + 3 enemy types, tilemap, camera, parallax."
      },
      {
        en: "Combat system: hitbox on attack animation (Animation Events). Damage function."
      },
      {
        en: "Health component: IDamageable interface. Apply damage to player and enemies."
      },
      {
        en: "Object pooling: create pool manager. Reuse bullets instead of Instantiate/Destroy."
      },
      {
        en: "Particle systems: death explosion, coin pickup, dash trail."
      },
      {
        en: "Collectibles: coins, power-ups. Inventory: List<Item>."
      },
      {
        en: "ScriptableObjects: ItemData, EnemyStats, LevelConfig. Separate data from logic."
      },
      {
        en: "Review Day: Combat working. Health bars. Collectibles. Particles."
      },
      {
        en: "Audio: AudioSource, AudioClip. Play on jump, on hit, on death."
      },
      {
        en: "AudioManager singleton: PlaySFX(string name), PlayMusic(string name). Avoid duplicate AudioSources."
      },
      {
        en: "Music: loop background music. Fade in/out with coroutine."
      },
      {
        en: "Save system: PlayerPrefs for simple data. JSON + File for complex data."
      },
      {
        en: "Multiple levels: level select screen, unlock on complete."
      },
      {
        en: "Game polish: screenshake, hit stop (slow time briefly), coyote time for jumps."
      },
      {
        en: "Review Day: Level 2 complete with audio, polish, save system."
      },
      {
        en: "UI: main menu, settings (volume, fullscreen), pause menu."
      },
      {
        en: "GameManager: global state machine. Handle transitions between states."
      },
      {
        en: "Leaderboard: PlayerPrefs top 5 scores. Sort and display."
      },
      {
        en: "Accessibility: key remapping concept. Color-blind friendly design."
      },
      {
        en: "Build settings: add scenes, build for PC (Windows/Mac/Linux)."
      },
      {
        en: "WebGL build: optimize texture compression. Test in browser. Upload to itch.io."
      },
      {
        en: "Review Day: Full 2D platformer shipped! 3 levels, enemies, combat, audio, saves. Published on itch.io."
      },
      {
        en: "Review Day: Playtest with someone else. Collect feedback. Fix top 5 issues."
      },
      {
        en: "Review Day: Post-mortem — what went well, what was hard, what you would change."
      }]
    }]
  },
  {
    en: {
      name: "Phase 3 — Intermediate Systems",
      tip: "🔧 These systems appear in almost every commercial game. Master them."
    },
    weeks: [{
      en: "Week 13–18 — Advanced 2D & Systems",
      days: [{
        en: "Event system: C# events for decoupled communication. GameEvents ScriptableObject."
      },
      {
        en: "Service locator vs dependency injection in Unity. RegisterService(), GetService()."
      },
      {
        en: "Command pattern: ICommand, CommandHistory. Undo/redo system."
      },
      {
        en: "Observer pattern in Unity: event-driven UI updates. UnityEvent vs C# event."
      },
      {
        en: "Coroutines deep: yield return null, new WaitForSeconds, WaitUntil, WaitForFixedUpdate."
      },
      {
        en: "Coroutines: StartCoroutine, StopCoroutine, StopAllCoroutines. When they fail."
      },
      {
        en: "Review Day: Build a robust event system for a game — decouple everything."
      },
      {
        en: "Inventory system: ItemSlot, ItemData, drag and drop UI."
      },
      {
        en: "Equipment system: equip/unequip, stat modifiers, visual changes on player."
      },
      {
        en: "Dialogue system: JSON-driven conversations. NPC text box with typewriter effect."
      },
      {
        en: "Quest system: QuestData, QuestTracker, objectives, reward on complete."
      },
      {
        en: "AI state machine with code: abstract State class, StateMachine<T>. No Animator."
      },
      {
        en: "NavMesh 2D (experimental) or A* Pathfinding Project (free). Agent moves to target."
      },
      {
        en: "Review Day: RPG prototype — inventory, equipment, dialogue, basic quests."
      },
      {
        en: "Procedural generation: random room placement, hallway connection. Dungeon generator."
      },
      {
        en: "Wave spawner: SpawnWave(), difficulty scaling, spawn point management."
      },
      {
        en: "Advanced particles: Sub Emitters, Trails. VFX Graph intro."
      },
      {
        en: "Shader Graph basics: create a simple outline shader, dissolve shader."
      },
      {
        en: "Post-processing stack: Bloom, Vignette, Color Grading. Performance cost."
      },
      {
        en: "Performance: Profiler tool. Frame time, GC alloc. Object pooling for everything."
      },
      {
        en: "Review Day: Roguelike prototype — procedural dungeon, wave spawning, VFX."
      },
      {
        en: "Mobile build basics: build for Android, touch input, screen resolution handling."
      },
      {
        en: "Addressables: async load assets. Reduce initial build size."
      },
      {
        en: "Localization: Unity Localization package. English + Bengali support."
      },
      {
        en: "Ads integration concept: Unity Ads SDK. Rewarded ads, banner ads."
      },
      {
        en: "Analytics concept: track player behavior, funnel analysis, session time."
      },
      {
        en: "Review Day: Polish roguelike. Mobile build. Performance targets met."
      },
      {
        en: "Review Day: Publish roguelike on itch.io. Write devlog post."
      },
      {
        en: "Review Day: Review all systems. Document architecture in README."
      }]
    }]
  },
  {
    en: {
      name: "Phase 4 — 3D Game Development",
      tip: "🌟 3D adds complexity but the principles are identical. Start with a small scope — finish it."
    },
    weeks: [{
      en: "Week 19–26 — 3D Mechanics & Final Game",
      days: [{
        en: "3D scene: coordinate system, camera perspective. Move to Editor perspective shortcuts."
      },
      {
        en: "3D character movement: CharacterController.Move(). Gravity manual implementation."
      },
      {
        en: "Third-person camera: Cinemachine FreeLook. Camera-relative movement."
      },
      {
        en: "First-person camera: mouse look, cursor lock, vertical clamp."
      },
      {
        en: "3D physics: Rigidbody, PhysicsMaterial (friction, bounciness). 3D raycasting."
      },
      {
        en: "3D animations: Animator with 3D character. Root motion vs script motion."
      },
      {
        en: "Review Day: 3D character — walks, runs, jumps. Third-person camera."
      },
      {
        en: "Blend Trees: 1D (idle/walk/run), 2D directional (strafe). Smooth transitions."
      },
      {
        en: "Animation Rigging: aim constraints, two-bone IK for arms."
      },
      {
        en: "NavMesh: bake, NavMeshAgent. Enemy follows player around obstacles."
      },
      {
        en: "NavMesh obstacles: moving objects that update NavMesh."
      },
      {
        en: "3D combat: hit detection with Raycast or sphere cast. Melee range check."
      },
      {
        en: "Shooting: Raycast from camera center. Hit detection, bullet hole decals."
      },
      {
        en: "Review Day: 3D combat prototype — player attacks, enemy chases with NavMesh."
      },
      {
        en: "Terrain: sculpt heightmap, paint textures, add trees and grass. Performance settings."
      },
      {
        en: "Lighting: Directional, Point, Spot, Area lights. Intensity, color, shadows."
      },
      {
        en: "Baked lighting: Lightmapper. Realtime vs baked vs mixed. Light probes."
      },
      {
        en: "Reflection probes: cubemap baking. Glossy surfaces."
      },
      {
        en: "Fog: linear, exponential. Sky: HDRI, procedural sky."
      },
      {
        en: "LOD groups: reduce polygon count at distance. Billboard LOD."
      },
      {
        en: "Review Day: Beautiful outdoor level — terrain, lighting, fog, trees. 60fps target."
      },
      {
        en: "Universal Render Pipeline (URP): switch project. Material upgrade."
      },
      {
        en: "Shader Graph in 3D: water surface, dissolve, hologram shaders."
      },
      {
        en: "VFX Graph: GPU particles for fire, smoke, magic effects."
      },
      {
        en: "Post-processing volume: SSAO, Depth of Field, Motion Blur, Bloom."
      },
      {
        en: "Cinemachine advanced: timeline, dolly track, blend between cameras."
      },
      {
        en: "Timeline: cutscene with character animations, camera moves, audio."
      },
      {
        en: "Review Day: Cinematic intro cutscene for your final game."
      },
      {
        en: "Final game planning: genre, scope, core loop, 3 levels, estimated time."
      },
      {
        en: "Final game: Level 1 — geometry, lighting, enemies, collectibles."
      },
      {
        en: "Final game: Level 2 — new enemy type, new mechanic, harder layout."
      },
      {
        en: "Final game: Level 3 — boss fight. Boss state machine."
      },
      {
        en: "Final game: Complete UI — main menu, HUD, pause, game over, victory."
      },
      {
        en: "Final game: Audio — BGM per level, all SFX, audio mixer."
      },
      {
        en: "Final game: Save system, settings, credits."
      },
      {
        en: "Final game: Performance pass — profiler, LODs, baking, occlusion culling."
      },
      {
        en: "Final game: Playtest — 3 people play, collect feedback, fix top 10 bugs."
      },
      {
        en: "Final game: Build PC + WebGL. Trailer video. itch.io page with description."
      },
      {
        en: "Review Day: Final game published! Share with community. Post-mortem writeup."
      },
      {
        en: "Review Day: GitHub portfolio — all projects in repos with README and screenshots."
      },
      {
        en: "Review Day: Plan next game or study advanced topics: multiplayer, procedural, AI behavior trees."
      }]
    }]
  }]
},
{
  id: "ai-engineer",
  color: "#06b6d4",
  en: {
    title: "AI Engineer Roadmap",
    days: "365 days"
  },
  phases: [{
    en: {
      name: "Phase 1 — Math & Python Foundations",
      tip: "📐 Do not rush math. Extra time here pays off massively. You will see these concepts in every model paper."
    },
    weeks: [{
      en: "Week 1–6 — Python, Math & Classical ML",
      days: [{
        en: "Python: variables, lists, dicts, functions, comprehensions, lambda, file I/O, OOP."
      },
      {
        en: "NumPy: array creation, indexing, broadcasting, math ops, reshape, random."
      },
      {
        en: "Pandas: DataFrame, filtering, groupby, merge, cleaning, apply, datetime."
      },
      {
        en: "Matplotlib + Seaborn: line, bar, scatter, heatmap, distribution plots."
      },
      {
        en: "Linear algebra: vectors, dot product, matrix multiplication, transpose, inverse."
      },
      {
        en: "Eigenvalues and eigenvectors: intuition, geometric meaning, PCA connection."
      },
      {
        en: "Review Day: Implement matrix operations from scratch in NumPy. Verify with np.linalg."
      },
      {
        en: "Calculus: function, derivative, chain rule, partial derivative."
      },
      {
        en: "Gradient: direction of steepest increase. Why we go negative for minimization."
      },
      {
        en: "Implement gradient descent for linear regression from scratch. Visualize convergence."
      },
      {
        en: "Probability: sample space, events, conditional, independence, Bayes theorem."
      },
      {
        en: "Distributions: Gaussian, Bernoulli, Binomial, Poisson, Uniform. Sample each."
      },
      {
        en: "Information theory: entropy, cross-entropy, KL divergence. Why cross-entropy = ML loss."
      },
      {
        en: "Review Day: Math notebook — 20 exercises covering linear algebra, calculus, probability."
      },
      {
        en: "Stats: mean, variance, std, correlation, p-value, confidence intervals."
      },
      {
        en: "Sklearn: train/test split, cross-validation, Pipeline, ColumnTransformer."
      },
      {
        en: "Evaluation metrics: accuracy, precision, recall, F1, AUC-ROC, MAE, RMSE, R²."
      },
      {
        en: "Linear regression from scratch vs sklearn. Ridge, Lasso."
      },
      {
        en: "Logistic regression from scratch. Sigmoid, log loss, gradient update."
      },
      {
        en: "Decision Tree, Random Forest, XGBoost. Feature importance. Tune with GridSearchCV."
      },
      {
        en: "Review Day: End-to-end ML pipeline — load, EDA, clean, feature engineer, train 4 models, evaluate."
      },
      {
        en: "Unsupervised: K-Means, DBSCAN, hierarchical. PCA, t-SNE, UMAP."
      },
      {
        en: "Feature engineering: encoding, scaling, imputation, polynomial features."
      },
      {
        en: "Imbalanced data: SMOTE, class_weight, threshold tuning."
      },
      {
        en: "Model interpretation: SHAP, feature importance, partial dependence plots."
      },
      {
        en: "MLflow basics: log params, metrics, artifacts. Compare runs."
      },
      {
        en: "Review Day: Customer churn pipeline — full ML project with MLflow tracking."
      },
      {
        en: "Review Day: Review math gaps. Implement backprop manually on paper."
      },
      {
        en: "Review Day: Classical ML recap quiz. Fix weak areas."
      }]
    }]
  },
  {
    en: {
      name: "Phase 2 — Deep Learning",
      tip: "🧠 Understand neural networks at every level. API fluency is not enough — you need to know what happens inside."
    },
    weeks: [{
      en: "Week 7–14 — Neural Nets, CNNs & RNNs",
      days: [{
        en: "Perceptron: weights, bias, activation. Linear → non-linear decision boundaries."
      },
      {
        en: "Activation functions: sigmoid, tanh, ReLU, Leaky ReLU, GELU, Softmax. When each."
      },
      {
        en: "Forward pass: manual calculation for 2-layer net. Matrix form."
      },
      {
        en: "Loss functions: MSE, MAE, BCE, CCE, Huber. Derive gradient of BCE."
      },
      {
        en: "Backpropagation from scratch: chain rule, compute gradients layer by layer."
      },
      {
        en: "Implement 2-layer net in NumPy: forward, loss, backward, update. Train on XOR."
      },
      {
        en: "Review Day: NumPy neural net on MNIST (784→128→64→10). Reach 95%+."
      },
      {
        en: "Optimizers: SGD, Momentum, Nesterov, Adagrad, RMSProp, Adam. Implement each."
      },
      {
        en: "Learning rate: effect on convergence. LR schedules: step, cosine, warmup + cosine."
      },
      {
        en: "Regularization: L1, L2 weight decay, Dropout (inverted, training vs inference)."
      },
      {
        en: "Batch normalization: normalize pre-activation. Gamma, beta learnable params."
      },
      {
        en: "Weight initialization: Xavier/Glorot for sigmoid/tanh, He for ReLU. Why it matters."
      },
      {
        en: "Vanishing/exploding gradients: causes, detection, solutions (init, BN, gradient clip)."
      },
      {
        en: "Review Day: Ablation study — train MNIST with and without BN, Dropout, different inits."
      },
      {
        en: "Keras/TensorFlow: Sequential, functional API, custom layers. Model.summary()."
      },
      {
        en: "Keras: compile, fit, evaluate, predict. Callbacks: EarlyStopping, ModelCheckpoint, TensorBoard."
      },
      {
        en: "PyTorch intro: Tensor, autograd, nn.Module, DataLoader, training loop from scratch."
      },
      {
        en: "PyTorch: Dataset class, DataLoader batching, shuffling, num_workers."
      },
      {
        en: "TensorBoard: loss curves, weight histograms, image grids."
      },
      {
        en: "Mixed precision training: torch.cuda.amp, FP16 vs FP32, speedup on GPU."
      },
      {
        en: "Review Day: MNIST with PyTorch from scratch. Match Keras version accuracy."
      },
      {
        en: "CNNs: convolution operation, receptive field, stride, padding, feature maps."
      },
      {
        en: "Pooling: MaxPool, AvgPool, GlobalAveragePooling. Spatial reduction."
      },
      {
        en: "Classic architectures: LeNet → AlexNet → VGG → concepts. What changed each time."
      },
      {
        en: "ResNet: residual connection, skip connection, identity mapping. Why 152 layers train."
      },
      {
        en: "EfficientNet: compound scaling. MobileNet: depthwise separable convolution."
      },
      {
        en: "Data augmentation: torchvision.transforms, Albumentations. Cutmix, Mixup."
      },
      {
        en: "Review Day: CNN on CIFAR-10 with PyTorch. ResNet-like architecture. 85%+ accuracy."
      },
      {
        en: "Transfer learning: load pre-trained weights, freeze backbone, train head."
      },
      {
        en: "Fine-tuning: unfreeze last N layers, lower LR. When to fine-tune vs feature extract."
      },
      {
        en: "Object detection: YOLO architecture intuition. Anchor boxes, NMS, mAP metric."
      },
      {
        en: "Semantic segmentation: FCN, U-Net architecture. Pixel-wise classification."
      },
      {
        en: "Self-supervised learning: SimCLR, MAE concept. Learn without labels."
      },
      {
        en: "Review Day: Fine-tune EfficientNetB0 on a 5-class custom image dataset. 90%+."
      },
      {
        en: "RNNs: sequence data, hidden state, BPTT (backprop through time). Vanishing gradient."
      },
      {
        en: "LSTM: forget gate, input gate, output gate, cell state. Code in PyTorch."
      },
      {
        en: "GRU: reset gate, update gate. Simpler than LSTM, often comparable."
      },
      {
        en: "Seq2Seq: encoder LSTM, decoder LSTM. Machine translation toy example."
      },
      {
        en: "Time series with LSTM: sliding window, stateful, multi-step forecasting."
      },
      {
        en: "Review Day: Sentiment analysis with LSTM + GloVe embeddings. Beat Logistic+TF-IDF."
      },
      {
        en: "Review Day: Deep learning recap. Which architecture for which problem?"
      }]
    }]
  },
  {
    en: {
      name: "Phase 3 — NLP & Transformers",
      tip: "🔥 This is where modern AI engineering starts. Understand transformers deeply — every job uses them."
    },
    weeks: [{
      en: "Week 15–22 — NLP to Transformers & LLMs",
      days: [{
        en: "NLP preprocessing: tokenization, cleaning, stopwords, stemming, lemmatization."
      },
      {
        en: "Bag of words: CountVectorizer. TF-IDF: importance weighting. Sparse matrices."
      },
      {
        en: "Word2Vec: Skip-gram and CBOW. Training objective. Word arithmetic."
      },
      {
        en: "GloVe: global co-occurrence. FastText: subword, handles OOV."
      },
      {
        en: "Text classification pipeline: TF-IDF + LR/NB. Evaluation: precision, recall, F1."
      },
      {
        en: "spaCy: NLP pipeline, NER, POS tagging, dependency parsing."
      },
      {
        en: "Review Day: News category classifier — TF-IDF + Logistic vs LSTM + GloVe."
      },
      {
        en: "Attention mechanism: why it was invented. Alignment problem in Seq2Seq."
      },
      {
        en: "Scaled dot-product attention: Q, K, V matrices. Score, softmax, weight, sum."
      },
      {
        en: "Multi-head attention: h heads in parallel. Each attends to different subspace."
      },
      {
        en: "Positional encoding: sinusoidal. Absolute vs relative position."
      },
      {
        en: "Transformer encoder: self-attention + FFN + Add&Norm × N."
      },
      {
        en: "Transformer decoder: masked self-attention + cross-attention + FFN."
      },
      {
        en: "Review Day: Implement transformer encoder from scratch in PyTorch. Train on toy task."
      },
      {
        en: "BERT: bidirectional, masked language modeling, next sentence prediction."
      },
      {
        en: "BERT tokenizer: WordPiece, [CLS], [SEP], [MASK] tokens. Encoding input."
      },
      {
        en: "Hugging Face Transformers: AutoTokenizer, AutoModel, AutoModelForSequenceClassification."
      },
      {
        en: "Fine-tune BERT: Trainer API, TrainingArguments, compute_metrics, push to hub."
      },
      {
        en: "Evaluate fine-tuned BERT: precision, recall, F1 per class. Error analysis."
      },
      {
        en: "BERT variants: RoBERTa, DistilBERT (smaller/faster), ALBERT, DeBERTa."
      },
      {
        en: "Review Day: Fine-tune DistilBERT on sentiment dataset. Compare to vanilla Logistic."
      },
      {
        en: "GPT architecture: causal self-attention (no future tokens). Auto-regressive generation."
      },
      {
        en: "Language model pretraining: next token prediction. Scaling laws intuition."
      },
      {
        en: "GPT-2 with Hugging Face: generate text. Temperature, top-k, top-p, repetition penalty."
      },
      {
        en: "LLM families: GPT-4, Claude, Llama 3, Mistral, Gemini. Architecture differences."
      },
      {
        en: "Tokenization for LLMs: BPE. Vocabulary size. Token != word."
      },
      {
        en: "Context window: what it is, why it matters. Long context models: Longformer, BigBird."
      },
      {
        en: "Review Day: Use GPT-2 API to build a simple story generator. Control output quality."
      },
      {
        en: "Prompt engineering: zero-shot, few-shot, chain of thought, role prompting."
      },
      {
        en: "System prompts: structure, persona, constraints, output format."
      },
      {
        en: "OpenAI API: chat completions, function calling, streaming. Cost calculation."
      },
      {
        en: "Anthropic API: Messages API, Claude models, vision input, extended thinking."
      },
      {
        en: "Structured outputs: force JSON, parse reliably. Instructor library."
      },
      {
        en: "Review Day: Build a structured data extractor using Claude API — extract entities from text."
      },
      {
        en: "Instruction tuning: FLAN, instruction datasets. Why base model ≠ assistant."
      },
      {
        en: "RLHF: reward model, PPO. InstructGPT paper. Conceptual understanding."
      },
      {
        en: "DPO: direct preference optimization. Simpler alternative to RLHF."
      },
      {
        en: "LoRA: low-rank adaptation. Why full fine-tuning is impractical. Rank, alpha, target modules."
      },
      {
        en: "QLoRA: quantized weights + LoRA. Fine-tune 7B model on 1 GPU."
      },
      {
        en: "PEFT library: LoraConfig, get_peft_model, save/load adapters."
      },
      {
        en: "Review Day: Fine-tune Llama-3-8B with QLoRA on a custom instruction dataset."
      },
      {
        en: "Evaluate LLMs: BLEU, ROUGE, BERTScore, HellaSwag, MMLU. LLM as judge."
      },
      {
        en: "Review Day: Evaluate fine-tuned model vs base model. Write model card."
      },
      {
        en: "Review Day: NLP/Transformer recap. Explain attention to someone else."
      }]
    }]
  },
  {
    en: {
      name: "Phase 4 — RAG & Agents & MLOps",
      tip: "🚀 This is what companies hire AI engineers for. Build things that work reliably in production."
    },
    weeks: [{
      en: "Week 23–32 — RAG, Agents & Production Systems",
      days: [{
        en: "Embeddings: what they are. text-embedding-ada-002, all-MiniLM, BAAI/bge models."
      },
      {
        en: "Cosine similarity, dot product similarity. Why cosine for text."
      },
      {
        en: "Vector databases: ChromaDB (local), Pinecone (cloud), Qdrant, Weaviate, pgvector."
      },
      {
        en: "ChromaDB: create collection, add documents, query. Persist to disk."
      },
      {
        en: "Pinecone: index, upsert, query, filter by metadata. Namespaces."
      },
      {
        en: "Chunking strategies: fixed size, sentence, recursive, semantic. Chunk overlap."
      },
      {
        en: "Review Day: Build basic RAG — load PDF, chunk, embed, store in ChromaDB, retrieve + generate."
      },
      {
        en: "RAG deep: query expansion, hypothetical document embeddings (HyDE), multi-query retrieval."
      },
      {
        en: "Reranking: retrieve 20, rerank to top 5. Cross-encoders. Cohere Rerank API."
      },
      {
        en: "Hybrid search: dense (semantic) + sparse (BM25) combined. Reciprocal rank fusion."
      },
      {
        en: "Parent-child chunking: retrieve child, return parent for more context."
      },
      {
        en: "Metadata filtering: filter by date, author, document type before vector search."
      },
      {
        en: "RAG evaluation: Ragas — faithfulness, answer relevance, context recall, precision."
      },
      {
        en: "Review Day: Build advanced RAG chatbot on a company documentation PDF. Evaluate with Ragas."
      },
      {
        en: "LangChain: chains, LCEL (LangChain Expression Language). RunnableSequence."
      },
      {
        en: "LangChain memory: ConversationBufferMemory, ConversationSummaryMemory, window memory."
      },
      {
        en: "LangChain tools: create custom tool, @tool decorator, BaseTool."
      },
      {
        en: "LangChain agents: ReAct agent. Tool selection and use. Max iterations."
      },
      {
        en: "LangChain document loaders: PDF, web, CSV, HTML, YouTube transcript."
      },
      {
        en: "LangSmith: trace and debug LangChain pipelines. See every LLM call."
      },
      {
        en: "Review Day: Multi-tool agent — searches web, calculates, reads PDF, answers questions."
      },
      {
        en: "LlamaIndex: Document, Node, Index, QueryEngine. Compare to LangChain."
      },
      {
        en: "Agent architectures: ReAct (reason+act), Plan-and-Solve, LATS, Reflexion."
      },
      {
        en: "Multi-agent: supervisor, subagents, task routing. LangGraph intro."
      },
      {
        en: "LangGraph: StateGraph, nodes, edges, conditional routing, cycles."
      },
      {
        en: "Function calling / tool use: JSON schema, parse response, run function, send result."
      },
      {
        en: "Structured output with tool calling: guaranteed JSON schema from LLM."
      },
      {
        en: "Review Day: LangGraph agent that plans, searches, codes, and verifies its answer."
      },
      {
        en: "MLOps: what it is, why models fail in production. ML system design."
      },
      {
        en: "MLflow: full pipeline — log, register, load, serve. MLflow tracking server."
      },
      {
        en: "DVC: data versioning, pipeline stages, dag visualization. Reproduce experiments."
      },
      {
        en: "CI/CD for ML: GitHub Actions — test, train, evaluate, deploy on merge."
      },
      {
        en: "FastAPI for AI: streaming response, background tasks, async, rate limiting."
      },
      {
        en: "Docker for AI: multi-stage build, model weights as volume, GPU support."
      },
      {
        en: "Review Day: Full MLOps pipeline — code push → GitHub Actions → test → deploy to Render."
      },
      {
        en: "Monitoring: log predictions to PostgreSQL. Latency percentiles (p50, p95, p99)."
      },
      {
        en: "Data drift detection: Evidently AI reports. Alert when distribution shifts."
      },
      {
        en: "Model drift: compare live metrics to baseline. Trigger retraining."
      },
      {
        en: "Security: prompt injection attacks, jailbreaks, guardrails. NeMo Guardrails."
      },
      {
        en: "Cost optimization: caching repeated prompts. Semantic caching with vector DB."
      },
      {
        en: "GPU basics: CUDA, VRAM, batch size effect. When to rent GPU (Lambda, Vast.ai)."
      },
      {
        en: "Review Day: Production-ready AI API — auth, rate limiting, monitoring, cost tracking."
      },
      {
        en: "Capstone planning: RAG chatbot or autonomous agent. Define scope, tools, eval metric."
      },
      {
        en: "Capstone: data pipeline — collect, chunk, embed, store."
      },
      {
        en: "Capstone: RAG or agent core logic. System prompt engineering."
      },
      {
        en: "Capstone: FastAPI with streaming. Frontend with Gradio or Streamlit."
      },
      {
        en: "Capstone: evaluation — Ragas or custom eval harness. Iterate to improve."
      },
      {
        en: "Capstone: Docker. Deploy to Render. LangSmith tracing live."
      },
      {
        en: "Capstone: GitHub README — system diagram, tech stack, eval results, live demo link."
      },
      {
        en: "Review Day: Walk through capstone top to bottom. Simulate an AI engineer interview."
      },
      {
        en: "Review Day: Write a technical blog post about your capstone. Publish on Medium or Dev.to."
      },
      {
        en: "Review Day: Review all phases. Identify gaps. Spend 3 days on weakest area."
      }]
    }]
  }]
},
{
  id: 'webdev',
  color: '#38bdf8',
  en: { title: 'Web Development', days: '180 days' },
  phases: [
    {
      en: { name: 'HTML & CSS Fundamentals', tip: '<strong>Goal:</strong> Build static pages confidently. Every pixel you understand now saves hours later.' },
      weeks: [
        { en: 'Week 1 — HTML Core',
          days: [
            { en: 'What is HTML? How browsers render it. DOCTYPE, html, head, body. Write a bio page.' },
            { en: 'Headings (h1–h6), paragraphs, strong, em, br, hr. Write a styled article structure.' },
            { en: 'Links: internal, external, mailto, tel. Anchor targets. Images: src, alt, width, height.' },
            { en: 'Lists: ol, ul, li, nested lists. dl, dt, dd for definition lists.' },
            { en: 'Tables: table, thead, tbody, tfoot, tr, th, td, colspan, rowspan. Product comparison table.' },
            { en: 'Forms: input types (text, email, password, number, checkbox, radio, date, file), label, textarea, select, option, button.' },
            { en: 'Semantic HTML: header, nav, main, section, article, aside, footer. Rewrite bio page with semantics.' },
          ]
        },
        { en: 'Week 2 — CSS Core',
          days: [
            { en: 'What is CSS? How to apply: inline, internal, external. Selectors: element, class, id, universal, descendant.' },
            { en: 'Colors: named, hex, rgb, rgba, hsl. Backgrounds: color, image, repeat, position, size.' },
            { en: 'Borders: width, style, color, shorthand. Border-radius: circles and rounded corners.' },
            { en: 'Box model: content, padding, border, margin. box-sizing: border-box. Collapse margins.' },
            { en: 'Text: font-family, font-size, font-weight, line-height, letter-spacing, text-align, text-decoration, text-transform.' },
            { en: 'Display: block, inline, inline-block, none. Visibility vs display none.' },
            { en: 'CSS specificity, cascade, inheritance. !important. CSS variables: --primary-color.' },
          ]
        },
        { en: 'Week 3 — Layout with Flexbox & Grid',
          days: [
            { en: 'Flexbox: why it exists. display: flex. flex-direction (row, column). Main axis vs cross axis.' },
            { en: 'Flexbox container: justify-content, align-items, align-content, flex-wrap, gap.' },
            { en: 'Flexbox items: flex-grow, flex-shrink, flex-basis, order, align-self.' },
            { en: 'CSS Grid: display: grid. grid-template-columns, grid-template-rows, gap.' },
            { en: 'Grid: grid-column, grid-row, span. grid-template-areas. Named areas.' },
            { en: 'Responsive design: media queries, breakpoints (mobile 480, tablet 768, desktop 1024). Viewport meta tag.' },
            { en: 'Mini project: Responsive portfolio landing page with Flexbox nav, Grid portfolio section.' },
          ]
        },
        { en: 'Week 4 — CSS Advanced',
          days: [
            { en: 'Position: static, relative, absolute, fixed, sticky. z-index. Practical examples of each.' },
            { en: 'Pseudo-classes: :hover, :focus, :active, :visited, :nth-child(), :first-child, :last-child.' },
            { en: 'Pseudo-elements: ::before, ::after, ::placeholder, ::selection. Decorative content with CSS.' },
            { en: 'CSS transitions: property, duration, timing-function (ease, linear, cubic-bezier), delay.' },
            { en: 'CSS animations: @keyframes, animation-name, duration, iteration-count, direction, fill-mode.' },
            { en: 'Transforms: translate(), rotate(), scale(), skew(). transform-origin.' },
            { en: 'Mini project: Animated card component — hover lift, button ripple, loading spinner.' },
          ]
        },
        { en: 'Week 5 — CSS Tools & Polish',
          days: [
            { en: 'Responsive images: max-width: 100%, srcset, picture element.' },
            { en: 'CSS custom properties deep: inherit, fallback, update from JS.' },
            { en: 'calc(), clamp(), min(), max(). Fluid typography with clamp().' },
            { en: 'Google Fonts: link tag vs @import. font-display: swap.' },
            { en: 'Icon libraries: Font Awesome. SVG icons inline.' },
            { en: 'CSS resets and normalizers. Why box-sizing: border-box everywhere.' },
            { en: 'Review Day: Build a complete responsive business website — nav, hero, features, team, contact form, footer.' },
          ]
        },
      ]
    },
    {
      en: { name: 'JavaScript Essentials', tip: '<strong>Goal:</strong> Make pages interactive. JS is the hardest part — be patient.' },
      weeks: [
        { en: 'Week 6 — JS Basics',
          days: [
            { en: 'How JS runs in browser. Script tag: defer, async. Console.log, alert, prompt, confirm.' },
            { en: 'Variables: var (avoid), let, const. Hoisting. Temporal dead zone.' },
            { en: 'Data types: string, number, boolean, null, undefined, object, symbol. typeof operator.' },
            { en: 'Operators: arithmetic, string concatenation, comparison (== vs ===), logical (&&, ||, !), ternary.' },
            { en: 'Control flow: if/else if/else, switch. Short-circuit evaluation.' },
            { en: 'Loops: for, while, do-while, for...of (arrays), for...in (objects).' },
            { en: 'Functions: declaration, expression, arrow. Parameters, default values, rest params. return.' },
          ]
        },
        { en: 'Week 7 — Arrays, Objects & DOM',
          days: [
            { en: 'Arrays: create, index, push, pop, shift, unshift, splice, slice, length, spread.' },
            { en: 'Objects: literal syntax, property access (dot, bracket), add/delete properties, Object.keys/values/entries.' },
            { en: 'Destructuring: array destructuring, object destructuring, rename, defaults.' },
            { en: 'DOM: document.querySelector(), getElementById(), querySelectorAll(). DOM tree.' },
            { en: 'Read and write: innerHTML, textContent, value. Change attributes: setAttribute, getAttribute.' },
            { en: 'Modify styles: element.style, classList.add(), remove(), toggle(), contains().' },
            { en: 'Mini project: Dark mode toggle. Change CSS class on button click.' },
          ]
        },
        { en: 'Week 8 — Events & DOM Manipulation',
          days: [
            { en: 'Events: addEventListener(event, callback). Common events: click, input, change, submit, keydown, keyup, mouseover.' },
            { en: 'Event object: event.target, event.currentTarget, event.preventDefault(), event.stopPropagation().' },
            { en: 'Event bubbling and capturing. Event delegation: one listener on parent.' },
            { en: 'Create elements: createElement, textContent, appendChild, insertBefore, before, after, prepend.' },
            { en: 'Remove elements: remove(), removeChild(). Clone: cloneNode(true).' },
            { en: 'Forms: prevent default submit, get input values, validate client-side.' },
            { en: 'Mini project: To-Do List — add, complete, delete tasks. Persist to array.' },
          ]
        },
        { en: 'Week 9 — Advanced JS',
          days: [
            { en: 'Array methods: map(), filter(), reduce(), find(), findIndex(), some(), every(), forEach().' },
            { en: 'Template literals: multi-line, expressions, tagged templates.' },
            { en: 'Spread (...) and rest (...). Optional chaining (?.). Nullish coalescing (??).' },
            { en: 'Closures: function remembers outer scope. Counter example. Module pattern.' },
            { en: 'This keyword: global, function, arrow, method, call/apply/bind.' },
            { en: 'Prototypes and classes: ES6 class syntax, constructor, methods, extends, super.' },
            { en: 'Mini project: Quiz App — render questions, check answers, track score, show results.' },
          ]
        },
        { en: 'Week 10 — Async JS & Fetch',
          days: [
            { en: 'Synchronous vs asynchronous. Call stack, event loop, callback queue, microtask queue.' },
            { en: 'Callbacks: what they are, callback hell example.' },
            { en: 'Promises: new Promise(resolve, reject), .then(), .catch(), .finally(). Promise.all(), Promise.race().' },
            { en: 'Async/await: async function, await, try/catch/finally. Rewrite Promise code.' },
            { en: 'Fetch API: GET request, response.json(), response.text(). Handle errors (network vs HTTP).' },
            { en: 'Fetch POST: method, headers (Content-Type), body (JSON.stringify). Receive response.' },
            { en: 'Mini project: Weather App — fetch from OpenWeather API, display city, temp, icon, description.' },
          ]
        },
        { en: 'Week 11 — Browser APIs & Project',
          days: [
            { en: 'Local Storage: setItem, getItem, removeItem, clear. JSON.stringify and parse.' },
            { en: 'Session Storage vs Local Storage vs Cookies. When to use each.' },
            { en: 'URL API: URLSearchParams. History API: pushState, replaceState, popstate event.' },
            { en: 'Intersection Observer: lazy load images, infinite scroll, animations on scroll.' },
            { en: 'Web Storage Todo App: persist todos across page refresh.' },
            { en: 'Drag and drop API: dragstart, dragover, drop. Kanban board.' },
            { en: 'Mini project: Kanban board — drag cards between columns. Save state in LocalStorage.' },
          ]
        },
      ]
    },
    {
      en: { name: 'Node.js & Backend', tip: '<strong>Goal:</strong> Build REST APIs. This unlocks full-stack development.' },
      weeks: [
        { en: 'Week 12 — Node.js Basics',
          days: [
            { en: 'What is Node.js? V8 engine, non-blocking I/O, event loop. Use case: server, CLI tools.' },
            { en: 'Run JS with node. process.argv, process.env, process.exit(). REPL.' },
            { en: 'Built-in modules: fs (readFile, writeFile, readdir, mkdir), path (join, resolve, extname).' },
            { en: 'Built-in modules: os (platform, cpus, totalmem), http (basic server without framework).' },
            { en: 'npm: init, install (--save-dev), uninstall, update. package.json: scripts, dependencies.' },
            { en: 'Modules: CommonJS (require, module.exports) vs ESM (import, export, type:module).' },
            { en: 'Events: EventEmitter, on, emit, once, removeListener. Custom event system.' },
          ]
        },
        { en: 'Week 13 — Express.js',
          days: [
            { en: 'Install Express. Create server, listen on port, send response. nodemon for dev.' },
            { en: 'Routes: app.get, app.post, app.put, app.delete, app.patch. Route organization.' },
            { en: 'Request object: req.params, req.query, req.body, req.headers, req.method.' },
            { en: 'Response object: res.send, res.json, res.status, res.redirect, res.sendFile.' },
            { en: 'Middleware: what it is, next(). express.json(), express.urlencoded(), express.static().' },
            { en: 'Custom middleware: logger, auth check, request timer. Order matters.' },
            { en: 'Error-handling middleware: 4 params (err, req, res, next). 404 handler.' },
          ]
        },
        { en: 'Week 14 — Express Advanced & Database',
          days: [
            { en: 'Router: express.Router(). Modular route files. controllers pattern.' },
            { en: 'MongoDB: documents, collections, BSON. Install. MongoDB Atlas free tier setup.' },
            { en: 'Mongoose: connect, Schema (types, required, default, validate), Model.' },
            { en: 'Mongoose CRUD: create(), find(), findById(), findOne(), updateOne(), deleteOne(), findByIdAndUpdate().' },
            { en: 'Mongoose queries: filtering ($gt, $lt, $in, $or, $and), sorting, limiting, selecting fields.' },
            { en: 'Mongoose: populate() to join collections. ref in schema. Virtual fields.' },
            { en: 'Mini project: Blog REST API — posts and comments. Full CRUD for both.' },
          ]
        },
        { en: 'Week 15 — Auth & Security',
          days: [
            { en: 'Environment variables: dotenv, .env file, .gitignore. Never commit secrets.' },
            { en: 'bcrypt: salt rounds, hash password, compare on login. Why you never store plain text.' },
            { en: 'JWT: sign (payload, secret, expiresIn), verify, decode. jsonwebtoken library.' },
            { en: 'Auth flow: register (hash, save) → login (compare, sign token) → protected route (verify token middleware).' },
            { en: 'CORS: why it blocks, cors() middleware, allowedOrigins, credentials.' },
            { en: 'Helmet.js: security headers. express-rate-limit: prevent brute force.' },
            { en: 'Input validation: express-validator or Joi. Never trust user input.' },
          ]
        },
        { en: 'Week 16 — Deployment & Full Project',
          days: [
            { en: 'Error handling: async wrapper function, centralized error class.' },
            { en: 'Logging: Morgan for HTTP logs. Winston or Pino for app logs.' },
            { en: 'Testing: Jest basics. Supertest for HTTP endpoint testing.' },
            { en: 'Deploy to Render: connect GitHub, set env vars, free PostgreSQL or MongoDB Atlas.' },
            { en: 'Docker basics: Dockerfile for Node app. docker-compose with Node + MongoDB.' },
            { en: 'Final project planning: E-Commerce or Social API. Entities, relationships, auth.' },
            { en: 'Final project: Build, test, deploy, write README with API docs. Share URL.' },
          ]
        },
      ]
    },
  ]
},
{
  
  id: 'python',
  color: '#fbbf24',
  en: { title: 'Python & Django', days: '180 days' },
  bn: { title: 'পাইথন ও জ্যাঙ্গো', days: '১৮০ দিন' },
  phases: [
    {
      en: { name: 'Python Fundamentals', tip: '<strong>Goal:</strong> Write Python confidently before touching Django.' },
      bn: { name: 'Python বেসিক', tip: '<strong>লক্ষ্য:</strong> Django শেখার আগে Python শক্ত করো।' },
      weeks: [
        { en: 'Week 1 — Getting Started', bn: 'সপ্তাহ ১ — শুরু',
          days: [
            { en: 'Install Python 3.11+, pip, VS Code + Python extension. Run first script. REPL, print(), comments, help().', bn: 'Python install, VS Code, REPL, print(), comments' },
            { en: 'Variables, data types: int, float, str, bool, None. type(), isinstance(), type conversion int(), str(), float().', bn: 'Variables, int, float, str, bool, type conversion' },
            { en: 'Strings: indexing, slicing, f-strings, upper(), lower(), strip(), split(), join(), replace(), find(), count().', bn: 'String: slicing, f-string, methods' },
            { en: 'Operators: arithmetic (+,-,*,/,//,%,**), comparison (==,!=,<,>), logical (and,or,not), identity (is), membership (in).', bn: 'Operators: arithmetic, comparison, logical' },
            { en: 'Conditionals: if, elif, else, nested if. Ternary: x if condition else y. Practice 10 conditional problems.', bn: 'if, elif, else, nested, ternary' },
            { en: 'Loops: for with range(), while, break, continue, pass, else on loop. Nested loops. Print patterns.', bn: 'for, while, break, continue, nested loops' },
            { en: 'Functions: def, return, default args, *args, **kwargs. Local vs global scope. Write 5 utility functions.', bn: 'def, return, *args, **kwargs, scope' },
          ]
        },
        { en: 'Week 2 — Data Structures', bn: 'সপ্তাহ ২ — Data Structures',
          days: [
            { en: 'Lists: create, index, slice, append, insert, remove, pop, sort, reverse, copy, extend. Practice list manipulation.', bn: 'List: append, remove, sort, slice, extend' },
            { en: 'Tuples: immutable, create, pack, unpack, when to use over list. NamedTuple basics.', bn: 'Tuple: immutable, pack, unpack' },
            { en: 'Dictionaries: create, access, update, delete, get(), keys(), values(), items(), setdefault(). Build a phone book.', bn: 'Dict: access, update, keys, values, items' },
            { en: 'Sets: add, remove, union(|), intersection(&), difference(-). Find duplicates in a list using set.', bn: 'Set: add, union, intersection, difference' },
            { en: 'Comprehensions: list, dict, set comprehensions. Nested comprehensions. When NOT to use them.', bn: 'Comprehensions: list, dict, set' },
            { en: 'Nested structures: list of dicts, dict of lists. Represent a school with students and grades.', bn: 'Nested: list of dicts, dict of lists' },
            { en: 'Mini project: Student grade manager — store students in dict of dicts, calculate GPA, sort, display report.', bn: 'Mini project: Grade manager with dict' },
          ]
        },
        { en: 'Week 3 — OOP in Python', bn: 'সপ্তাহ ৩ — OOP',
          days: [
            { en: 'Class basics: define class, __init__, self. Instance variables vs class variables. Create 10 objects.', bn: 'Class, __init__, self, instance variables' },
            { en: 'Methods: instance method (self), class method (@classmethod, cls), static method (@staticmethod). When to use each.', bn: 'Instance, classmethod, staticmethod' },
            { en: 'Inheritance: parent class, child class, super().__init__(). Override methods. isinstance(), issubclass().', bn: 'Inheritance, super(), override' },
            { en: 'Encapsulation: _single (convention), __double (name mangling). @property getter/setter. Why encapsulation matters.', bn: 'Encapsulation: _private, @property, @setter' },
            { en: 'Polymorphism: same method name, different behavior in different classes. Duck typing in Python.', bn: 'Polymorphism, duck typing' },
            { en: 'Dunder methods: __str__, __repr__, __len__, __eq__, __lt__, __add__. Make your class print nicely.', bn: 'Dunder: __str__, __len__, __eq__, __add__' },
            { en: 'Mini project: Library system — Book class, Member class, Library class. Borrow/return books. Full OOP design.', bn: 'Mini project: Library OOP system' },
          ]
        },
        { en: 'Week 4 — Files, Errors & Modules', bn: 'সপ্তাহ ৪ — Files & Errors',
          days: [
            { en: 'File I/O: open() modes (r, w, a, rb). read(), readline(), readlines(). with statement. Always use with.', bn: 'File: open, read, write, with statement' },
            { en: 'CSV: csv.reader, csv.writer, csv.DictReader, csv.DictWriter. Read a student CSV, process, write output.', bn: 'CSV: reader, writer, DictReader' },
            { en: 'JSON: json.loads(), json.dumps(), json.load(), json.dump(). Build a simple JSON database for contacts.', bn: 'JSON: loads, dumps, load, dump' },
            { en: 'Exception handling: try, except specific types (ValueError, KeyError), else, finally, raise. Never use bare except.', bn: 'try, except, finally, raise' },
            { en: 'Custom exceptions: class InsufficientFundsError(Exception). Add message. Raise in Bank class.', bn: 'Custom exceptions: class MyError(Exception)' },
            { en: 'Modules: import, from...import, as alias. __name__ == "__main__". Write and import your own utility module.', bn: 'Modules: import, create module, __main__' },
            { en: 'Virtual environments: python -m venv venv, activate, pip install, pip freeze > requirements.txt. Essential workflow.', bn: 'venv, pip freeze, requirements.txt' },
          ]
        },
        { en: 'Week 5 — Intermediate Python', bn: 'সপ্তাহ ৫ — Intermediate Python',
          days: [
            { en: 'Decorators: functions as objects, write a timer decorator, @wraps. Understand Django uses decorators heavily.', bn: 'Decorators: write timer, @wraps' },
            { en: 'Generators: yield keyword, generator functions, memory efficiency. next(). Generate infinite sequences.', bn: 'Generators: yield, next(), memory' },
            { en: 'Context managers: __enter__, __exit__. contextlib.contextmanager. Write a file manager context.', bn: 'Context managers: __enter__, __exit__' },
            { en: 'Type hints: int, str, Optional, List, Dict, Union. Annotate all functions you wrote this week.', bn: 'Type hints: Optional, List, Dict, Union' },
            { en: 'Itertools: chain, product, combinations, groupby. Solve 5 problems using itertools.', bn: 'Itertools: chain, product, combinations' },
            { en: 'Functools: partial, reduce, lru_cache (memoization). Speed up fibonacci with lru_cache.', bn: 'Functools: partial, reduce, lru_cache' },
            { en: 'Review week: Redo all mini projects with type hints, docstrings, proper exceptions. Clean code habits.', bn: 'Review: type hints, docstrings, clean code' },
          ]
        },
        { en: 'Week 6 — Python + Web Requests', bn: 'সপ্তাহ ৬ — Web Requests',
          days: [
            { en: 'requests library: GET, POST, headers, params, json(), status_code, raise_for_status(). Call a public API.', bn: 'requests: GET, POST, headers, json()' },
            { en: 'Working with APIs: REST concepts, JSON response parsing, authentication headers, rate limiting.', bn: 'REST API: parse JSON, auth headers' },
            { en: 'BeautifulSoup: parse HTML, find(), find_all(), select() CSS selector, .text, .attrs. Scrape a simple site.', bn: 'BeautifulSoup: find, find_all, select' },
            { en: 'Environment variables: os.environ, python-dotenv, .env file. Never hardcode API keys.', bn: 'os.environ, dotenv, .env file' },
            { en: 'Asyncio basics: async def, await, event loop, asyncio.run(). Understand async vs sync.', bn: 'Asyncio: async, await, event loop' },
            { en: 'aiohttp: async HTTP requests. Fetch 20 URLs concurrently. Compare time with sequential requests.', bn: 'aiohttp: async requests, concurrent fetch' },
            { en: 'Mini project: Weather CLI app — fetch from OpenWeather API, display nicely, save history to JSON.', bn: 'Mini project: Weather CLI + JSON storage' },
          ]
        },
      ]
    },
    {
      en: { name: 'Django Basics', tip: '<strong>Goal:</strong> Understand how Django works end to end. MTV pattern, ORM, admin.' },
      bn: { name: 'Django বেসিক', tip: '<strong>লক্ষ্য:</strong> Django এর MTV pattern, ORM, admin বোঝা।' },
      weeks: [
        { en: 'Week 7 — Django Setup & First App', bn: 'সপ্তাহ ৭ — Django Setup',
          days: [
            { en: 'Install Django: pip install django. django-admin startproject myblog. Understand project structure: settings, urls, wsgi, manage.py.', bn: 'Django install, startproject, structure' },
            { en: 'Run dev server: python manage.py runserver. Create first app: python manage.py startapp posts. Register in INSTALLED_APPS.', bn: 'runserver, startapp, INSTALLED_APPS' },
            { en: 'MTV pattern: Model (database), Template (HTML), View (logic). How a request flows in Django.', bn: 'MTV: Model, Template, View — request flow' },
            { en: 'First view: def index(request): return HttpResponse(). Map to URL. urls.py in project + app. include().', bn: 'First view, HttpResponse, urls.py, include()' },
            { en: 'Templates: create templates/ folder, render(request, template, context). Template variables {{ }}, tags {% %}.', bn: 'Templates: render(), {{ }}, {% %}' },
            { en: 'Static files: STATIC_URL, {% load static %}, link CSS/JS. Create a simple styled homepage.', bn: 'Static files: STATIC_URL, {% load static %}' },
            { en: 'Settings deep dive: DEBUG, DATABASES, ALLOWED_HOSTS, TEMPLATES, TIME_ZONE. What each does.', bn: 'settings.py: DEBUG, DATABASES, TEMPLATES' },
          ]
        },
        { en: 'Week 8 — Models & Database', bn: 'সপ্তাহ ৮ — Models & ORM',
          days: [
            { en: 'Models: class Post(models.Model). Field types: CharField, TextField, IntegerField, BooleanField, DateTimeField.', bn: 'Models: CharField, TextField, DateTimeField' },
            { en: 'Migrations: makemigrations, migrate. What migration files are. Never delete migrations. Check with showmigrations.', bn: 'makemigrations, migrate, showmigrations' },
            { en: 'ORM basics: Post.objects.create(), .all(), .filter(), .get(), .exclude(), .first(), .last(), .count().', bn: 'ORM: create, all, filter, get, exclude' },
            { en: 'Field options: null, blank, default, unique, choices, verbose_name. __str__ method on models.', bn: 'Field options: null, blank, default, choices' },
            { en: 'QuerySet filtering: filter(title__contains=""), filter(created__gte=date), order_by("-created"), distinct().', bn: 'QuerySet: __contains, __gte, order_by' },
            { en: 'Django shell: python manage.py shell. Create, query, update, delete objects. Practice 20 ORM queries.', bn: 'Django shell: practice ORM queries' },
            { en: 'Django Admin: admin.site.register(Post). list_display, list_filter, search_fields. Create superuser.', bn: 'Admin: register, list_display, search_fields' },
          ]
        },
        { en: 'Week 9 — Views & URLs', bn: 'সপ্তাহ ৯ — Views & URLs',
          days: [
            { en: 'Function-based views: request.method, GET vs POST. Return render(), redirect(), HttpResponse().', bn: 'FBV: GET vs POST, render, redirect' },
            { en: 'URL patterns: path(), str/int/slug converters. Named URLs: name="post-detail". Reverse URLs.', bn: 'URL: path(), converters, name, reverse' },
            { en: 'URL namespaces: app_name in urls.py. {% url "posts:detail" pk %}. Avoid hardcoding URLs.', bn: 'URL namespace: app_name, {% url %}' },
            { en: 'Template inheritance: base.html with {% block content %}. Extend in child templates. DRY HTML.', bn: 'Template inheritance: base.html, {% block %}' },
            { en: 'Template filters: {{ value|date:"Y-m-d" }}, |truncatewords, |lower, |default, |length. Custom filter.', bn: 'Template filters: date, truncatewords, lower' },
            { en: 'Context processors: what they are, add data available to all templates. Example: add current user to all pages.', bn: 'Context processors: global template data' },
            { en: 'Class-based views intro: ListView, DetailView. get_queryset(), get_context_data(). When to use CBV vs FBV.', bn: 'CBV: ListView, DetailView, get_queryset' },
          ]
        },
        { en: 'Week 10 — Forms & Validation', bn: 'সপ্তাহ ১০ — Forms',
          days: [
            { en: 'Django forms: class PostForm(forms.Form). CharField, EmailField, ChoiceField. Render in template.', bn: 'forms.Form: CharField, EmailField, render' },
            { en: 'Form validation: is_valid(), cleaned_data, custom validate_fieldname() method, ValidationError.', bn: 'is_valid(), cleaned_data, ValidationError' },
            { en: 'ModelForm: class PostForm(forms.ModelForm). Meta: model, fields. Auto-generate from model.', bn: 'ModelForm: Meta, model, fields' },
            { en: 'CSRF: {% csrf_token %} in every form. What CSRF attack is. Django protects by default.', bn: 'CSRF: {% csrf_token %}, how it works' },
            { en: 'Form widgets: Textarea, Select, CheckboxInput, PasswordInput. Custom widget attrs.', bn: 'Widgets: Textarea, Select, PasswordInput' },
            { en: 'File upload forms: enctype="multipart/form-data", request.FILES, ImageField, FileField, MEDIA_ROOT.', bn: 'File upload: request.FILES, MEDIA_ROOT' },
            { en: 'Mini project: Blog with create/edit/delete post using ModelForm. Full CRUD with form validation.', bn: 'Mini project: Blog CRUD with ModelForm' },
          ]
        },
        { en: 'Week 11 — Authentication', bn: 'সপ্তাহ ১১ — Authentication',
          days: [
            { en: 'Django auth system: User model, create_user(), authenticate(), login(), logout(). Built-in views.', bn: 'Auth: User, authenticate, login, logout' },
            { en: 'Login/logout views: django.contrib.auth.views. LoginView, LogoutView. Customize templates.', bn: 'LoginView, LogoutView, custom templates' },
            { en: 'Registration: UserCreationForm, extend it. Save user. Redirect after register.', bn: 'Registration: UserCreationForm, extend' },
            { en: '@login_required decorator: protect views. login_url setting. LoginRequiredMixin for CBV.', bn: '@login_required, LoginRequiredMixin' },
            { en: 'User profile: OneToOneField to User. post_save signal to auto-create profile. Profile edit view.', bn: 'Profile: OneToOneField, post_save signal' },
            { en: 'Permissions: permission_required, user.has_perm(). Create custom permissions in Meta.', bn: 'Permissions: permission_required, has_perm' },
            { en: 'Password change/reset: built-in views. Email backend setup. Test password reset flow.', bn: 'Password change/reset: built-in views' },
          ]
        },
        { en: 'Week 12 — ORM Advanced', bn: 'সপ্তাহ ১২ — Advanced ORM',
          days: [
            { en: 'Relationships: ForeignKey (many-to-one), ManyToManyField, OneToOneField. related_name.', bn: 'ForeignKey, ManyToMany, OneToOne, related_name' },
            { en: 'Reverse relations: post.comments.all(), post.comments.filter(). Prefetch vs select_related.', bn: 'Reverse: .all(), select_related, prefetch_related' },
            { en: 'select_related: JOIN for ForeignKey. prefetch_related: separate query for M2M. Avoid N+1 queries.', bn: 'select_related vs prefetch_related, N+1' },
            { en: 'Aggregation: Count, Sum, Avg, Max, Min. annotate() vs aggregate(). Group by category.', bn: 'Count, Sum, Avg, annotate, aggregate' },
            { en: 'Q objects: complex queries with OR, AND, NOT. Q(status="published") | Q(featured=True).', bn: 'Q objects: OR, AND, NOT queries' },
            { en: 'F expressions: compare fields, update without fetch. F("price") * 1.1. Avoid race conditions.', bn: 'F expressions: field comparison, update' },
            { en: 'Custom managers: class PublishedManager(models.Manager). objects = PublishedManager(). Clean queries.', bn: 'Custom managers: PublishedManager' },
          ]
        },
      ]
    },
    {
      en: { name: 'Django Intermediate', tip: '<strong>Goal:</strong> Build real-world apps with REST APIs, caching, and proper architecture.' },
      bn: { name: 'Django Intermediate', tip: '<strong>লক্ষ্য:</strong> REST API, caching, proper architecture দিয়ে real app বানানো।' },
      weeks: [
        { en: 'Week 13 — Django REST Framework Basics', bn: 'সপ্তাহ ১৩ — DRF Basics',
          days: [
            { en: 'Install DRF: pip install djangorestframework. Add to INSTALLED_APPS. What is a REST API, JSON response.', bn: 'DRF install, REST concept, JSON response' },
            { en: 'Serializers: class PostSerializer(serializers.ModelSerializer). Meta fields. Serialize queryset and single object.', bn: 'Serializers: ModelSerializer, Meta, fields' },
            { en: 'API views: @api_view(["GET", "POST"]). request.data, Response(), status codes.', bn: '@api_view, request.data, Response()' },
            { en: 'Generic views: ListCreateAPIView, RetrieveUpdateDestroyAPIView. queryset, serializer_class.', bn: 'Generic: ListCreateAPIView, RetrieveUpdateDestroyAPIView' },
            { en: 'ViewSets: ModelViewSet. router = DefaultRouter(). Register viewset. Auto URL generation.', bn: 'ViewSet, DefaultRouter, auto URLs' },
            { en: 'Nested serializers: SerializerMethodField, depth option. Return author name inside post.', bn: 'Nested serializers, SerializerMethodField' },
            { en: 'DRF browsable API: test endpoints in browser. Use Postman or Insomnia to test all endpoints.', bn: 'Browsable API, Postman testing' },
          ]
        },
        { en: 'Week 14 — DRF Authentication & Permissions', bn: 'সপ্তাহ ১৪ — DRF Auth',
          days: [
            { en: 'DRF authentication: SessionAuthentication, BasicAuthentication, TokenAuthentication. Set DEFAULT_AUTHENTICATION_CLASSES.', bn: 'SessionAuth, BasicAuth, TokenAuthentication' },
            { en: 'Token auth: obtain_auth_token view. Create token on register. Send in Authorization: Token xxx header.', bn: 'Token: obtain_auth_token, Authorization header' },
            { en: 'JWT with djangorestframework-simplejwt: TokenObtainPairView, TokenRefreshView. Access + refresh tokens.', bn: 'JWT: simplejwt, access + refresh tokens' },
            { en: 'DRF permissions: IsAuthenticated, IsAdminUser, AllowAny. permission_classes on view.', bn: 'Permissions: IsAuthenticated, IsAdminUser' },
            { en: 'Custom permissions: class IsOwnerOrReadOnly(BasePermission). has_object_permission(). Apply to post edit.', bn: 'Custom: IsOwnerOrReadOnly, has_object_permission' },
            { en: 'Throttling: AnonRateThrottle, UserRateThrottle. Set DEFAULT_THROTTLE_RATES in settings.', bn: 'Throttling: AnonRateThrottle, UserRateThrottle' },
            { en: 'Mini project: Blog REST API with JWT auth, only author can edit/delete own post.', bn: 'Mini project: Blog API with JWT + ownership' },
          ]
        },
        { en: 'Week 15 — DRF Advanced', bn: 'সপ্তাহ ১৫ — DRF Advanced',
          days: [
            { en: 'Filtering: django-filter. DjangoFilterBackend. Filter posts by category, date, author.', bn: 'django-filter: DjangoFilterBackend, filter fields' },
            { en: 'Search and ordering: SearchFilter (search=?q=), OrderingFilter. Combined with filtering.', bn: 'SearchFilter, OrderingFilter' },
            { en: 'Pagination: PageNumberPagination, LimitOffsetPagination, CursorPagination. Customize page_size.', bn: 'Pagination: PageNumber, LimitOffset, Cursor' },
            { en: 'Versioning: URLPathVersioning, AcceptHeaderVersioning. Version your API properly.', bn: 'API versioning: URLPath, AcceptHeader' },
            { en: 'Signals: post_save, pre_save, post_delete. Send email on new comment. Decouple logic.', bn: 'Signals: post_save, pre_save, post_delete' },
            { en: 'Custom serializer validation: validate_field(), validate() for cross-field validation.', bn: 'Serializer validation: validate_field, validate()' },
            { en: 'Exception handling: custom_exception_handler. Consistent error response format.', bn: 'Custom exception handler, error format' },
          ]
        },
        { en: 'Week 16 — Caching & Performance', bn: 'সপ্তাহ ১৬ — Caching',
          days: [
            { en: 'Django cache framework: CACHES setting. LocMemCache, FileBasedCache. cache.set(), cache.get(), cache.delete().', bn: 'Cache: LocMemCache, set, get, delete' },
            { en: 'Redis setup: install Redis, django-redis. Connect Django to Redis. Why Redis over LocMemCache.', bn: 'Redis: install, django-redis, connect' },
            { en: 'cache_page decorator: cache entire view. Vary by user, language. Per-view cache timeout.', bn: 'cache_page, vary_on_headers, timeout' },
            { en: 'Low-level caching: cache API in views. Cache expensive ORM queries. Cache invalidation strategy.', bn: 'Low-level cache: expensive query caching' },
            { en: 'Database optimization: django-debug-toolbar. Find slow queries. Add db_index=True on filter fields.', bn: 'debug-toolbar, slow queries, db_index' },
            { en: 'Query optimization: select_related, prefetch_related, only(), defer(), values(), values_list().', bn: 'only(), defer(), values(), values_list()' },
            { en: 'Celery basics: install celery, configure with Redis broker. Create a simple background task.', bn: 'Celery: install, Redis broker, first task' },
          ]
        },
        { en: 'Week 17 — Celery & Async Tasks', bn: 'সপ্তাহ ১৭ — Celery',
          days: [
            { en: 'Celery tasks: @shared_task decorator. Call with .delay() and .apply_async(). Check result.', bn: 'Celery: @shared_task, delay(), apply_async()' },
            { en: 'Celery beat: periodic tasks. crontab schedule. Run cleanup job every night at midnight.', bn: 'Celery beat: periodic, crontab schedule' },
            { en: 'Task chaining: chain(), group(), chord(). Complex task workflows.', bn: 'chain(), group(), chord() workflows' },
            { en: 'Email with Celery: send_mail in a task. django-ses or SMTP. Never block request with email.', bn: 'Email task: send_mail async with Celery' },
            { en: 'Task monitoring: Flower dashboard. Monitor tasks, workers, retries. celery -A app flower.', bn: 'Flower: monitor tasks, workers, retries' },
            { en: 'Error handling in tasks: retry on failure. max_retries, countdown. Handle exceptions gracefully.', bn: 'Task retry: max_retries, countdown' },
            { en: 'Mini project: E-commerce order system — place order, send confirmation email async, update inventory.', bn: 'Mini project: Order system with Celery email' },
          ]
        },
        { en: 'Week 18 — Testing', bn: 'সপ্তাহ ১৮ — Testing',
          days: [
            { en: 'Django TestCase: setUp(), test_*() methods. Use separate test database. Run with python manage.py test.', bn: 'TestCase: setUp, test_, test database' },
            { en: 'Test models: create objects, test __str__, test custom methods, test constraints.', bn: 'Test models: create, __str__, methods' },
            { en: 'Test views: self.client.get(), self.client.post(). Check status_code, template used, context.', bn: 'Test views: client.get, status_code, context' },
            { en: 'Test authentication: self.client.force_login(user). Test protected views, redirect behavior.', bn: 'Test auth: force_login, protected views' },
            { en: 'DRF testing: APIClient. Test API endpoints. Check response data, status, pagination.', bn: 'APIClient: test endpoints, response data' },
            { en: 'Pytest-django: pytest fixtures, @pytest.mark.django_db, conftest.py. Prefer over unittest.', bn: 'pytest-django: fixtures, django_db, conftest' },
            { en: 'Coverage: pip install coverage. coverage run, coverage report. Aim for 80%+ on critical code.', bn: 'coverage: run, report, aim 80%+' },
          ]
        },
      ]
    },
    {
      en: { name: 'Django Advanced & Deployment', tip: '<strong>Goal:</strong> Production-ready apps, security, Docker, cloud deployment.' },
      bn: { name: 'Django Advanced & Deployment', tip: '<strong>লক্ষ্য:</strong> Production-ready, security, Docker, cloud deploy।' },
      weeks: [
        { en: 'Week 19 — Security', bn: 'সপ্তাহ ১৯ — Security',
          days: [
            { en: 'Django security checklist: DEBUG=False, ALLOWED_HOSTS, SECRET_KEY in env, HTTPS redirect.', bn: 'Security: DEBUG=False, SECRET_KEY, HTTPS' },
            { en: 'SQL injection: Django ORM prevents it. Never use raw() with user input. Parameterized queries.', bn: 'SQL injection: ORM protection, avoid raw()' },
            { en: 'XSS: Django auto-escapes templates. Mark safe with |safe carefully. Content Security Policy.', bn: 'XSS: auto-escape, |safe carefully, CSP' },
            { en: 'CSRF: already covered. Ensure exempt only on API views with proper JWT auth.', bn: 'CSRF: @csrf_exempt only with JWT' },
            { en: 'Rate limiting: django-ratelimit. Limit login attempts. Limit API abuse. Combine with throttling.', bn: 'Rate limit: django-ratelimit, login attempts' },
            { en: 'Secure headers: django-csp, X-Frame-Options, HSTS, X-Content-Type-Options. Use django-secureheaders.', bn: 'Secure headers: HSTS, X-Frame-Options, CSP' },
            { en: 'Audit logging: log all critical actions. Who deleted what. Use django-auditlog or custom.', bn: 'Audit log: critical actions, django-auditlog' },
          ]
        },
        { en: 'Week 20 — Docker & Containerization', bn: 'সপ্তাহ ২০ — Docker',
          days: [
            { en: 'Docker concepts: image, container, Dockerfile, layers. Install Docker Desktop. Run hello-world.', bn: 'Docker: image, container, Dockerfile, layers' },
            { en: 'Dockerfile for Django: FROM python, WORKDIR, COPY, RUN pip install, CMD gunicorn.', bn: 'Dockerfile: FROM, WORKDIR, COPY, RUN, CMD' },
            { en: 'docker-compose: services — web (Django), db (PostgreSQL), redis. volumes, environment, depends_on.', bn: 'docker-compose: web, db, redis services' },
            { en: 'PostgreSQL with Django: install psycopg2-binary. Update DATABASES setting. Run migrations.', bn: 'PostgreSQL: psycopg2, DATABASES, migrate' },
            { en: 'Multi-stage builds: smaller production image. Dev vs prod Dockerfile. .dockerignore file.', bn: 'Multi-stage: smaller image, .dockerignore' },
            { en: 'Gunicorn: production WSGI server. gunicorn myapp.wsgi:application --workers 4. Replace runserver.', bn: 'Gunicorn: WSGI, --workers, replace runserver' },
            { en: 'Nginx + Gunicorn: Nginx as reverse proxy. Serve static files with Nginx. Docker compose all together.', bn: 'Nginx: reverse proxy, serve static, compose' },
          ]
        },
        { en: 'Week 21 — Cloud Deployment', bn: 'সপ্তাহ ২১ — Deployment',
          days: [
            { en: 'Environment configuration: django-environ or pydantic-settings. Separate dev/staging/prod settings.', bn: 'django-environ: dev/staging/prod settings' },
            { en: 'Static files in production: STATIC_ROOT, collectstatic. Serve with WhiteNoise or S3.', bn: 'collectstatic, WhiteNoise, S3 serving' },
            { en: 'AWS S3 for media: boto3, django-storages. Upload user images to S3. Signed URLs.', bn: 'S3: boto3, django-storages, media upload' },
            { en: 'Deploy to Railway: connect GitHub, add PostgreSQL + Redis plugins, set env vars, deploy.', bn: 'Railway: GitHub connect, PostgreSQL, deploy' },
            { en: 'Deploy to AWS EC2: launch instance, SSH, install Docker, clone repo, docker-compose up.', bn: 'EC2: launch, SSH, Docker, docker-compose' },
            { en: 'CI/CD with GitHub Actions: run tests on push, build Docker image, deploy on merge to main.', bn: 'GitHub Actions: test, build, deploy pipeline' },
            { en: 'Monitoring: Sentry for errors, uptime monitoring, log aggregation with Papertrail or Logtail.', bn: 'Sentry, uptime monitor, log aggregation' },
          ]
        },
        { en: 'Week 22 — Real-time & Advanced Features', bn: 'সপ্তাহ ২২ — Real-time',
          days: [
            { en: 'Django Channels: ASGI, install channels. HTTP vs WebSocket. Layer channel_layer with Redis.', bn: 'Channels: ASGI, WebSocket, channel_layer' },
            { en: 'WebSocket consumer: AsyncWebsocketConsumer. connect, disconnect, receive. Group messaging.', bn: 'WebSocket consumer: connect, receive, group' },
            { en: 'Real-time chat: room groups, group_send, broadcast to all in room. Frontend JS WebSocket.', bn: 'Real-time chat: groups, broadcast, JS WS' },
            { en: 'Django Q or Huey: simpler Celery alternative. For small projects without Redis complexity.', bn: 'Django Q / Huey: simpler task queue' },
            { en: 'Search with Elasticsearch: django-elasticsearch-dsl. Full-text search for blog posts.', bn: 'Elasticsearch: django-elasticsearch-dsl, search' },
            { en: 'GraphQL with Graphene-Django: Schema, Query, Mutation. Compare REST vs GraphQL.', bn: 'GraphQL: graphene-django, Query, Mutation' },
            { en: 'Multi-tenancy: django-tenants or schema-based. Build a SaaS app foundation.', bn: 'Multi-tenancy: django-tenants, SaaS' },
          ]
        },
        { en: 'Week 23 — Architecture & Best Practices', bn: 'সপ্তাহ ২৩ — Architecture',
          days: [
            { en: 'Django project structure: domain-driven layout. Separate apps by feature. services.py, selectors.py pattern.', bn: 'Project structure: domain-driven, services.py' },
            { en: 'Service layer: move business logic out of views into service functions. Fat models vs thin models debate.', bn: 'Service layer: business logic, thin views' },
            { en: 'Repository pattern with Django ORM: selector functions for queries. Testable, decoupled.', bn: 'Repository: selector functions, testable' },
            { en: 'API versioning strategy: URL versioning /api/v1/, /api/v2/. Deprecation strategy.', bn: 'API versioning: /v1/, /v2/, deprecation' },
            { en: 'OpenAPI docs: drf-spectacular. Generate schema. Auto generate client SDKs.', bn: 'drf-spectacular: OpenAPI schema, SDK gen' },
            { en: 'Code quality: black, isort, flake8, pre-commit hooks. Enforce on every commit.', bn: 'black, isort, flake8, pre-commit hooks' },
            { en: 'Performance profiling: django-silk, cProfile. Find bottlenecks. Optimize top 3 slow endpoints.', bn: 'django-silk, cProfile, slow endpoints' },
          ]
        },
        { en: 'Week 24 — Final Projects', bn: 'সপ্তাহ ২৪ — Final Projects',
          days: [
            { en: 'Final project 1 planning: Full SaaS blog platform. Features: auth, posts, categories, comments, subscriptions, API.', bn: 'Final 1 plan: SaaS blog, auth, API, comments' },
            { en: 'Final project 1 — core: models, migrations, admin, auth, basic CRUD with DRF.', bn: 'Final 1: models, admin, auth, DRF CRUD' },
            { en: 'Final project 1 — features: rich text, image upload to S3, email notifications, Celery tasks.', bn: 'Final 1: rich text, S3, email, Celery' },
            { en: 'Final project 1 — production: Dockerize, deploy to Railway, CI/CD, Sentry, custom domain.', bn: 'Final 1: Docker, Railway, CI/CD, Sentry' },
            { en: 'Final project 2 planning: REST API for a mobile app. Real-time notifications with Channels. JWT auth.', bn: 'Final 2 plan: mobile API, Channels, JWT' },
            { en: 'Final project 2 — build: DRF, JWT, WebSocket for notifications, comprehensive test suite.', bn: 'Final 2: DRF, JWT, WebSocket, tests' },
            { en: 'Portfolio day: Clean GitHub repos, write README files, deploy both projects, update LinkedIn. Done!', bn: 'Portfolio: README, deploy, LinkedIn update' },
          ]
        },
      ]
    },
  ]
},
{
  id: 'cybersecurity',
  color: '#ff6b8a',
  en: { title: 'Cybersecurity', days: '180 days' },
  phases: [
    {
      en: { name: 'Foundations', tip: '<strong>Goal:</strong> Understand how attacks and defenses work before you touch any tool.' },
      weeks: [
        { en: 'Week 1 — Networking Basics',
          days: [
            { en: 'OSI model: 7 layers. What protocols live at each. Why it matters for security.' },
            { en: 'TCP/IP model. IP addressing: IPv4, IPv6. Subnetting. CIDR notation. Private vs public IP.' },
            { en: 'TCP: 3-way handshake (SYN, SYN-ACK, ACK). Connection teardown. Stateful vs stateless.' },
            { en: 'UDP: connectionless. DNS, DHCP, TFTP use it. Comparison to TCP.' },
            { en: 'Common protocols: HTTP, HTTPS, DNS, DHCP, FTP, SFTP, SSH, SMTP, POP3, IMAP.' },
            { en: 'Ports: well-known (0-1023), registered (1024-49151). Common: 22, 80, 443, 25, 3306, 5432.' },
            { en: 'Tools: ping, traceroute, nslookup, dig, whois, netstat, ss. Run each on your machine.' },
          ]
        },
        { en: 'Week 2 — Networking Continued & Wireshark',
          days: [
            { en: 'Wireshark: capture traffic on your own machine. Filter: tcp, udp, http, dns, ip.addr==x.' },
            { en: 'Wireshark: follow TCP stream, export objects, look at HTTP requests.' },
            { en: 'Firewalls: packet filtering, stateful, application layer. iptables basic rules.' },
            { en: 'NAT: how home routers work. PAT. Why most devices are behind NAT.' },
            { en: 'VPNs: types (IPsec, SSL, WireGuard). How traffic is protected.' },
            { en: 'Network diagram: draw a home/office network. Identify attack surface.' },
            { en: 'Packet analysis exercise: capture your own HTTP/DNS traffic. Identify request and response.' },
          ]
        },
        { en: 'Week 3 — Linux for Security',
          days: [
            { en: 'Linux filesystem: /, /etc, /var, /home, /tmp, /proc, /dev. Why each matters.' },
            { en: 'Essential commands: ls -la, cd, cat, less, grep, find, locate, which, whereis.' },
            { en: 'File permissions: rwx, octal notation (755, 644). chmod, chown, chgrp. SUID/SGID.' },
            { en: 'Users and groups: /etc/passwd, /etc/shadow. useradd, passwd, su, sudo. sudoers.' },
            { en: 'Process management: ps aux, top, htop, kill, pkill, nice, jobs, fg, bg, &.' },
            { en: 'Network commands: ifconfig, ip addr, ip route, ss, netstat, curl, wget, nc (netcat).' },
            { en: 'Bash scripting: variables, if, for, while, functions. Write a basic system info script.' },
          ]
        },
        { en: 'Week 4 — Linux Advanced & Kali',
          days: [
            { en: 'Kali Linux: install in VirtualBox/VMware. Update: apt update && apt upgrade. Explore tools.' },
            { en: 'Log files: /var/log/syslog, /var/log/auth.log, /var/log/apache2/. Read and understand.' },
            { en: 'Cron jobs: crontab -e, cron syntax, common attack vector (writable cron).' },
            { en: 'Services: systemctl start/stop/enable/disable. Check active services.' },
            { en: 'Netcat: nc -lvnp (listener), nc <ip> <port> (connect). File transfer, reverse shell concept.' },
            { en: 'SSH: key generation (ssh-keygen), copy public key, connect. SSH config file.' },
            { en: 'Bash scripting for security: port checker, log parser, failed login counter.' },
          ]
        },
        { en: 'Week 5 — Cryptography',
          days: [
            { en: 'Symmetric encryption: XOR, AES (128/256 bit), DES, 3DES. Key distribution problem.' },
            { en: 'Asymmetric encryption: RSA, ECC. Public key encrypts, private key decrypts. Key pair math.' },
            { en: 'Hashing: MD5, SHA-1, SHA-256, SHA-3. Properties: deterministic, avalanche, one-way.' },
            { en: 'Hash attacks: collision (same hash, different input), rainbow tables. Salting prevents rainbow tables.' },
            { en: 'Digital signatures: sign with private key, verify with public key. Non-repudiation.' },
            { en: 'TLS/SSL: handshake steps. Certificate Authority (CA), certificate chain, self-signed certs.' },
            { en: 'Practical: use OpenSSL to generate key pair, sign a file, verify signature, encrypt a file.' },
          ]
        },
        { en: 'Week 6 — Cryptography Attacks & Password Security',
          days: [
            { en: 'Password attacks: brute force, dictionary, credential stuffing, password spraying.' },
            { en: 'Hashcat: identify hash type (hashid). Run dictionary attack with rockyou.txt.' },
            { en: 'John the Ripper: crack /etc/shadow (on your own test VM). Different hash formats.' },
            { en: 'Online password cracking: crackstation.net. Which hashes are weak.' },
            { en: 'Cryptographic weaknesses: ECB mode, weak IV, short keys, MD5/SHA1 deprecated.' },
            { en: 'Public key infrastructure (PKI): how certificates chain to root CA.' },
            { en: 'Practical: crack 5 different hash types with hashcat on a test wordlist.' },
          ]
        },
        { en: 'Week 7 — Threats & Vulnerabilities',
          days: [
            { en: 'OWASP Top 10 2021: Broken Access Control, Cryptographic Failures, Injection, Insecure Design, Security Misconfiguration, Vulnerable Components, Auth Failures, Data Integrity Failures, Logging Failures, SSRF.' },
            { en: 'Malware types: virus (needs host), worm (self-replicates), trojan (disguised), ransomware, spyware, adware, rootkit, botnet.' },
            { en: 'Social engineering: phishing, spear phishing, whaling, vishing (voice), smishing (SMS), pretexting.' },
            { en: 'CVE and NVD: search a CVE, read the description, understand CVSS score components.' },
            { en: 'Cyber kill chain: recon, weaponize, deliver, exploit, install, C2, actions on objective.' },
            { en: 'MITRE ATT&CK: tactics, techniques, procedures. Browse the matrix.' },
            { en: 'Defense: firewall, IDS/IPS, WAF, SIEM, honeypot, DMZ, endpoint detection (EDR).' },
          ]
        },
        { en: 'Week 8 — Threat Intelligence & Frameworks',
          days: [
            { en: 'CIA triad: confidentiality, integrity, availability. Examples of attacks on each.' },
            { en: 'Authentication factors: something you know, have, are, where, when. MFA.' },
            { en: 'Principle of least privilege: only the access needed. Defense in depth: layers.' },
            { en: 'Zero trust architecture: never trust, always verify. Micro-segmentation.' },
            { en: 'NIST CSF: identify, protect, detect, respond, recover. Overview of each function.' },
            { en: 'ISO 27001: ISMS concept. Controls. Certification process overview.' },
            { en: 'Review Day: Map a recent data breach to the kill chain and MITRE ATT&CK.' },
          ]
        },
      ]
    },
    {
      en: { name: 'Ethical Hacking & Pentesting', tip: '<strong>Goal:</strong> Find and exploit vulnerabilities legally. Only practice on systems you own or have explicit permission to test.' },
      weeks: [
        { en: 'Week 9 — Reconnaissance',
          days: [
            { en: 'Passive recon: OSINT, Google dorks (site:, filetype:, inurl:), Shodan, Censys.' },
            { en: 'Google dorks: find open directories, exposed configs, login pages. Practice responsibly.' },
            { en: 'Maltego: relationship mapping. FOCA: metadata extraction from documents.' },
            { en: 'Active recon: Nmap basic scan. -sn (ping scan), -sV (version), -O (OS detection), -p (ports).' },
            { en: 'Nmap: -sC (scripts), -A (aggressive), -T4 (timing), output to file. Scan your own VM.' },
            { en: 'DNS enumeration: dig, host, dnsenum, dnsrecon, subfinder. Find subdomains.' },
            { en: 'Web recon: Wappalyzer, robots.txt, sitemap.xml, HTTP response headers, WHOIS.' },
          ]
        },
        { en: 'Week 10 — Scanning & Enumeration',
          days: [
            { en: 'Service enumeration: banner grabbing with netcat, Nmap service scripts.' },
            { en: 'SMB enumeration: enum4linux, smbclient. Find shares, users, policies.' },
            { en: 'FTP enumeration: anonymous login, directory listing.' },
            { en: 'SNMP enumeration: community strings, onesixtyone, snmpwalk.' },
            { en: 'Web enumeration: Gobuster/dirb (directory brute force), Nikto (web vulnerability scanner).' },
            { en: 'OSINT tool: theHarvester, recon-ng. Collect emails, subdomains, hosts.' },
            { en: 'Practice: Full recon + enumeration on a TryHackMe or HackTheBox machine.' },
          ]
        },
        { en: 'Week 11 — Web Application Hacking',
          days: [
            { en: 'Burp Suite setup: proxy, intercept, CA certificate in browser. Intercept first request.' },
            { en: 'Burp Repeater: modify and resend requests. Change parameters manually.' },
            { en: 'Burp Intruder: brute force login form. Sniper, pitchfork, cluster bomb modes.' },
            { en: 'SQL Injection: what SQL injection is. Test with a single quote. Error-based SQLi.' },
            { en: 'SQL Injection: blind SQLi (true/false). Time-based: SLEEP() or WAITFOR DELAY.' },
            { en: 'SQLMap: -u URL, --dbs (list databases), -D db --tables, -D db -T table --dump.' },
            { en: 'Practice: SQLi on DVWA (Damn Vulnerable Web App) or PortSwigger Academy labs.' },
          ]
        },
        { en: 'Week 12 — Web Hacking Continued',
          days: [
            { en: 'XSS: reflected (URL parameter in response), stored (saved to DB), DOM-based.' },
            { en: 'XSS payloads: <script>alert(1)</script>, <img onerror=>, SVG. Stealing cookies.' },
            { en: 'XSS defense: Content Security Policy, HTTPOnly cookie, output encoding.' },
            { en: 'CSRF: how it works, exploit via image tag or form. SameSite cookie, CSRF token defense.' },
            { en: 'IDOR: change numeric IDs in requests. Access another user\'s data.' },
            { en: 'Broken access control: access admin endpoints as regular user. Mass assignment.' },
            { en: 'Practice: Complete 5 PortSwigger Web Security Academy labs (free, guided).' },
          ]
        },
        { en: 'Week 13 — More Web Vulnerabilities',
          days: [
            { en: 'Command injection: ;ls, &&whoami, |id. In file input, ping, DNS lookup features.' },
            { en: 'Path traversal: ../../../etc/passwd. Null byte bypass.' },
            { en: 'File inclusion: LFI (read local files), RFI (include remote file). PHP-specific.' },
            { en: 'XXE: XML external entity. Read files, SSRF via XXE.' },
            { en: 'SSRF: make server request internal URLs. AWS metadata: 169.254.169.254.' },
            { en: 'Insecure deserialization: what it is, how it leads to RCE. Java, PHP, Python examples.' },
            { en: 'Practice: 5 more PortSwigger labs covering the above vulnerabilities.' },
          ]
        },
        { en: 'Week 14 — System & Network Attacks',
          days: [
            { en: 'Metasploit: msfconsole, search, use, info, show options, set, run/exploit.' },
            { en: 'Metasploit: payloads (staged vs stageless), meterpreter vs shell.' },
            { en: 'Post exploitation: meterpreter commands — sysinfo, hashdump, upload, download, shell.' },
            { en: 'Persistence: add user, startup task, scheduled job, autorun.' },
            { en: 'Pivoting: route through meterpreter session to reach internal network.' },
            { en: 'Password cracking in context: SAM database (Windows), /etc/shadow (Linux), Hydra for services.' },
            { en: 'Practice: Complete a Metasploitable2 or TryHackMe machine from recon to root.' },
          ]
        },
        { en: 'Week 15 — Privilege Escalation',
          days: [
            { en: 'Linux privesc: sudo -l (what can you run as root?). SUID binaries: find / -perm -4000.' },
            { en: 'Linux privesc: cron jobs (writable script), world-writable /etc/passwd, weak file perms.' },
            { en: 'Linux privesc: kernel exploits (check version, searchsploit). PATH hijacking.' },
            { en: 'Linux privesc tools: LinPEAS, LinEnum. Run and read output.' },
            { en: 'Windows privesc: unquoted service paths, DLL hijacking, token impersonation.' },
            { en: 'Windows privesc tools: WinPEAS, PowerUp, Seatbelt.' },
            { en: 'Practice: Privesc on a TryHackMe/HTB machine — both Linux and Windows.' },
          ]
        },
        { en: 'Week 16 — Defense, Reporting & Career',
          days: [
            { en: 'Blue team basics: log analysis. What to look for in auth.log, Windows Event Log.' },
            { en: 'SIEM: what it does. Splunk free tier. Create alert for failed logins.' },
            { en: 'Incident response phases: preparation, identification, containment, eradication, recovery, lessons learned.' },
            { en: 'Secure coding: parameterized queries, input validation, output encoding, secure headers.' },
            { en: 'Pentest report writing: executive summary, scope, findings (description, evidence, CVSS, remediation).' },
            { en: 'CTF practice: solve 3 beginner CTF challenges on PicoCTF or TryHackMe.' },
            { en: 'Portfolio: write a full pentest report from one of your lab machines. Upload to GitHub.' },
          ]
        },
        { en: 'Week 17–18 — Advanced Practice & Certification Prep',
          days: [
            { en: 'Complete 5 TryHackMe easy-medium rooms end-to-end (recon → root → report).' },
            { en: 'Complete 2 HackTheBox retired easy machines. Read walkthroughs after.' },
            { en: 'Web-focused: complete OWASP Juice Shop (all levels). Document each vuln found.' },
            { en: 'Buffer overflow basics: stack structure, EIP control, local exploit on a test binary.' },
            { en: 'Active Directory basics: domain, DC, LDAP, Kerberos, BloodHound concept.' },
            { en: 'Certifications roadmap: CompTIA Security+ (theory, broad). CEH (ethical hacking). OSCP (hands-on, most respected).' },
            { en: 'Review Day: Final portfolio — 3 pentest reports, GitHub write-ups, TryHackMe profile, cert plan.' },
          ]
        },
      ]
    },
  ]
}];
