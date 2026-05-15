# Brand uses a module-scoped `unique symbol` as its property key

`Brand<T, B>` is implemented with a `declare const __brand: unique symbol` as the brand property key rather than a plain string key like `__brand: B`. The unique symbol is scoped to this module — no code outside can reference it, so the brand property cannot be accidentally satisfied without an explicit `as Brand<T, B>` cast. The string-key alternative (`{ readonly __brand: B }`) is trivially bypassable because any object that happens to have a `__brand` string property would satisfy the constraint.
