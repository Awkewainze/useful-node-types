# nova-node-types

A shared TypeScript utility types library with no runtime footprint. All types are erased at compile time. Consumed as a single npm dependency across projects.

## Language

**Brand**: A compile-time nominal tag applied to a primitive or structural type, making it distinct from other types with the same underlying shape.
_Avoid_: Opaque type, nominal type, tagged type

**Enumerable**: The union of value strings from a const object enum (not the keys).
_Avoid_: Enum values, string union

**EnumEntry**: A union of `[key, value]` tuple pairs from a const object enum.
_Avoid_: Enum pair, enum tuple

**Result**: A discriminated union representing either success or failure. Discriminated on the `ok` boolean.
_Avoid_: Either, Try, Outcome

**Ok**: The success arm of a `Result`. Always carries `ok: true` and a `value`.

**Err**: The failure arm of a `Result`. Always carries `ok: false` and an `error`.

**Optional**: A value that may be `null`. Does not include `undefined`.
_Avoid_: Nullable, Maybe (which also includes `undefined`)

**Maybe**: A value that may be `null` or `undefined`.
_Avoid_: Nullable, Optional (which excludes `undefined`)

## Relationships

- `Result<T, E>` is `Ok<T> | Err<E>` — the named arms are always exported alongside the union type
- `Optional<T>` is strictly narrower than `Maybe<T>` — every `Optional` is a valid `Maybe`, but not vice versa
- `Enumerable<T>` gives the value union; `EnumEntry<T>` gives `[key, value]` pairs — keys alone are `keyof T` (native TypeScript, no utility needed)
- `Brand<T, B>` uses a module-scoped `unique symbol` as its property key — it cannot be forged from outside the module without an explicit cast

## Example dialogue

> **Dev:** "Should this API function return `Optional<User>` or `Maybe<User>`?"
> **Domain expert:** "If the caller controls all call sites and will only ever pass `null` for not-found, use `Optional`. If the value might come from an optional chain (`user?.profile`) which could be `undefined`, use `Maybe`."

> **Dev:** "Can I use `Enumerable` with TypeScript's built-in `enum` keyword?"
> **Domain expert:** "No — `Enumerable` is only for the `const` object pattern (`const Foo = { ... } as const`). TypeScript's `enum` keyword has its own type system; don't mix them."

## Flagged ambiguities

- "enum" was used to mean both TypeScript's `enum` keyword and the `const` object pattern — resolved: this library only supports the `const` object pattern via `Enumerable` and `EnumEntry`.
- "nullable" was used loosely during design — resolved: use `Optional` for `T | null` and `Maybe` for `T | null | undefined`. The distinction is meaningful.
