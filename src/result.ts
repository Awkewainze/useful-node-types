/** The success arm of a Result. */
export type Ok<T> = { ok: true; value: T };

/** The failure arm of a Result. */
export type Err<E> = { ok: false; error: E };

/**
 * Represents either a success value or a failure error.
 * Discriminated on the `ok` boolean property.
 *
 * @example
 * function parse(input: string): Result<number, Error> {
 *   const n = Number(input);
 *   return isNaN(n)
 *     ? { ok: false, error: new Error('not a number') }
 *     : { ok: true, value: n };
 * }
 *
 * const r = parse("42");
 * if (r.ok) {
 *   console.log(r.value); // number
 * } else {
 *   console.error(r.error); // Error
 * }
 */
export type Result<T, E> = Ok<T> | Err<E>;

/** A value that may be `null`. Does not include `undefined`. */
export type Optional<T> = T | null;

/** A value that may be `null` or `undefined`. */
export type Maybe<T> = T | null | undefined;
