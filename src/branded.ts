declare const __brand: unique symbol;

/**
 * Adds a nominal type tag to a primitive or structural type.
 * The brand is enforced at compile time only — zero runtime overhead.
 *
 * The brand key is a module-scoped unique symbol, making it unforgeable
 * from outside this module without an explicit cast.
 *
 * @example
 * type UserId = Brand<string, 'UserId'>
 * type OrderId = Brand<string, 'OrderId'>
 *
 * declare function getUser(id: UserId): User
 * getUser("123")               // ❌ Type error — plain string rejected
 * getUser("123" as UserId)     // ✅ Explicit cast required
 *
 * const userId = "123" as UserId;
 * const orderId = "456" as OrderId;
 * const mixed: UserId = orderId; // ❌ Brands are not interchangeable
 */
export type Brand<T, B extends string> = T & { readonly [__brand]: B };
