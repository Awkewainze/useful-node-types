/** The primitive JSON leaf values. */
export type JsonPrimitive = boolean | number | string | null;

/** A JSON-serializable value of any shape. */
export type JsonSerializable =
	| JsonPrimitive
	| JsonArray
	| JsonObject;

/** A JSON object: a string-keyed record of serializable values. */
export type JsonObject = { [key: string]: JsonSerializable };

/** A JSON array: a list of serializable values. */
export type JsonArray = JsonSerializable[];

/**
 * Compile-time validator: resolves to `T` if `T` is fully JSON-serializable, otherwise `never`.
 * Useful for constraining generic parameters to JSON-compatible shapes.
 *
 * @example
 * function serialize<T>(value: IsJsonSerializable<T>): string {
 *   return JSON.stringify(value);
 * }
 */
export type IsJsonSerializable<T> = [Extract<T, Function>] extends [never]
	? T extends boolean | number | string | null
		? T
		: T extends Array<infer U>
			? Array<IsJsonSerializable<U>>
			: T extends Record<string, unknown>
				? { [P in keyof T]: IsJsonSerializable<T[P]> }
				: never
	: never;
