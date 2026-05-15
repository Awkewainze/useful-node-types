import { describe, test, expect } from "bun:test";
import type { Ok, Err, Result, Optional, Maybe } from "../src/result";

type Expect<T extends true> = T;
type Equal<X, Y> =
	(<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;

describe("result", () => {
	describe("Ok", () => {
		test("has ok: true and a value property", () => {
			type _1 = Expect<Equal<Ok<string>, { ok: true; value: string }>>;

			const ok: Ok<string> = { ok: true, value: "hello" };
			expect(ok.ok).toBe(true);
			expect(ok.value).toBe("hello");
		});

		test("is assignable to Result<T, E>", () => {
			const ok: Ok<number> = { ok: true, value: 42 };
			const r: Result<number, string> = ok;
		});

		test("cannot carry an error property", () => {
			// @ts-expect-error — ok: true arm cannot have an error property
			const bad: Ok<string> = { ok: true, value: "hi", error: new Error() };
		});
	});

	describe("Err", () => {
		test("has ok: false and an error property", () => {
			type _1 = Expect<Equal<Err<Error>, { ok: false; error: Error }>>;

			const err: Err<Error> = { ok: false, error: new Error("failed") };
			expect(err.ok).toBe(false);
			expect(err.error.message).toBe("failed");
		});

		test("is assignable to Result<T, E>", () => {
			const err: Err<string> = { ok: false, error: "oops" };
			const r: Result<number, string> = err;
		});

		test("cannot carry a value property", () => {
			// @ts-expect-error — ok: false arm cannot have a value property
			const bad: Err<Error> = { ok: false, error: new Error(), value: "hi" };
		});
	});

	describe("Result", () => {
		test("narrows to Ok<T> when ok is true", () => {
			function divide(a: number, b: number): Result<number, string> {
				if (b === 0) return { ok: false, error: "division by zero" };
				return { ok: true, value: a / b };
			}

			const success = divide(10, 2);
			if (success.ok) {
				type _1 = Expect<Equal<typeof success, Ok<number>>>;
				expect(success.value).toBe(5);
			}
		});

		test("narrows to Err<E> when ok is false", () => {
			function divide(a: number, b: number): Result<number, string> {
				if (b === 0) return { ok: false, error: "division by zero" };
				return { ok: true, value: a / b };
			}

			const failure = divide(10, 0);
			if (!failure.ok) {
				type _1 = Expect<Equal<typeof failure, Err<string>>>;
				expect(failure.error).toBe("division by zero");
			}
		});
	});

	describe("Optional", () => {
		test("is T | null", () => {
			type _1 = Expect<Equal<Optional<string>, string | null>>;

			const present: Optional<string> = "hello";
			const absent: Optional<string> = null;

			// @ts-expect-error — undefined is not Optional
			const undef: Optional<string> = undefined;
		});

		test("is strictly narrower than Maybe", () => {
			const opt: Optional<number> = 42;
			const maybe: Maybe<number> = opt; // Optional is assignable to Maybe

			// @ts-expect-error — Maybe is not assignable to Optional (undefined excluded)
			const narrowed: Optional<number> = undefined as Maybe<number>;
		});
	});

	describe("Maybe", () => {
		test("is T | null | undefined", () => {
			type _1 = Expect<Equal<Maybe<string>, string | null | undefined>>;

			const present: Maybe<string> = "hello";
			const nil: Maybe<string> = null;
			const undef: Maybe<string> = undefined;
		});
	});
});
