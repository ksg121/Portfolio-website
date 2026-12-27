"""Reviewed practice questions. Keys never appear in generation responses."""
BANK = {
    "Python": {
        "beginner": [
            ("Lists", "Which type is mutable?", "list", "tuple", "str", "int", "Lists support in-place changes."),
            ("Variables", "What keyword defines a function?", "def", "func", "function", "lambda", "def introduces a named function definition."),
            ("Collections", "Which type stores unique elements?", "set", "list", "tuple", "str", "A set contains distinct hashable elements."),
        ],
        "intermediate": [
            ("Generators", "Which keyword suspends a generator and returns a value?", "yield", "return", "break", "pass", "yield suspends execution, preserving the generator state."),
            ("Exceptions", "Which clause runs whether or not an exception occurs?", "finally", "except", "else", "raise", "finally executes during normal exit or exception propagation."),
            ("Collections", "Which dictionary method returns a default for an absent key?", "get", "items", "keys", "popitem", "dict.get accepts a default without raising KeyError."),
        ],
        "advanced": [
            ("Concurrency", "What primitive protects a critical section between threads?", "lock", "iterator", "decorator", "generator", "A lock coordinates exclusive access to shared state."),
            ("Context managers", "Which special method is called when a with block exits?", "__exit__", "__enter__", "__new__", "__iter__", "__exit__ handles cleanup and receives exception details."),
            ("Asynchronous programming", "Which keyword pauses a coroutine until an awaitable completes?", "await", "yield", "raise", "global", "await suspends the coroutine without blocking the event loop."),
        ],
    },
    "JavaScript": {
        "beginner": [
            ("Declarations", "Which keyword declares a block-scoped binding that can be reassigned?", "let", "const", "var", "static", "let is block-scoped and supports reassignment."),
            ("Arrays", "Which array method appends an item?", "push", "shift", "pop", "slice", "push adds elements at the end."),
            ("Equality", "Which operator checks strict equality?", "===", "==", "=", "!=", "Strict equality avoids type coercion."),
        ],
        "intermediate": [
            ("Arrays", "Which array method produces one new element for each input element?", "map", "filter", "find", "some", "map transforms elements into a new array."),
            ("Promises", "Which Promise method waits for all promises to fulfill or rejects on the first rejection?", "Promise.all", "Promise.race", "Promise.any", "Promise.resolve", "Promise.all combines required asynchronous results."),
            ("Closures", "What is a function retaining access to its lexical environment called?", "closure", "prototype", "iterator", "module", "A closure retains access to variables from its lexical scope."),
        ],
        "advanced": [
            ("Event loop", "Which queue handles fulfilled Promise reactions before the next task?", "microtask queue", "task queue", "render queue", "network queue", "Microtasks drain before the next task."),
            ("Objects", "Which method creates a shallow frozen object?", "Object.freeze", "Object.keys", "Object.assign", "Object.values", "Object.freeze prevents direct changes to own properties."),
            ("Concurrency", "Which API is used to cancel a fetch request?", "AbortController", "MutationObserver", "EventSource", "IntersectionObserver", "AbortController supplies an abort signal to fetch."),
        ],
    },
    "React": {
        "beginner": [
            ("State", "Which hook adds local state to a function component?", "useState", "useEffect", "useRef", "useMemo", "useState returns state and a setter."),
            ("Lists", "What prop identifies items across list renders?", "key", "className", "ref", "style", "Stable keys identify sibling elements across renders."),
            ("Components", "What carries data from a parent component to a child?", "props", "selectors", "events", "routes", "Props are read-only inputs to components."),
        ],
        "intermediate": [
            ("Effects", "Which hook synchronizes a component with an external system?", "useEffect", "useState", "useId", "useReducer", "Effects manage external synchronization after rendering."),
            ("Refs", "Which hook retains a mutable value without triggering rendering?", "useRef", "useState", "useReducer", "useContext", "A ref stores mutable values across renders."),
            ("State", "Which hook is suitable for consolidating complex state transitions?", "useReducer", "useId", "useLayoutEffect", "useRef", "A reducer calculates state changes from actions."),
        ],
        "advanced": [
            ("Performance", "Which React API can skip re-rendering when props are unchanged?", "memo", "lazy", "createContext", "Suspense", "memo can reuse rendering when props compare equal."),
            ("Concurrent rendering", "Which hook marks an update as non-urgent?", "useTransition", "useRef", "useId", "useEffect", "useTransition schedules interruptible transition updates."),
            ("Code splitting", "Which React API defers loading component code?", "lazy", "memo", "forwardRef", "createElement", "lazy loads a component module on demand."),
        ],
    },
    "SQL": {
        "beginner": [
            ("Queries", "Which keyword retrieves rows?", "SELECT", "INSERT", "UPDATE", "DELETE", "SELECT reads rows from a relation."),
            ("Filters", "Which clause filters rows before grouping?", "WHERE", "ORDER BY", "GROUP BY", "HAVING", "WHERE filters individual rows."),
            ("Sorting", "Which clause sorts query results?", "ORDER BY", "GROUP BY", "WHERE", "VALUES", "ORDER BY specifies result ordering."),
        ],
        "intermediate": [
            ("Joins", "Which join preserves every row from the left table?", "LEFT JOIN", "INNER JOIN", "CROSS JOIN", "RIGHT JOIN", "LEFT JOIN includes unmatched left rows with null right columns."),
            ("Aggregation", "Which aggregate counts non-null values?", "COUNT", "SUM", "AVG", "MAX", "COUNT(column) counts non-null values."),
            ("Groups", "Which clause filters grouped results?", "HAVING", "WHERE", "ORDER BY", "LIMIT", "HAVING filters groups after aggregation."),
        ],
        "advanced": [
            ("Transactions", "Which statement reverses the changes in the current transaction?", "ROLLBACK", "COMMIT", "SELECT", "GRANT", "ROLLBACK discards uncommitted transaction changes."),
            ("Window functions", "Which window function assigns consecutive row numbers?", "ROW_NUMBER", "RANK", "DENSE_RANK", "COUNT", "ROW_NUMBER assigns a unique sequential number within each partition."),
            ("Indexes", "Which PostgreSQL index structure is the default for equality and range queries?", "B-tree", "GIN", "GiST", "BRIN", "B-tree is PostgreSQL's default index method and supports ranges."),
        ],
    },
    "FastAPI": {
        "beginner": [
            ("HTTP", "Which HTTP method conventionally retrieves a resource?", "GET", "POST", "PATCH", "DELETE", "GET retrieves a representation."),
            ("Validation", "Which Pydantic class is commonly used for request body models?", "BaseModel", "APIRouter", "Request", "Response", "BaseModel validates and serializes structured data."),
            ("Routing", "Which decorator registers an HTTP GET handler on app?", "app.get", "app.post", "app.put", "app.delete", "app.get registers a GET path operation."),
        ],
        "intermediate": [
            ("Dependencies", "Which FastAPI function declares dependency injection?", "Depends", "Query", "Header", "Body", "Depends resolves a dependency and supplies its result."),
            ("Errors", "Which FastAPI exception represents a client-facing HTTP failure?", "HTTPException", "ValueError", "RuntimeError", "KeyError", "HTTPException carries an HTTP status and detail."),
            ("Routing", "Which class groups routes for inclusion in an application?", "APIRouter", "BaseModel", "Request", "Middleware", "APIRouter organizes related path operations."),
        ],
        "advanced": [
            ("Concurrency", "Which Python function runs a blocking callable in a separate thread from an async handler?", "asyncio.to_thread", "asyncio.sleep", "asyncio.create_task", "asyncio.gather", "to_thread avoids blocking the event loop with synchronous I/O."),
            ("Application lifecycle", "Which FastAPI configuration supports startup and shutdown resource management?", "lifespan", "response_model", "dependencies", "root_path", "lifespan manages resources through an async context manager."),
            ("Validation", "Which HTTP status is normally returned for invalid request model data?", "422", "200", "301", "503", "FastAPI normally returns 422 for request validation failures."),
        ],
    },
    "AI/ML": {
        "beginner": [
            ("Learning", "What learning type uses labeled examples?", "supervised learning", "unsupervised learning", "reinforcement learning", "clustering", "Supervised learning trains on input-output labels."),
            ("Data", "Which Python library provides DataFrames?", "pandas", "math", "random", "json", "pandas provides tabular DataFrame structures."),
            ("Classification", "Which metric is the fraction of correct predictions?", "accuracy", "recall", "precision", "loss", "Accuracy divides correct predictions by total predictions."),
        ],
        "intermediate": [
            ("Model evaluation", "Which problem occurs when a model fits training noise and generalizes poorly?", "overfitting", "underfitting", "normalization", "encoding", "Overfitting produces poor generalization."),
            ("Ensembles", "Which technique trains trees on bootstrapped samples and combines them?", "bagging", "boosting", "clustering", "scaling", "Bagging combines independently trained models."),
            ("Metrics", "Which metric is true positives divided by all actual positives?", "recall", "precision", "accuracy", "specificity", "Recall measures sensitivity to actual positive cases."),
        ],
        "advanced": [
            ("Evaluation", "What is the practice of allowing test information to influence training called?", "data leakage", "regularization", "calibration", "cross validation", "Leakage contaminates evaluation with information unavailable during prediction."),
            ("Optimization", "Which regularization uses a sum of squared parameter weights?", "L2", "L1", "dropout", "batch normalization", "L2 penalizes squared parameter magnitudes."),
            ("Metrics", "Which metric is the harmonic mean of precision and recall?", "F1", "accuracy", "MAE", "RMSE", "F1 balances precision and recall through their harmonic mean."),
        ],
    },
}
