/**
 * An array guaranteed to have at least one element.
 * Eliminates the need to check for empty arrays before accessing the first element.
 *
 * @example
 * function first<T>(arr: NonEmptyArray<T>): T {
 *   return arr[0]; // safe — no undefined
 * }
 */
export type NonEmptyArray<T> = [T, ...T[]];

/**
 * Extracts the type of the first element of a tuple.
 * Resolves to `never` for empty tuples.
 *
 * @example
 * type H = Head<[string, number, boolean]>  // string
 * type N = Head<[]>                          // never
 */
export type Head<T extends readonly unknown[]> =
	T extends readonly [infer H, ...unknown[]] ? H : never;

/**
 * Extracts all elements after the first from a tuple.
 * Resolves to `never` for empty tuples.
 *
 * @example
 * type T = Tail<[string, number, boolean]>  // [number, boolean]
 * type N = Tail<[]>                          // never
 */
export type Tail<T extends readonly unknown[]> =
	T extends readonly [unknown, ...infer Rest] ? Rest : never;

/**
 * Recursively flattens nested arrays and tuples one or more levels deep.
 * Works on both homogeneous arrays (`string[][]`) and typed tuples (`[1, [2, 3]]`).
 *
 * @example
 * type F1 = Flatten<string[][]>              // string[]
 * type F2 = Flatten<number[][][]>            // number[]
 * type F3 = Flatten<[1, [2, 3]]>             // [1, 2, 3]
 * type F4 = Flatten<[string, [number, [boolean]]]>  // [string, number, boolean]
 */
export type Flatten<T extends readonly unknown[]> =
	T extends readonly []
		? []
		: T extends readonly [infer Head, ...infer Tail extends readonly unknown[]]
			? [
					...(Head extends readonly unknown[] ? Flatten<Head> : [Head]),
					...Flatten<Tail>
				]
			: T extends ReadonlyArray<infer Item>
				? Item extends readonly unknown[]
					? Flatten<Item>
					: Item[]
				: never;
