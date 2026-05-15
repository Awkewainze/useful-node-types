/** Makes all properties of T optional, recursively. */
export type DeepPartial<T> = T extends object
	? { [P in keyof T]?: DeepPartial<T[P]> }
	: T;

/** Makes all properties of T readonly, recursively. */
export type DeepReadonly<T> = T extends object
	? { readonly [P in keyof T]: DeepReadonly<T[P]> }
	: T;

/** Makes all properties of T required, recursively. */
export type DeepRequired<T> = T extends object
	? { [P in keyof T]-?: DeepRequired<T[P]> }
	: T;

/** Removes `readonly` from all top-level properties of T. */
export type Mutable<T> = { -readonly [P in keyof T]: T[P] };

/**
 * Flattens intersection types into a single readable object shape.
 * Primarily useful for improving IDE hover display of complex mapped types.
 *
 * @example
 * type Merged = Prettify<{ a: string } & { b: number }>  // { a: string; b: number }
 */
export type Prettify<T> = { [K in keyof T]: T[K] } & {};

/**
 * Requires at least one key from the set `K` to be present.
 * All keys in `K` not chosen are made optional; the rest of `T` is unchanged.
 *
 * @example
 * type SearchParams = RequireAtLeastOne<
 *   { id?: string; slug?: string; email?: string },
 *   'id' | 'slug'
 * >
 * const byId: SearchParams = { id: "123" };       // ✅
 * const bySlug: SearchParams = { slug: "post" };  // ✅
 * const neither: SearchParams = {};               // ❌
 */
export type RequireAtLeastOne<T, K extends keyof T = keyof T> =
	Pick<T, Exclude<keyof T, K>> &
	{
		[P in K]-?: Required<Pick<T, P>> & Partial<Pick<T, Exclude<K, P>>>
	}[K];

/**
 * Accepts one of two types but not both simultaneously.
 * Useful for mutually exclusive prop shapes or config options.
 *
 * @example
 * type ButtonProps = XOR<{ href: string }, { onClick: () => void }>
 * const link: ButtonProps = { href: "/home" };         // ✅
 * const button: ButtonProps = { onClick: () => {} };   // ✅
 * const both: ButtonProps = { href: "/", onClick: fn }; // ❌
 */
export type XOR<T, U> =
	(T & { [K in keyof U]?: never }) |
	(U & { [K in keyof T]?: never });
