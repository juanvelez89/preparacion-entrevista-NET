import { Question } from '../core/models/question.model';

export const QUESTIONS: Question[] = [

  // ══════════════════════════════════════════════════════════════════════════
  // C#  (20 questions)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'cs-001',
    category: 'C#',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is the difference between `ref` and `out` parameters in C#?',
    answer: '`ref` requires the variable to be initialized before passing; `out` does not require initialization but the method must assign it before returning.',
    options: [
      { id: 'a', text: '`ref` requires initialization; `out` does not but must be assigned inside the method.' },
      { id: 'b', text: 'They are identical; both require initialization.' },
      { id: 'c', text: '`out` requires initialization; `ref` does not.' },
      { id: 'd', text: 'Neither requires initialization.' }
    ],
    correctOptionId: 'a',
    tags: ['ref', 'out', 'parameters']
  },
  {
    id: 'cs-002',
    category: 'C#',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'Which keyword is used to prevent a class from being inherited in C#?',
    answer: 'The `sealed` keyword prevents a class from being inherited.',
    options: [
      { id: 'a', text: 'static' },
      { id: 'b', text: 'sealed' },
      { id: 'c', text: 'abstract' },
      { id: 'd', text: 'readonly' }
    ],
    correctOptionId: 'b',
    tags: ['sealed', 'inheritance', 'OOP']
  },
  {
    id: 'cs-003',
    category: 'C#',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is the difference between a `class` and a `struct` in C#?',
    answer: 'A class is a reference type stored on the heap; a struct is a value type stored on the stack. Structs do not support inheritance.',
    options: [
      { id: 'a', text: 'Classes are value types; structs are reference types.' },
      { id: 'b', text: 'Classes are reference types (heap); structs are value types (stack).' },
      { id: 'c', text: 'Structs can inherit from other structs.' },
      { id: 'd', text: 'There is no practical difference.' }
    ],
    correctOptionId: 'b',
    tags: ['class', 'struct', 'value type', 'reference type']
  },
  {
    id: 'cs-004',
    category: 'C#',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What does the `readonly` keyword do in C#?',
    answer: '`readonly` allows a field to be assigned only during declaration or in the constructor; it cannot be modified afterward.',
    options: [
      { id: 'a', text: 'It makes the field a compile-time constant.' },
      { id: 'b', text: 'It allows assignment only at declaration or in the constructor.' },
      { id: 'c', text: 'It prevents the field from being serialized.' },
      { id: 'd', text: 'It is identical to `const`.' }
    ],
    correctOptionId: 'b',
    tags: ['readonly', 'const', 'fields']
  },
  {
    id: 'cs-005',
    category: 'C#',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'Which access modifier makes a member visible only within the same assembly?',
    answer: '`internal` restricts visibility to the same assembly.',
    options: [
      { id: 'a', text: 'private' },
      { id: 'b', text: 'protected' },
      { id: 'c', text: 'internal' },
      { id: 'd', text: 'public' }
    ],
    correctOptionId: 'c',
    tags: ['access modifiers', 'internal', 'assembly']
  },
  {
    id: 'cs-006',
    category: 'C#',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What is boxing and unboxing in C#?',
    answer: 'Boxing converts a value type to an object (heap allocation). Unboxing extracts the value type back from the object. Both have a performance cost.',
    options: [
      { id: 'a', text: 'Boxing is converting a reference type to a value type.' },
      { id: 'b', text: 'Boxing converts a value type to object; unboxing does the reverse.' },
      { id: 'c', text: 'Boxing is a compiler optimization for generics.' },
      { id: 'd', text: 'Unboxing allocates memory on the stack.' }
    ],
    correctOptionId: 'b',
    tags: ['boxing', 'unboxing', 'performance']
  },
  {
    id: 'cs-007',
    category: 'C#',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'Explain the difference between `IEnumerable<T>` and `IQueryable<T>` in C#.',
    answer: '`IEnumerable<T>` executes queries in memory (LINQ to Objects), while `IQueryable<T>` translates queries to the data source (e.g., SQL via Entity Framework), allowing server-side filtering.',
    tags: ['IEnumerable', 'IQueryable', 'LINQ', 'generics']
  },
  {
    id: 'cs-008',
    category: 'C#',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What are delegates in C# and how do they differ from events?',
    answer: 'A delegate is a type-safe function pointer. An event is a delegate with restricted access — outside classes can only subscribe/unsubscribe (`+=`/`-=`), not invoke or reassign it directly.',
    tags: ['delegates', 'events', 'C#']
  },
  {
    id: 'cs-009',
    category: 'C#',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What is the purpose of the `async` and `await` keywords in C#?',
    answer: '`async` marks a method as asynchronous. `await` suspends the method until the awaited task completes, freeing the thread in the meantime.',
    options: [
      { id: 'a', text: 'They create new threads for parallel execution.' },
      { id: 'b', text: '`async` marks a method asynchronous; `await` suspends it without blocking the thread.' },
      { id: 'c', text: 'They are only used with database operations.' },
      { id: 'd', text: '`await` blocks the current thread until completion.' }
    ],
    correctOptionId: 'b',
    tags: ['async', 'await', 'Task', 'asynchronous']
  },
  {
    id: 'cs-010',
    category: 'C#',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the difference between `Task.Run()` and `async/await` in C#?',
    answer: '`Task.Run()` offloads CPU-bound work to a thread pool thread. `async/await` is for I/O-bound operations — it does not create a new thread but frees the current thread while waiting for I/O.',
    tags: ['Task.Run', 'async', 'await', 'threading']
  },
  {
    id: 'cs-011',
    category: 'C#',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What is a nullable value type in C# and how is it declared?',
    answer: 'A nullable value type allows a value type to hold `null`. Declared with `?`, e.g., `int? x = null;`.',
    options: [
      { id: 'a', text: 'int? x — allows int to hold null' },
      { id: 'b', text: 'int x = null — assigns null to an int' },
      { id: 'c', text: 'Nullable<int> is only valid for reference types' },
      { id: 'd', text: 'Use the `nullable` keyword before the type' }
    ],
    correctOptionId: 'a',
    tags: ['nullable', 'value types', 'C#']
  },
  {
    id: 'cs-012',
    category: 'C#',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What are extension methods in C# and when would you use them?',
    answer: 'Extension methods allow adding new methods to existing types without modifying them. Declared as static methods in a static class with `this` as the first parameter. Useful for adding utility methods to types you do not own.',
    tags: ['extension methods', 'static', 'C#']
  },
  {
    id: 'cs-013',
    category: 'C#',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'Explain the concept of covariance and contravariance in C# generics.',
    answer: 'Covariance (`out`) allows using a more derived type than specified. Contravariance (`in`) allows using a less derived type. Example: `IEnumerable<string>` is covariant with `IEnumerable<object>`.',
    tags: ['covariance', 'contravariance', 'generics']
  },
  {
    id: 'cs-014',
    category: 'C#',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What are expression trees in C# and how are they used?',
    answer: 'Expression trees represent code as data structures (tree of expressions). They are used by ORMs like EF Core to translate LINQ queries into SQL at runtime.',
    tags: ['expression trees', 'LINQ', 'advanced']
  },
  {
    id: 'cs-015',
    category: 'C#',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is the difference between `ConfigureAwait(false)` and default `await` behavior?',
    answer: 'By default, `await` resumes on the original synchronization context (e.g., UI thread). `ConfigureAwait(false)` skips capturing the context, improving performance in library code and avoiding deadlocks.',
    tags: ['ConfigureAwait', 'async', 'synchronization context']
  },
  {
    id: 'cs-016',
    category: 'C#',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is the `IDisposable` interface and when should you implement it?',
    answer: 'Implement `IDisposable` when a class holds unmanaged resources (file handles, DB connections, etc.). The `Dispose()` method releases those resources. Use the `using` statement to ensure disposal even on exceptions.',
    tags: ['IDisposable', 'Dispose', 'memory management']
  },
  {
    id: 'cs-017',
    category: 'C#',
    difficulty: 'Advanced',
    type: 'multiple-choice',
    question: 'What is the Garbage Collector\'s role in C# and when does it NOT clean up an object?',
    answer: 'The GC automatically frees managed memory. It does NOT clean up unmanaged resources (file handles, native memory) — those require `IDisposable` and explicit disposal.',
    options: [
      { id: 'a', text: 'GC cleans all resources including unmanaged ones automatically.' },
      { id: 'b', text: 'GC manages managed memory; unmanaged resources require IDisposable.' },
      { id: 'c', text: 'GC runs on every method call.' },
      { id: 'd', text: 'GC only works in debug mode.' }
    ],
    correctOptionId: 'b',
    tags: ['GC', 'garbage collector', 'memory', 'IDisposable']
  },
  {
    id: 'cs-018',
    category: 'C#',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What are C# records and how do they differ from classes?',
    answer: 'Records are reference types (or value types with `record struct`) designed for immutable data. They provide value-based equality, `with` expressions for non-destructive mutation, and auto-generated `ToString()`.',
    tags: ['records', 'immutability', 'C# 9']
  },
  {
    id: 'cs-019',
    category: 'C#',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'Explain the `Span<T>` and `Memory<T>` types in C#.',
    answer: '`Span<T>` is a stack-only type for slicing contiguous memory (arrays, stack memory, unmanaged) without allocations. `Memory<T>` is the heap-safe version that can be stored in fields and used with async. Both reduce GC pressure.',
    tags: ['Span', 'Memory', 'performance', 'C#']
  },
  {
    id: 'cs-020',
    category: 'C#',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is the difference between `==` and `.Equals()` in C#?',
    answer: 'For value types, both compare values. For reference types, `==` checks reference equality by default; `.Equals()` can be overridden to compare values (e.g., `string`).',
    options: [
      { id: 'a', text: 'They are always identical.' },
      { id: 'b', text: '`==` always compares references; `.Equals()` always compares values.' },
      { id: 'c', text: 'For reference types, `==` checks references by default; `.Equals()` can be overridden.' },
      { id: 'd', text: '`.Equals()` only works with strings.' }
    ],
    correctOptionId: 'c',
    tags: ['equality', '==', 'Equals', 'C#']
  },

  // ══════════════════════════════════════════════════════════════════════════
  // .NET Core  (12 questions)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'nc-001',
    category: '.NET Core',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is the entry point of a .NET Core application?',
    answer: 'The `Main` method in `Program.cs` is the entry point.',
    options: [
      { id: 'a', text: 'Startup.cs' },
      { id: 'b', text: 'Program.cs — Main() method' },
      { id: 'c', text: 'appsettings.json' },
      { id: 'd', text: 'App.config' }
    ],
    correctOptionId: 'b',
    tags: ['entry point', 'Program.cs']
  },
  {
    id: 'nc-002',
    category: '.NET Core',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is the purpose of `appsettings.json` in a .NET Core application?',
    answer: 'It stores configuration settings such as connection strings, API keys, and app-specific settings, loaded via the `IConfiguration` interface.',
    options: [
      { id: 'a', text: 'It defines routing rules.' },
      { id: 'b', text: 'It stores configuration settings loaded via IConfiguration.' },
      { id: 'c', text: 'It replaces Program.cs.' },
      { id: 'd', text: 'It is only used in production.' }
    ],
    correctOptionId: 'b',
    tags: ['appsettings', 'configuration', 'IConfiguration']
  },
  {
    id: 'nc-003',
    category: '.NET Core',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'Explain the Dependency Injection (DI) lifecycle options in .NET Core: Transient, Scoped, and Singleton.',
    answer: 'Transient: new instance every time. Scoped: one instance per HTTP request. Singleton: one instance for the entire application lifetime.',
    tags: ['DI', 'dependency injection', 'lifecycle']
  },
  {
    id: 'nc-004',
    category: '.NET Core',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What happens if you inject a Scoped service into a Singleton service in .NET Core?',
    answer: 'It causes a "captive dependency" problem — the Scoped service lives as long as the Singleton, breaking its intended per-request lifetime. .NET will throw an exception in development.',
    options: [
      { id: 'a', text: 'Nothing, it works fine.' },
      { id: 'b', text: 'The Scoped service becomes a Singleton, causing a captive dependency bug.' },
      { id: 'c', text: 'The Singleton becomes Scoped.' },
      { id: 'd', text: 'It compiles but crashes at runtime always.' }
    ],
    correctOptionId: 'b',
    tags: ['DI', 'captive dependency', 'Scoped', 'Singleton']
  },
  {
    id: 'nc-005',
    category: '.NET Core',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'How does the middleware pipeline work in ASP.NET Core?',
    answer: 'Middleware components form a pipeline. Each component can process the request, call the next middleware via `next()`, and process the response on the way back. They are registered in `Program.cs` using `app.Use*` methods.',
    tags: ['middleware', 'pipeline', 'ASP.NET Core']
  },
  {
    id: 'nc-006',
    category: '.NET Core',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the difference between `app.Use()`, `app.Run()`, and `app.Map()` in ASP.NET Core middleware?',
    answer: '`app.Use()` calls the next middleware. `app.Run()` is a terminal middleware (no next call). `app.Map()` branches the pipeline based on path.',
    tags: ['middleware', 'Use', 'Run', 'Map']
  },
  {
    id: 'nc-007',
    category: '.NET Core',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the Options pattern in .NET Core and why is it preferred over reading IConfiguration directly?',
    answer: 'The Options pattern (`IOptions<T>`, `IOptionsSnapshot<T>`, `IOptionsMonitor<T>`) binds configuration to strongly-typed classes. It is preferred because it is type-safe, testable, and supports validation and change notifications.',
    tags: ['Options pattern', 'IOptions', 'configuration']
  },
  {
    id: 'nc-008',
    category: '.NET Core',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What is the difference between `IOptionsSnapshot<T>` and `IOptionsMonitor<T>`?',
    answer: '`IOptionsSnapshot<T>` is Scoped and reloads per request. `IOptionsMonitor<T>` is Singleton and supports real-time change notifications via `OnChange()`.',
    options: [
      { id: 'a', text: 'They are identical.' },
      { id: 'b', text: 'IOptionsSnapshot is Scoped (per-request reload); IOptionsMonitor is Singleton (real-time changes).' },
      { id: 'c', text: 'IOptionsMonitor is Transient.' },
      { id: 'd', text: 'IOptionsSnapshot does not reload on change.' }
    ],
    correctOptionId: 'b',
    tags: ['IOptionsSnapshot', 'IOptionsMonitor', 'configuration']
  },
  {
    id: 'nc-009',
    category: '.NET Core',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is a hosted service in .NET Core and when would you use one?',
    answer: 'A hosted service implements `IHostedService` (or extends `BackgroundService`) and runs background work alongside the main app lifecycle. Use it for background jobs, polling, scheduled tasks, or message queue consumers.',
    tags: ['IHostedService', 'BackgroundService', 'background tasks']
  },
  {
    id: 'nc-010',
    category: '.NET Core',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'Explain the .NET Generic Host and how it differs from the Web Host.',
    answer: 'The Generic Host (`IHost`) is a general-purpose host for any .NET app — console apps, workers, or web apps. The Web Host was ASP.NET-specific. Since .NET Core 3.0, the Generic Host replaced Web Host; `WebApplication.CreateBuilder` builds on top of it.',
    tags: ['Generic Host', 'IHost', 'WebHost']
  },
  {
    id: 'nc-011',
    category: '.NET Core',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is the purpose of `IServiceScopeFactory` and when would you use it?',
    answer: 'It allows creating a DI scope manually, typically inside a Singleton service or background worker that needs to resolve Scoped services without a natural HTTP request scope.',
    tags: ['IServiceScopeFactory', 'DI', 'Scoped', 'Singleton']
  },
  {
    id: 'nc-012',
    category: '.NET Core',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is the purpose of the `launchSettings.json` file in a .NET Core project?',
    answer: '`launchSettings.json` defines profiles for running and debugging the app locally (environment variables, ports, launch URLs). It is not deployed to production.',
    options: [
      { id: 'a', text: 'It configures production deployment settings.' },
      { id: 'b', text: 'It defines local run/debug profiles with environment variables and ports.' },
      { id: 'c', text: 'It replaces appsettings.json.' },
      { id: 'd', text: 'It manages NuGet packages.' }
    ],
    correctOptionId: 'b',
    tags: ['launchSettings', 'development', 'profiles']
  },

  // ══════════════════════════════════════════════════════════════════════════
  // ASP.NET APIs  (12 questions)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'api-001',
    category: 'ASP.NET APIs',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'Which HTTP method is typically used to update a resource partially in REST APIs?',
    answer: 'PATCH is used for partial updates; PUT is for full replacement.',
    options: [
      { id: 'a', text: 'PUT' },
      { id: 'b', text: 'POST' },
      { id: 'c', text: 'PATCH' },
      { id: 'd', text: 'DELETE' }
    ],
    correctOptionId: 'c',
    tags: ['REST', 'HTTP', 'PATCH', 'PUT']
  },
  {
    id: 'api-002',
    category: 'ASP.NET APIs',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What does the `[ApiController]` attribute do in ASP.NET Core?',
    answer: 'It enables automatic model validation (returns 400 on invalid model), binding source inference, and problem details error responses.',
    options: [
      { id: 'a', text: 'It registers the controller as a Singleton service.' },
      { id: 'b', text: 'It enables automatic model validation, binding inference, and problem details responses.' },
      { id: 'c', text: 'It prevents the controller from returning views.' },
      { id: 'd', text: 'It is required for routing to work.' }
    ],
    correctOptionId: 'b',
    tags: ['ApiController', 'model validation', 'ASP.NET Core']
  },
  {
    id: 'api-003',
    category: 'ASP.NET APIs',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the difference between `[FromBody]`, `[FromQuery]`, and `[FromRoute]` in ASP.NET Core?',
    answer: '`[FromBody]` binds from the request body (JSON). `[FromQuery]` binds from query string parameters. `[FromRoute]` binds from route template values.',
    tags: ['model binding', 'ASP.NET Core', 'attributes']
  },
  {
    id: 'api-004',
    category: 'ASP.NET APIs',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What are action filters in ASP.NET Core and how do they differ from middleware?',
    answer: 'Action filters run before/after controller actions and have access to action context (action name, arguments, result). Middleware runs earlier in the pipeline and has no knowledge of MVC concepts. Filters are MVC-specific; middleware is global.',
    tags: ['filters', 'middleware', 'action filters', 'ASP.NET Core']
  },
  {
    id: 'api-005',
    category: 'ASP.NET APIs',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What is the correct HTTP status code for a successful resource creation in a REST API?',
    answer: '201 Created, typically with a `Location` header pointing to the new resource.',
    options: [
      { id: 'a', text: '200 OK' },
      { id: 'b', text: '201 Created' },
      { id: 'c', text: '204 No Content' },
      { id: 'd', text: '202 Accepted' }
    ],
    correctOptionId: 'b',
    tags: ['HTTP status codes', 'REST', '201']
  },
  {
    id: 'api-006',
    category: 'ASP.NET APIs',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'How would you implement versioning in an ASP.NET Core Web API?',
    answer: 'Using the `Microsoft.AspNetCore.Mvc.Versioning` package: configure via URL segments (`/api/v1/`), query strings (`?api-version=1.0`), or headers. Decorate controllers with `[ApiVersion("1.0")]`.',
    tags: ['versioning', 'API', 'ASP.NET Core']
  },
  {
    id: 'api-007',
    category: 'ASP.NET APIs',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the purpose of `IActionResult` vs returning a concrete type in ASP.NET Core controllers?',
    answer: '`IActionResult` allows returning different HTTP responses (200, 404, 400) from one action. Returning a concrete type always returns 200 OK. Use `ActionResult<T>` to get both type safety and flexibility.',
    tags: ['IActionResult', 'ActionResult', 'controllers']
  },
  {
    id: 'api-008',
    category: 'ASP.NET APIs',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'How do you implement global exception handling in an ASP.NET Core API?',
    answer: 'Use `app.UseExceptionHandler()` middleware, a custom `IExceptionHandler` (NET 8+), or an exception filter. This centralizes error handling and returns consistent Problem Details responses (RFC 7807).',
    tags: ['exception handling', 'middleware', 'Problem Details']
  },
  {
    id: 'api-009',
    category: 'ASP.NET APIs',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is Minimal API in ASP.NET Core and how does it differ from controller-based API?',
    answer: 'Minimal API uses `app.MapGet/Post/Put/Delete()` with lambda handlers directly in `Program.cs`. It has less ceremony and better performance but less built-in support for filters and conventions compared to controllers.',
    tags: ['Minimal API', 'ASP.NET Core', 'controllers']
  },
  {
    id: 'api-010',
    category: 'ASP.NET APIs',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'How does JWT authentication work in ASP.NET Core?',
    answer: 'Client sends credentials → server issues a signed JWT token → client sends token in `Authorization: Bearer` header on each request → server validates signature, expiry, and claims using `AddJwtBearer()` middleware.',
    tags: ['JWT', 'authentication', 'Bearer token']
  },
  {
    id: 'api-011',
    category: 'ASP.NET APIs',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What is the purpose of `[Produces]` and `[Consumes]` attributes in ASP.NET Core?',
    answer: '`[Produces]` declares the response content type. `[Consumes]` declares the accepted request body content type. Both improve Swagger documentation and content negotiation.',
    options: [
      { id: 'a', text: 'They enforce security policies.' },
      { id: 'b', text: 'They declare response and request content types for documentation and negotiation.' },
      { id: 'c', text: 'They are required for JSON serialization.' },
      { id: 'd', text: 'They replace `[FromBody]`.' }
    ],
    correctOptionId: 'b',
    tags: ['Produces', 'Consumes', 'content negotiation', 'Swagger']
  },
  {
    id: 'api-012',
    category: 'ASP.NET APIs',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What does CORS stand for and why is it needed?',
    answer: 'Cross-Origin Resource Sharing. Browsers block requests from a different origin (domain/port). CORS headers tell the browser to allow those requests.',
    options: [
      { id: 'a', text: 'Cross-Origin Resource Sharing — allows browser requests from different origins.' },
      { id: 'b', text: 'Content Origin Routing System.' },
      { id: 'c', text: 'It is only needed for mobile apps.' },
      { id: 'd', text: 'It encrypts API responses.' }
    ],
    correctOptionId: 'a',
    tags: ['CORS', 'browser', 'security']
  },

  // ══════════════════════════════════════════════════════════════════════════
  // Entity Framework  (10 questions)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'ef-001',
    category: 'Entity Framework',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What command is used to apply pending EF Core migrations to the database?',
    answer: '`Update-Database` (Package Manager Console) or `dotnet ef database update` (CLI).',
    options: [
      { id: 'a', text: 'dotnet ef migrations add' },
      { id: 'b', text: 'dotnet ef database update' },
      { id: 'c', text: 'dotnet ef database create' },
      { id: 'd', text: 'dotnet ef migrations run' }
    ],
    correctOptionId: 'b',
    tags: ['EF Core', 'migrations', 'CLI']
  },
  {
    id: 'ef-002',
    category: 'Entity Framework',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is a DbContext in EF Core?',
    answer: 'A `DbContext` is the primary class for interacting with the database. It manages entity tracking, querying, and saving changes.',
    options: [
      { id: 'a', text: 'A repository for storing raw SQL queries.' },
      { id: 'b', text: 'The primary class managing entity tracking, querying, and saving changes.' },
      { id: 'c', text: 'A migration configuration file.' },
      { id: 'd', text: 'A connection string builder.' }
    ],
    correctOptionId: 'b',
    tags: ['DbContext', 'EF Core']
  },
  {
    id: 'ef-003',
    category: 'Entity Framework',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the difference between eager loading, lazy loading, and explicit loading in EF Core?',
    answer: 'Eager loading: loads related data with the main query using `.Include()`. Lazy loading: loads related data automatically when accessed (requires proxies). Explicit loading: loads related data manually using `.Load()`.',
    tags: ['EF Core', 'loading strategies', 'Include']
  },
  {
    id: 'ef-004',
    category: 'Entity Framework',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What is the N+1 query problem in EF Core and how do you fix it?',
    answer: 'N+1 happens when loading a collection triggers one query per item (N queries after the initial 1). Fix with `.Include()` (eager loading) or `.Select()` projections.',
    options: [
      { id: 'a', text: 'It only affects SQL Server.' },
      { id: 'b', text: 'Loading N related items causes N+1 queries; fixed with .Include() or projections.' },
      { id: 'c', text: 'It is caused by using async queries.' },
      { id: 'd', text: 'It is a caching issue.' }
    ],
    correctOptionId: 'b',
    tags: ['N+1', 'EF Core', 'performance', 'Include']
  },
  {
    id: 'ef-005',
    category: 'Entity Framework',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the difference between Code First and Database First approaches in EF Core?',
    answer: 'Code First: define entity classes in C# and generate the database via migrations. Database First: scaffold entity classes from an existing database using `dotnet ef dbcontext scaffold`.',
    tags: ['Code First', 'Database First', 'EF Core']
  },
  {
    id: 'ef-006',
    category: 'Entity Framework',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'How does EF Core track changes and what is the purpose of `AsNoTracking()`?',
    answer: 'EF Core tracks entity state (Added, Modified, Deleted, Unchanged) via the change tracker. `AsNoTracking()` disables tracking for read-only queries, improving performance by avoiding snapshot overhead.',
    tags: ['change tracking', 'AsNoTracking', 'EF Core', 'performance']
  },
  {
    id: 'ef-007',
    category: 'Entity Framework',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What does `SaveChanges()` do in EF Core?',
    answer: 'It persists all tracked changes (inserts, updates, deletes) to the database within a single transaction.',
    options: [
      { id: 'a', text: 'It only saves new entities, not updates.' },
      { id: 'b', text: 'It persists all tracked changes (insert/update/delete) in one transaction.' },
      { id: 'c', text: 'It creates a new migration.' },
      { id: 'd', text: 'It resets the DbContext.' }
    ],
    correctOptionId: 'b',
    tags: ['SaveChanges', 'EF Core', 'transactions']
  },
  {
    id: 'ef-008',
    category: 'Entity Framework',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What are owned entities in EF Core and when would you use them?',
    answer: 'Owned entities are types that belong to another entity and are always queried/saved with their owner. They map to the same table (by default) and model value objects in DDD without a separate primary key.',
    tags: ['owned entities', 'EF Core', 'DDD', 'value objects']
  },
  {
    id: 'ef-009',
    category: 'Entity Framework',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'How do you handle concurrency conflicts in EF Core?',
    answer: 'Use `[ConcurrencyCheck]` or `[Timestamp]` on a property. EF Core adds a WHERE clause with the original value. If no rows are affected, it throws `DbUpdateConcurrencyException`, which you catch and resolve (client wins, database wins, or merge).',
    tags: ['concurrency', 'EF Core', 'optimistic concurrency']
  },
  {
    id: 'ef-010',
    category: 'Entity Framework',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is the difference between `DbContext` per request vs `DbContext` as a Singleton?',
    answer: '`DbContext` should be Scoped (per HTTP request) because it is not thread-safe and holds state (change tracker). A Singleton `DbContext` causes race conditions and memory bloat from accumulated tracked entities.',
    tags: ['DbContext', 'Scoped', 'Singleton', 'DI']
  },

  // ══════════════════════════════════════════════════════════════════════════
  // LINQ  (8 questions)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'linq-001',
    category: 'LINQ',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'Which LINQ method returns the first element matching a condition, throwing an exception if none found?',
    answer: '`First()` throws if no match. `FirstOrDefault()` returns null instead.',
    options: [
      { id: 'a', text: 'FirstOrDefault()' },
      { id: 'b', text: 'Single()' },
      { id: 'c', text: 'First()' },
      { id: 'd', text: 'Find()' }
    ],
    correctOptionId: 'c',
    tags: ['LINQ', 'First', 'query']
  },
  {
    id: 'linq-002',
    category: 'LINQ',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is the difference between `Single()` and `First()` in LINQ?',
    answer: '`Single()` throws if there is more than one match. `First()` returns the first match regardless of how many exist.',
    options: [
      { id: 'a', text: 'They are identical.' },
      { id: 'b', text: '`Single()` throws if more than one match exists; `First()` returns the first match.' },
      { id: 'c', text: '`First()` throws if more than one match exists.' },
      { id: 'd', text: '`Single()` always returns null on no match.' }
    ],
    correctOptionId: 'b',
    tags: ['LINQ', 'Single', 'First']
  },
  {
    id: 'linq-003',
    category: 'LINQ',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is deferred execution in LINQ and why does it matter?',
    answer: 'LINQ queries are not executed when defined but when iterated (e.g., with `foreach`, `.ToList()`, `.Count()`). This allows composing queries before execution and avoids unnecessary data fetching.',
    tags: ['LINQ', 'deferred execution', 'performance']
  },
  {
    id: 'linq-004',
    category: 'LINQ',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'Which LINQ method forces immediate execution of a query?',
    answer: 'Methods like `.ToList()`, `.ToArray()`, `.ToDictionary()`, `.Count()`, and `.First()` force immediate execution.',
    options: [
      { id: 'a', text: '.Where()' },
      { id: 'b', text: '.Select()' },
      { id: 'c', text: '.ToList()' },
      { id: 'd', text: '.OrderBy()' }
    ],
    correctOptionId: 'c',
    tags: ['LINQ', 'ToList', 'immediate execution']
  },
  {
    id: 'linq-005',
    category: 'LINQ',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the difference between `Select()` and `SelectMany()` in LINQ?',
    answer: '`Select()` projects each element to one result (1-to-1). `SelectMany()` flattens a sequence of sequences into a single sequence (1-to-many). Useful for nested collections.',
    tags: ['LINQ', 'Select', 'SelectMany', 'flatten']
  },
  {
    id: 'linq-006',
    category: 'LINQ',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'How does `GroupBy()` work in LINQ and what does it return?',
    answer: '`GroupBy()` groups elements by a key and returns `IEnumerable<IGrouping<TKey, TElement>>`. Each group has a `Key` property and contains the matching elements.',
    tags: ['LINQ', 'GroupBy', 'IGrouping']
  },
  {
    id: 'linq-007',
    category: 'LINQ',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is the difference between query syntax and method syntax in LINQ?',
    answer: 'Query syntax uses SQL-like keywords (`from`, `where`, `select`). Method syntax uses lambda expressions (`.Where()`, `.Select()`). Both compile to the same IL; method syntax is more composable for complex scenarios.',
    tags: ['LINQ', 'query syntax', 'method syntax']
  },
  {
    id: 'linq-008',
    category: 'LINQ',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'How would you perform a LEFT JOIN using LINQ?',
    answer: 'Use `GroupJoin()` followed by `SelectMany()` with `DefaultIfEmpty()`: `from a in listA join b in listB on a.Id equals b.Id into grouped from b in grouped.DefaultIfEmpty() select ...`.',
    tags: ['LINQ', 'LEFT JOIN', 'GroupJoin', 'DefaultIfEmpty']
  },

  // ══════════════════════════════════════════════════════════════════════════
  // SQL Server  (10 questions)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'sql-001',
    category: 'SQL Server',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is the difference between `INNER JOIN` and `LEFT JOIN`?',
    answer: 'INNER JOIN returns only matching rows. LEFT JOIN returns all rows from the left table plus matching rows from the right (NULLs if no match).',
    options: [
      { id: 'a', text: 'INNER JOIN returns all rows; LEFT JOIN returns only matches.' },
      { id: 'b', text: 'INNER JOIN returns only matches; LEFT JOIN returns all left rows + matches.' },
      { id: 'c', text: 'They are the same.' },
      { id: 'd', text: 'LEFT JOIN only returns rows with NULLs.' }
    ],
    correctOptionId: 'b',
    tags: ['SQL', 'JOIN', 'SQL Server']
  },
  {
    id: 'sql-002',
    category: 'SQL Server',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is the difference between `WHERE` and `HAVING` in SQL?',
    answer: '`WHERE` filters rows before grouping. `HAVING` filters groups after `GROUP BY`. `HAVING` can use aggregate functions; `WHERE` cannot.',
    options: [
      { id: 'a', text: 'They are identical.' },
      { id: 'b', text: '`WHERE` filters before grouping; `HAVING` filters after GROUP BY and can use aggregates.' },
      { id: 'c', text: '`HAVING` filters individual rows.' },
      { id: 'd', text: '`WHERE` only works with JOINs.' }
    ],
    correctOptionId: 'b',
    tags: ['SQL', 'WHERE', 'HAVING', 'GROUP BY']
  },
  {
    id: 'sql-003',
    category: 'SQL Server',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is a clustered index and how does it differ from a non-clustered index?',
    answer: 'A clustered index defines the physical order of data in the table (one per table). A non-clustered index is a separate structure with pointers to the actual rows (multiple allowed per table).',
    tags: ['SQL Server', 'index', 'performance']
  },
  {
    id: 'sql-004',
    category: 'SQL Server',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What is a stored procedure and what are its advantages over ad-hoc SQL queries?',
    answer: 'A stored procedure is a precompiled set of SQL statements. Advantages: reusability, execution plan caching, reduced network traffic, and security (grant execute without exposing tables).',
    options: [
      { id: 'a', text: 'Stored procedures run slower than ad-hoc queries.' },
      { id: 'b', text: 'They are precompiled, reusable, cached, and more secure than ad-hoc SQL.' },
      { id: 'c', text: 'They cannot accept parameters.' },
      { id: 'd', text: 'They are only useful for SELECT statements.' }
    ],
    correctOptionId: 'b',
    tags: ['stored procedure', 'SQL Server', 'performance']
  },
  {
    id: 'sql-005',
    category: 'SQL Server',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What are SQL transactions and what are the ACID properties?',
    answer: 'A transaction is a unit of work that is atomic. ACID: Atomicity (all or nothing), Consistency (valid state), Isolation (concurrent transactions do not interfere), Durability (committed data persists).',
    tags: ['transactions', 'ACID', 'SQL Server']
  },
  {
    id: 'sql-006',
    category: 'SQL Server',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the difference between `DELETE`, `TRUNCATE`, and `DROP` in SQL Server?',
    answer: '`DELETE` removes specific rows (logged, can be rolled back). `TRUNCATE` removes all rows fast (minimal logging, cannot filter). `DROP` removes the entire table structure and data.',
    tags: ['DELETE', 'TRUNCATE', 'DROP', 'SQL Server']
  },
  {
    id: 'sql-007',
    category: 'SQL Server',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What is a SQL Server index covering query and why is it useful?',
    answer: 'A covering index includes all columns needed by a query, so SQL Server can answer it from the index alone without accessing the base table (reduces I/O).',
    options: [
      { id: 'a', text: 'An index that covers the entire database.' },
      { id: 'b', text: 'An index that includes all columns needed by the query, avoiding table lookups.' },
      { id: 'c', text: 'A clustered index on the primary key.' },
      { id: 'd', text: 'An index only used in covering stored procedures.' }
    ],
    correctOptionId: 'b',
    tags: ['covering index', 'SQL Server', 'performance']
  },
  {
    id: 'sql-008',
    category: 'SQL Server',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What are CTEs (Common Table Expressions) and when would you use them?',
    answer: 'A CTE is a named temporary result set defined with `WITH`. Use them to simplify complex queries, avoid subquery repetition, or write recursive queries (e.g., hierarchical data).',
    tags: ['CTE', 'WITH', 'SQL Server', 'recursive']
  },
  {
    id: 'sql-009',
    category: 'SQL Server',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What are window functions in SQL Server and give an example?',
    answer: 'Window functions perform calculations across a set of rows related to the current row without collapsing them. Example: `ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC)` to rank employees per department.',
    tags: ['window functions', 'ROW_NUMBER', 'OVER', 'SQL Server']
  },
  {
    id: 'sql-010',
    category: 'SQL Server',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is query plan caching in SQL Server and how can parameter sniffing cause problems?',
    answer: 'SQL Server caches execution plans for reuse. Parameter sniffing compiles a plan for the first parameters used. If those are atypical, the cached plan performs poorly for common parameters. Fix with `OPTION (RECOMPILE)`, `OPTIMIZE FOR`, or local variables.',
    tags: ['execution plan', 'parameter sniffing', 'SQL Server', 'performance']
  },

  // ══════════════════════════════════════════════════════════════════════════
  // Design Patterns  (12 questions)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'dp-001',
    category: 'Design Patterns',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'Which design pattern ensures only one instance of a class exists throughout the application?',
    answer: 'The Singleton pattern ensures a single instance.',
    options: [
      { id: 'a', text: 'Factory' },
      { id: 'b', text: 'Singleton' },
      { id: 'c', text: 'Observer' },
      { id: 'd', text: 'Decorator' }
    ],
    correctOptionId: 'b',
    tags: ['Singleton', 'creational', 'design patterns']
  },
  {
    id: 'dp-002',
    category: 'Design Patterns',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is the Factory Method pattern?',
    answer: 'The Factory Method defines an interface for creating an object but lets subclasses decide which class to instantiate, promoting loose coupling.',
    options: [
      { id: 'a', text: 'A method that creates exactly one instance of an object.' },
      { id: 'b', text: 'An interface for creating objects where subclasses decide which class to instantiate.' },
      { id: 'c', text: 'A method that creates a database connection.' },
      { id: 'd', text: 'It is the same as Abstract Factory.' }
    ],
    correctOptionId: 'b',
    tags: ['Factory Method', 'creational', 'design patterns']
  },
  {
    id: 'dp-003',
    category: 'Design Patterns',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'Explain the Repository pattern and its benefits in .NET applications.',
    answer: 'The Repository pattern abstracts data access behind an interface, decoupling business logic from the data layer. Benefits: easier testing (mock repositories), swappable data sources, and centralized query logic.',
    tags: ['Repository', 'design patterns', 'DDD']
  },
  {
    id: 'dp-004',
    category: 'Design Patterns',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the difference between the Repository pattern and the Unit of Work pattern?',
    answer: 'Repository abstracts data access per aggregate/entity. Unit of Work tracks all changes across multiple repositories and commits them in a single transaction. EF Core\'s `DbContext` implements both.',
    tags: ['Repository', 'Unit of Work', 'EF Core', 'DDD']
  },
  {
    id: 'dp-005',
    category: 'Design Patterns',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What problem does the Decorator pattern solve?',
    answer: 'It adds behavior to an object dynamically without modifying its class, as an alternative to subclassing.',
    options: [
      { id: 'a', text: 'It ensures a single instance of a class.' },
      { id: 'b', text: 'It adds behavior dynamically without modifying the original class.' },
      { id: 'c', text: 'It defines a family of algorithms.' },
      { id: 'd', text: 'It provides a simplified interface to a complex system.' }
    ],
    correctOptionId: 'b',
    tags: ['Decorator', 'structural', 'design patterns']
  },
  {
    id: 'dp-006',
    category: 'Design Patterns',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the Observer pattern and how is it used in .NET?',
    answer: 'Observer defines a one-to-many relationship where dependents (observers) are notified when the subject changes. In .NET: events/delegates, `IObservable<T>`/`IObserver<T>`, and RxJS/Reactive Extensions.',
    tags: ['Observer', 'events', 'IObservable', 'design patterns']
  },
  {
    id: 'dp-007',
    category: 'Design Patterns',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the Strategy pattern and give a practical example in .NET?',
    answer: 'Strategy defines a family of algorithms, encapsulates each, and makes them interchangeable. Example: sorting strategies, payment processors, or export formats — inject the desired strategy via DI.',
    tags: ['Strategy', 'behavioral', 'design patterns']
  },
  {
    id: 'dp-008',
    category: 'Design Patterns',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What is the Facade pattern?',
    answer: 'The Facade pattern provides a simplified interface to a complex subsystem, hiding internal complexity from the caller.',
    options: [
      { id: 'a', text: 'It is the same as the Proxy pattern.' },
      { id: 'b', text: 'It provides a simplified interface to a complex subsystem.' },
      { id: 'c', text: 'It adds behavior without modifying original classes.' },
      { id: 'd', text: 'It ensures a class has only one instance.' }
    ],
    correctOptionId: 'b',
    tags: ['Facade', 'structural', 'design patterns']
  },
  {
    id: 'dp-009',
    category: 'Design Patterns',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is the CQRS pattern and when would you use it?',
    answer: 'CQRS (Command Query Responsibility Segregation) separates read (query) and write (command) models. Use it when read and write workloads have different scalability/complexity needs, often paired with Event Sourcing.',
    tags: ['CQRS', 'architecture', 'advanced']
  },
  {
    id: 'dp-010',
    category: 'Design Patterns',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is the Mediator pattern and how does MediatR implement it in .NET?',
    answer: 'Mediator reduces direct dependencies between components by routing communications through a mediator. MediatR dispatches Commands and Queries to their handlers via `IMediator.Send()`, decoupling controllers from business logic.',
    tags: ['Mediator', 'MediatR', 'CQRS', 'design patterns']
  },
  {
    id: 'dp-011',
    category: 'Design Patterns',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is the difference between Abstract Factory and Factory Method patterns?',
    answer: 'Factory Method uses inheritance — subclasses override a method to create one product. Abstract Factory uses composition — an object creates a family of related products. Abstract Factory is a higher-level pattern.',
    tags: ['Abstract Factory', 'Factory Method', 'creational']
  },
  {
    id: 'dp-012',
    category: 'Design Patterns',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What are the SOLID principles? Briefly explain each.',
    answer: 'S: Single Responsibility — one reason to change. O: Open/Closed — open for extension, closed for modification. L: Liskov Substitution — subtypes must replace base types. I: Interface Segregation — small, specific interfaces. D: Dependency Inversion — depend on abstractions, not concretions.',
    tags: ['SOLID', 'OOP', 'design principles']
  },

  // ══════════════════════════════════════════════════════════════════════════
  // Microservices  (10 questions)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'ms-001',
    category: 'Microservices',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is a microservice architecture?',
    answer: 'An architectural style where an application is composed of small, independently deployable services, each responsible for a specific business capability and communicating via APIs.',
    options: [
      { id: 'a', text: 'A single large application with multiple modules.' },
      { id: 'b', text: 'Small, independently deployable services each owning a specific business capability.' },
      { id: 'c', text: 'A database architecture pattern.' },
      { id: 'd', text: 'A design pattern for UI components.' }
    ],
    correctOptionId: 'b',
    tags: ['microservices', 'architecture']
  },
  {
    id: 'ms-002',
    category: 'Microservices',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is an API Gateway and what role does it play in a microservices architecture?',
    answer: 'An API Gateway is a single entry point for all clients. It handles routing, authentication, rate limiting, load balancing, and response aggregation, reducing coupling between clients and services.',
    tags: ['API Gateway', 'microservices', 'architecture']
  },
  {
    id: 'ms-003',
    category: 'Microservices',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the difference between synchronous (REST/gRPC) and asynchronous (message broker) communication in microservices?',
    answer: 'Synchronous: caller waits for response (tighter coupling, simpler). Asynchronous: services communicate via messages (looser coupling, higher resilience, eventual consistency). Use async for long operations, event-driven workflows.',
    tags: ['microservices', 'gRPC', 'REST', 'messaging', 'async']
  },
  {
    id: 'ms-004',
    category: 'Microservices',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What is the Circuit Breaker pattern in microservices?',
    answer: 'It prevents cascading failures by stopping requests to a failing service after a threshold and allowing recovery time before retrying.',
    options: [
      { id: 'a', text: 'A pattern for encrypting service-to-service communication.' },
      { id: 'b', text: 'Stops requests to a failing service after a threshold and allows recovery time.' },
      { id: 'c', text: 'A load-balancing algorithm.' },
      { id: 'd', text: 'A database retry mechanism.' }
    ],
    correctOptionId: 'b',
    tags: ['Circuit Breaker', 'resilience', 'Polly', 'microservices']
  },
  {
    id: 'ms-005',
    category: 'Microservices',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the Strangler Fig pattern and when is it used?',
    answer: 'It gradually replaces a monolith by routing new features to microservices while old ones still exist. Over time the monolith "strangles" until fully replaced. Low risk migration strategy.',
    tags: ['Strangler Fig', 'migration', 'monolith', 'microservices']
  },
  {
    id: 'ms-006',
    category: 'Microservices',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'How do you handle distributed transactions in microservices?',
    answer: 'Using the Saga pattern: either choreography (services emit events) or orchestration (a central coordinator directs steps). Avoids two-phase commit by using compensating transactions on failure.',
    tags: ['Saga', 'distributed transactions', 'microservices']
  },
  {
    id: 'ms-007',
    category: 'Microservices',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is service mesh and what problems does it solve in microservices?',
    answer: 'A service mesh (e.g., Istio, Linkerd) manages service-to-service communication via sidecar proxies. It handles mTLS, observability (tracing, metrics), load balancing, and retries without changing application code.',
    tags: ['service mesh', 'Istio', 'sidecar', 'microservices']
  },
  {
    id: 'ms-008',
    category: 'Microservices',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is the difference between orchestration and choreography in microservices?',
    answer: 'Orchestration: a central coordinator (orchestrator) directs each service step-by-step. Choreography: each service reacts to events and triggers the next step independently. Choreography is more decoupled; orchestration is easier to trace.',
    tags: ['orchestration', 'choreography', 'Saga', 'microservices']
  },
  {
    id: 'ms-009',
    category: 'Microservices',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What does "Database per Service" mean in microservices?',
    answer: 'Each microservice owns its own database schema/instance. No service accesses another\'s database directly — data sharing happens via APIs or events.',
    options: [
      { id: 'a', text: 'All services share one central database.' },
      { id: 'b', text: 'Each service owns its own database; no direct cross-service DB access.' },
      { id: 'c', text: 'Each service creates a database per request.' },
      { id: 'd', text: 'Database is optional in microservices.' }
    ],
    correctOptionId: 'b',
    tags: ['Database per Service', 'microservices', 'data isolation']
  },
  {
    id: 'ms-010',
    category: 'Microservices',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the role of a health check endpoint in a microservice?',
    answer: 'Health check endpoints (`/health`, `/ready`) let orchestrators (Kubernetes, load balancers) verify if a service is alive and ready to serve traffic. ASP.NET Core provides built-in health check middleware.',
    tags: ['health check', 'Kubernetes', 'ASP.NET Core', 'microservices']
  },

  // ══════════════════════════════════════════════════════════════════════════
  // Docker  (8 questions)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'docker-001',
    category: 'Docker',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is the purpose of a `Dockerfile`?',
    answer: 'A Dockerfile is a script with instructions to build a Docker image.',
    options: [
      { id: 'a', text: 'It runs multiple containers simultaneously.' },
      { id: 'b', text: 'It defines environment variables for the OS.' },
      { id: 'c', text: 'It contains instructions to build a Docker image.' },
      { id: 'd', text: 'It manages Docker networking.' }
    ],
    correctOptionId: 'c',
    tags: ['Docker', 'Dockerfile', 'containers']
  },
  {
    id: 'docker-002',
    category: 'Docker',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is the difference between a Docker image and a Docker container?',
    answer: 'An image is a read-only template. A container is a running instance of an image.',
    options: [
      { id: 'a', text: 'They are the same thing.' },
      { id: 'b', text: 'An image is a read-only template; a container is a running instance of it.' },
      { id: 'c', text: 'A container is a read-only template; an image is a running instance.' },
      { id: 'd', text: 'Images are only used in production.' }
    ],
    correctOptionId: 'b',
    tags: ['Docker', 'image', 'container']
  },
  {
    id: 'docker-003',
    category: 'Docker',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the difference between `COPY` and `ADD` in a Dockerfile?',
    answer: '`COPY` copies local files/directories into the image. `ADD` does the same but also supports URL sources and auto-extracts tar archives. Prefer `COPY` for clarity unless you need `ADD` features.',
    tags: ['Docker', 'Dockerfile', 'COPY', 'ADD']
  },
  {
    id: 'docker-004',
    category: 'Docker',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is a multi-stage Docker build and why is it important for .NET apps?',
    answer: 'Multi-stage builds use multiple FROM instructions. For .NET: stage 1 uses the SDK image to build/publish; stage 2 uses the smaller runtime image to run. This produces lean production images without SDK overhead.',
    tags: ['multi-stage build', 'Docker', '.NET', 'image size']
  },
  {
    id: 'docker-005',
    category: 'Docker',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What does `docker-compose` do?',
    answer: '`docker-compose` defines and runs multi-container applications using a `docker-compose.yml` file, handling networking and service dependencies.',
    options: [
      { id: 'a', text: 'It builds Docker images from source code.' },
      { id: 'b', text: 'It defines and runs multi-container applications with networking and dependencies.' },
      { id: 'c', text: 'It replaces Kubernetes.' },
      { id: 'd', text: 'It manages Docker registries.' }
    ],
    correctOptionId: 'b',
    tags: ['docker-compose', 'Docker', 'multi-container']
  },
  {
    id: 'docker-006',
    category: 'Docker',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What are Docker volumes and when would you use them?',
    answer: 'Volumes are persistent storage managed by Docker, outside the container filesystem. Use them to persist database data, share files between containers, or mount configuration files without rebuilding images.',
    tags: ['Docker', 'volumes', 'persistence']
  },
  {
    id: 'docker-007',
    category: 'Docker',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is the `ENTRYPOINT` vs `CMD` instruction in a Dockerfile?',
    answer: '`ENTRYPOINT` sets the fixed executable that always runs. `CMD` provides default arguments that can be overridden at `docker run`. If both are set, `CMD` becomes arguments to `ENTRYPOINT`.',
    tags: ['ENTRYPOINT', 'CMD', 'Dockerfile', 'Docker']
  },
  {
    id: 'docker-008',
    category: 'Docker',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'How would you secure secrets (connection strings, API keys) in a Docker container?',
    answer: 'Never bake secrets into images. Use environment variables (basic), Docker secrets (Swarm), Kubernetes Secrets, or a secrets manager (Azure Key Vault, AWS Secrets Manager). Mount secrets as files or inject at runtime.',
    tags: ['Docker', 'secrets', 'security', 'Key Vault']
  },

  // ══════════════════════════════════════════════════════════════════════════
  // Azure  (10 questions)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'azure-001',
    category: 'Azure',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'Which Azure service is used to host web applications and APIs as a PaaS solution?',
    answer: 'Azure App Service is the PaaS offering for hosting web apps and APIs.',
    options: [
      { id: 'a', text: 'Azure Virtual Machines' },
      { id: 'b', text: 'Azure App Service' },
      { id: 'c', text: 'Azure Functions' },
      { id: 'd', text: 'Azure Kubernetes Service' }
    ],
    correctOptionId: 'b',
    tags: ['Azure', 'App Service', 'PaaS']
  },
  {
    id: 'azure-002',
    category: 'Azure',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is the difference between IaaS, PaaS, and SaaS in Azure?',
    answer: 'IaaS: you manage OS and up (VMs). PaaS: you manage app and data; Azure manages infrastructure (App Service). SaaS: fully managed software (Office 365).',
    options: [
      { id: 'a', text: 'They are the same service tiers.' },
      { id: 'b', text: 'IaaS = VMs (manage OS+); PaaS = manage app only; SaaS = fully managed software.' },
      { id: 'c', text: 'SaaS gives more control than IaaS.' },
      { id: 'd', text: 'PaaS requires managing the OS.' }
    ],
    correctOptionId: 'b',
    tags: ['IaaS', 'PaaS', 'SaaS', 'Azure']
  },
  {
    id: 'azure-003',
    category: 'Azure',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is Azure Service Bus and when would you use it over Azure Storage Queues?',
    answer: 'Azure Service Bus is an enterprise messaging broker supporting topics, subscriptions, sessions, and dead-letter queues. Use it for complex routing, pub/sub, or ordered delivery. Storage Queues are simpler and cheaper for basic decoupling.',
    tags: ['Azure', 'Service Bus', 'messaging']
  },
  {
    id: 'azure-004',
    category: 'Azure',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is Azure Key Vault and how do you integrate it with an ASP.NET Core app?',
    answer: 'Azure Key Vault stores secrets, keys, and certificates securely. In ASP.NET Core: use `builder.Configuration.AddAzureKeyVault()` (Microsoft.Extensions.Configuration.AzureKeyVault). Authenticate with Managed Identity for zero-credential access.',
    tags: ['Azure Key Vault', 'secrets', 'Managed Identity', 'ASP.NET Core']
  },
  {
    id: 'azure-005',
    category: 'Azure',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What is Azure Managed Identity and why is it preferred over connection strings?',
    answer: 'Managed Identity gives Azure resources an automatic AAD identity, eliminating the need to store credentials in code or config. Resources authenticate to other Azure services (Key Vault, SQL, Storage) without secrets.',
    options: [
      { id: 'a', text: 'It is a way to rotate database passwords.' },
      { id: 'b', text: 'It provides automatic AAD identity to Azure resources, eliminating stored credentials.' },
      { id: 'c', text: 'It is only available for VMs.' },
      { id: 'd', text: 'It replaces JWT authentication.' }
    ],
    correctOptionId: 'b',
    tags: ['Managed Identity', 'Azure', 'security', 'AAD']
  },
  {
    id: 'azure-006',
    category: 'Azure',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is Azure Functions and when would you choose it over Azure App Service?',
    answer: 'Azure Functions is a serverless compute service — run code on demand in response to triggers (HTTP, timer, queue, event). Choose it for event-driven, short-lived tasks. App Service is better for long-running web apps with consistent traffic.',
    tags: ['Azure Functions', 'serverless', 'App Service']
  },
  {
    id: 'azure-007',
    category: 'Azure',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is Azure Blob Storage and what are the three access tiers?',
    answer: 'Blob Storage stores unstructured data (files, images, backups). Tiers: Hot (frequent access, higher storage cost), Cool (infrequent access, lower cost), Archive (rare access, cheapest but high retrieval latency).',
    tags: ['Azure Blob Storage', 'storage tiers', 'Azure']
  },
  {
    id: 'azure-008',
    category: 'Azure',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is Azure API Management (APIM) and what problems does it solve?',
    answer: 'APIM is a gateway layer for APIs providing authentication, rate limiting, caching, transformation, versioning, and analytics. It decouples API consumers from backend services and centralizes cross-cutting concerns.',
    tags: ['APIM', 'API Management', 'Azure', 'gateway']
  },
  {
    id: 'azure-009',
    category: 'Azure',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is the difference between Azure Kubernetes Service (AKS) and Azure Container Instances (ACI)?',
    answer: 'AKS is a fully managed Kubernetes cluster for long-running, scalable containerized apps with orchestration. ACI runs containers on-demand without cluster management, ideal for quick burst workloads or batch jobs.',
    tags: ['AKS', 'ACI', 'containers', 'Kubernetes', 'Azure']
  },
  {
    id: 'azure-010',
    category: 'Azure',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is Azure Application Insights and how do you integrate it in a .NET app?',
    answer: 'Application Insights is an APM (Application Performance Monitoring) service. Add `Microsoft.ApplicationInsights.AspNetCore` NuGet, call `builder.Services.AddApplicationInsightsTelemetry()`, and set the instrumentation key. It tracks requests, dependencies, exceptions, and custom events.',
    tags: ['Application Insights', 'APM', 'monitoring', 'Azure']
  },

  // ══════════════════════════════════════════════════════════════════════════
  // Testing  (10 questions)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'test-001',
    category: 'Testing',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is the purpose of a mock in unit testing?',
    answer: 'A mock replaces a real dependency with a controlled substitute to isolate the unit under test.',
    options: [
      { id: 'a', text: 'To test the database directly.' },
      { id: 'b', text: 'To replace real dependencies with controlled substitutes.' },
      { id: 'c', text: 'To generate test data automatically.' },
      { id: 'd', text: 'To run tests in parallel.' }
    ],
    correctOptionId: 'b',
    tags: ['unit testing', 'mock', 'testing']
  },
  {
    id: 'test-002',
    category: 'Testing',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is the difference between a unit test, integration test, and end-to-end test?',
    answer: 'Unit: tests one class/function in isolation. Integration: tests multiple components together (e.g., service + DB). E2E: tests the full application flow from UI to database.',
    options: [
      { id: 'a', text: 'They are all the same kind of test.' },
      { id: 'b', text: 'Unit = isolated; Integration = multiple components; E2E = full app flow.' },
      { id: 'c', text: 'Integration tests are faster than unit tests.' },
      { id: 'd', text: 'E2E tests do not involve a real browser.' }
    ],
    correctOptionId: 'b',
    tags: ['unit test', 'integration test', 'E2E', 'testing']
  },
  {
    id: 'test-003',
    category: 'Testing',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the AAA pattern in unit testing?',
    answer: 'Arrange: set up the test data and dependencies. Act: execute the method under test. Assert: verify the expected outcome. It makes tests readable and consistent.',
    tags: ['AAA', 'unit testing', 'xUnit']
  },
  {
    id: 'test-004',
    category: 'Testing',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the difference between a mock, stub, and fake in testing?',
    answer: 'Stub: returns hardcoded data, no behavior verification. Mock: verifies interactions (was method called? with what args?). Fake: a working lightweight implementation (e.g., in-memory database).',
    tags: ['mock', 'stub', 'fake', 'testing']
  },
  {
    id: 'test-005',
    category: 'Testing',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What testing framework is most commonly used with .NET?',
    answer: 'xUnit is the recommended modern testing framework for .NET. NUnit and MSTest are also used.',
    options: [
      { id: 'a', text: 'Jest' },
      { id: 'b', text: 'xUnit (NUnit and MSTest also available)' },
      { id: 'c', text: 'Mocha' },
      { id: 'd', text: 'Jasmine' }
    ],
    correctOptionId: 'b',
    tags: ['xUnit', 'NUnit', 'MSTest', 'testing', '.NET']
  },
  {
    id: 'test-006',
    category: 'Testing',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'How do you test an ASP.NET Core API endpoint without running a real server?',
    answer: 'Use `WebApplicationFactory<T>` from `Microsoft.AspNetCore.Mvc.Testing` to create an in-memory test server. Inject it into tests to send HTTP requests and verify responses without network overhead.',
    tags: ['WebApplicationFactory', 'integration testing', 'ASP.NET Core']
  },
  {
    id: 'test-007',
    category: 'Testing',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is Moq and how do you use it to mock a service in .NET?',
    answer: 'Moq is a popular mocking library. Create a mock: `var mock = new Mock<IMyService>()`. Set up behavior: `mock.Setup(x => x.GetData()).Returns(value)`. Pass `mock.Object` to the class under test. Verify: `mock.Verify(x => x.GetData(), Times.Once())`.',
    tags: ['Moq', 'mocking', 'unit testing', '.NET']
  },
  {
    id: 'test-008',
    category: 'Testing',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is test-driven development (TDD) and what are its benefits?',
    answer: 'TDD: write a failing test first, write minimal code to pass it, then refactor (Red-Green-Refactor). Benefits: forces good design, provides a safety net for refactoring, and produces inherently testable code.',
    tags: ['TDD', 'Red-Green-Refactor', 'unit testing']
  },
  {
    id: 'test-009',
    category: 'Testing',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is FluentAssertions and why might you prefer it over default xUnit assertions?',
    answer: 'FluentAssertions provides a natural-language assertion API: `result.Should().Be(42)`, `list.Should().HaveCount(3)`. It produces clearer failure messages and is more readable than `Assert.Equal(42, result)`.',
    tags: ['FluentAssertions', 'xUnit', 'assertions', 'testing']
  },
  {
    id: 'test-010',
    category: 'Testing',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'How do you test code that depends on the current date/time in .NET?',
    answer: 'Inject `IDateTimeProvider` or use `TimeProvider` (built-in in .NET 8+) instead of calling `DateTime.Now` directly. This allows tests to inject a fixed time and avoid flaky time-dependent assertions.',
    tags: ['DateTime', 'testability', 'TimeProvider', 'unit testing']
  },

  // ══════════════════════════════════════════════════════════════════════════
  // Architecture  (10 questions)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'arch-001',
    category: 'Architecture',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What is the difference between monolithic and microservices architecture?',
    answer: 'Monolithic: all components in one deployable unit (simpler to start, harder to scale independently). Microservices: independent services per capability (scalable, complex to operate).',
    options: [
      { id: 'a', text: 'Monolithic is always better than microservices.' },
      { id: 'b', text: 'Monolithic = one unit; Microservices = independent services per capability.' },
      { id: 'c', text: 'Microservices cannot use databases.' },
      { id: 'd', text: 'Monolithic apps cannot use APIs.' }
    ],
    correctOptionId: 'b',
    tags: ['monolith', 'microservices', 'architecture']
  },
  {
    id: 'arch-002',
    category: 'Architecture',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is Clean Architecture and how does it differ from traditional layered architecture?',
    answer: 'Clean Architecture organizes code around the domain (entities, use cases) with dependencies pointing inward. Infrastructure and UI are outer layers. Unlike traditional N-Tier, business logic has no dependency on frameworks or databases.',
    tags: ['Clean Architecture', 'DDD', 'layered']
  },
  {
    id: 'arch-003',
    category: 'Architecture',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is Domain-Driven Design (DDD) and what are its core building blocks?',
    answer: 'DDD aligns software with the business domain. Building blocks: Entities (identity), Value Objects (immutable, no identity), Aggregates (consistency boundary), Repositories (data access), Domain Services (stateless domain logic), Domain Events.',
    tags: ['DDD', 'Entities', 'Value Objects', 'Aggregates']
  },
  {
    id: 'arch-004',
    category: 'Architecture',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What is the purpose of the Application layer in Clean Architecture?',
    answer: 'The Application layer orchestrates use cases. It contains business rules that are application-specific (not domain rules), coordinates domain objects, and defines interfaces that infrastructure implements.',
    options: [
      { id: 'a', text: 'It directly accesses the database.' },
      { id: 'b', text: 'It orchestrates use cases and coordinates domain objects.' },
      { id: 'c', text: 'It contains UI logic.' },
      { id: 'd', text: 'It is identical to the domain layer.' }
    ],
    correctOptionId: 'b',
    tags: ['Clean Architecture', 'Application layer', 'use cases']
  },
  {
    id: 'arch-005',
    category: 'Architecture',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is eventual consistency and when is it acceptable?',
    answer: 'Eventual consistency means a distributed system will become consistent over time, but not immediately. Acceptable for high-availability scenarios (social media likes, analytics) where immediate consistency is not critical.',
    tags: ['eventual consistency', 'distributed systems', 'CAP theorem']
  },
  {
    id: 'arch-006',
    category: 'Architecture',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'Explain Event Sourcing and its trade-offs.',
    answer: 'Event Sourcing stores state as a sequence of events instead of current state. Benefits: full audit log, temporal queries, easy event replay. Trade-offs: complexity, eventual consistency, large event stores over time.',
    tags: ['Event Sourcing', 'architecture', 'advanced']
  },
  {
    id: 'arch-007',
    category: 'Architecture',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is the CAP theorem and how does it affect distributed system design?',
    answer: 'CAP: a distributed system can guarantee at most 2 of: Consistency (all nodes see same data), Availability (every request gets a response), Partition Tolerance (system works despite network failures). In practice, choose CP (SQL) or AP (NoSQL) based on requirements.',
    tags: ['CAP theorem', 'distributed systems', 'consistency', 'availability']
  },
  {
    id: 'arch-008',
    category: 'Architecture',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is the Outbox Pattern and how does it solve dual-write problems?',
    answer: 'The dual-write problem: saving to DB and publishing an event are not atomic. The Outbox Pattern saves events to an outbox table in the same DB transaction, then a background process publishes them to the message broker, ensuring consistency.',
    tags: ['Outbox Pattern', 'dual-write', 'messaging', 'microservices']
  },
  {
    id: 'arch-009',
    category: 'Architecture',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What does "separation of concerns" mean in software architecture?',
    answer: 'Each module or layer should have one well-defined responsibility. UI handles presentation, business layer handles logic, data layer handles persistence — changes in one do not cascade to others.',
    options: [
      { id: 'a', text: 'Splitting code into as many files as possible.' },
      { id: 'b', text: 'Each module has one well-defined responsibility; changes are localized.' },
      { id: 'c', text: 'Using multiple databases.' },
      { id: 'd', text: 'Running services on separate servers.' }
    ],
    correctOptionId: 'b',
    tags: ['separation of concerns', 'architecture', 'OOP']
  },
  {
    id: 'arch-010',
    category: 'Architecture',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is the difference between horizontal and vertical scaling?',
    answer: 'Vertical scaling (scale up): add more resources to one server (CPU, RAM). Horizontal scaling (scale out): add more servers/instances. Horizontal is more resilient and cost-effective at scale but requires stateless services.',
    tags: ['scaling', 'horizontal', 'vertical', 'architecture']
  },

  // ══════════════════════════════════════════════════════════════════════════
  // Angular + .NET  (10 questions)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'ang-001',
    category: 'Angular + .NET',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'How do you configure CORS in an ASP.NET Core API to allow requests from an Angular frontend?',
    answer: 'Register a CORS policy in `Program.cs` using `builder.Services.AddCors()` and apply it with `app.UseCors()`, specifying the Angular dev server origin.',
    options: [
      { id: 'a', text: 'Add `Access-Control-Allow-Origin` header in each controller.' },
      { id: 'b', text: 'Use `builder.Services.AddCors()` and `app.UseCors()` in Program.cs.' },
      { id: 'c', text: 'Disable CORS in the browser.' },
      { id: 'd', text: 'Use `[Authorize]` attribute on controllers.' }
    ],
    correctOptionId: 'b',
    tags: ['CORS', 'ASP.NET Core', 'Angular']
  },
  {
    id: 'ang-002',
    category: 'Angular + .NET',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    question: 'What Angular service is used to make HTTP requests to a .NET API?',
    answer: '`HttpClient` from `@angular/common/http` is used to make HTTP requests.',
    options: [
      { id: 'a', text: 'HttpService' },
      { id: 'b', text: 'HttpClient from @angular/common/http' },
      { id: 'c', text: 'FetchService' },
      { id: 'd', text: 'RequestModule' }
    ],
    correctOptionId: 'b',
    tags: ['HttpClient', 'Angular', 'HTTP']
  },
  {
    id: 'ang-003',
    category: 'Angular + .NET',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is the recommended way to call an ASP.NET Core API from Angular and handle errors globally?',
    answer: 'Use Angular\'s `HttpClient` with an `HttpInterceptor` for global error handling. The interceptor can catch HTTP errors, log them, show notifications, and redirect on 401/403 responses.',
    tags: ['HttpClient', 'interceptor', 'Angular', 'ASP.NET Core']
  },
  {
    id: 'ang-004',
    category: 'Angular + .NET',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'How do you handle JWT authentication between an Angular SPA and an ASP.NET Core API?',
    answer: 'Store the JWT in memory or `localStorage` after login. Attach it in an `HttpInterceptor` as `Authorization: Bearer <token>`. The ASP.NET Core API validates it with `AddJwtBearer()`. Refresh tokens via a silent refresh flow.',
    tags: ['JWT', 'Angular', 'ASP.NET Core', 'authentication', 'interceptor']
  },
  {
    id: 'ang-005',
    category: 'Angular + .NET',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What is the Angular proxy configuration used for during development?',
    answer: 'The proxy config (`proxy.conf.json`) forwards Angular dev server requests to the .NET API, avoiding CORS issues during development.',
    options: [
      { id: 'a', text: 'It speeds up Angular builds.' },
      { id: 'b', text: 'It forwards dev server requests to the .NET API, avoiding CORS issues locally.' },
      { id: 'c', text: 'It minifies Angular bundles.' },
      { id: 'd', text: 'It is required for production deployments.' }
    ],
    correctOptionId: 'b',
    tags: ['proxy', 'Angular', 'CORS', 'development']
  },
  {
    id: 'ang-006',
    category: 'Angular + .NET',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'How would you share TypeScript models/interfaces between an Angular frontend and a .NET API?',
    answer: 'Options: manually maintain matching interfaces; use NSwag or Swagger Codegen to auto-generate Angular TypeScript clients from the .NET Swagger/OpenAPI spec; or use a shared npm package for contracts.',
    tags: ['NSwag', 'TypeScript', 'OpenAPI', 'Angular', 'code generation']
  },
  {
    id: 'ang-007',
    category: 'Angular + .NET',
    difficulty: 'Intermediate',
    type: 'open-question',
    question: 'What is SignalR and how does it integrate with Angular?',
    answer: 'SignalR is a library for real-time bidirectional communication between .NET server and clients. In Angular, install `@microsoft/signalr`, create a `HubConnection`, and subscribe to server-pushed events for live updates (notifications, chat).',
    tags: ['SignalR', 'real-time', 'Angular', 'WebSockets']
  },
  {
    id: 'ang-008',
    category: 'Angular + .NET',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'How do you deploy an Angular SPA with an ASP.NET Core API in production?',
    answer: 'Options: 1) Serve Angular from ASP.NET Core (SPA middleware or static files in wwwroot). 2) Deploy separately — Angular to CDN (Azure Static Web Apps, Blob + CDN), API to App Service/AKS. Option 2 is preferred for scalability.',
    tags: ['deployment', 'Angular', 'ASP.NET Core', 'Azure', 'production']
  },
  {
    id: 'ang-009',
    category: 'Angular + .NET',
    difficulty: 'Advanced',
    type: 'open-question',
    question: 'What is the BFF (Backend for Frontend) pattern and when would you use it with Angular?',
    answer: 'BFF is a dedicated API layer per frontend type (web, mobile). It aggregates backend services and shapes responses for the specific client. Useful to avoid over-fetching, handle auth per frontend, and simplify Angular service calls.',
    tags: ['BFF', 'Backend for Frontend', 'Angular', 'microservices']
  },
  {
    id: 'ang-010',
    category: 'Angular + .NET',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    question: 'What HTTP status code should an ASP.NET Core API return when Angular sends an unauthenticated request?',
    answer: '401 Unauthorized — the request lacks valid authentication. 403 Forbidden is returned when authenticated but not authorized.',
    options: [
      { id: 'a', text: '400 Bad Request' },
      { id: 'b', text: '404 Not Found' },
      { id: 'c', text: '401 Unauthorized' },
      { id: 'd', text: '500 Internal Server Error' }
    ],
    correctOptionId: 'c',
    tags: ['HTTP status codes', '401', '403', 'authentication', 'Angular']
  }
];
