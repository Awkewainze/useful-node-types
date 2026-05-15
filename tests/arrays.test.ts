import { describe, test, expect } from "bun:test";
import type { NonEmptyArray, Head, Tail, Flatten } from "../src/arrays";

type Expect<T extends true> = T;
type Equal<X, Y> =
	(<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;

describe("arrays", () => {
	describe("NonEmptyArray", () => {
		test("requires at least one element", () => {
			const one: NonEmptyArray<string> = ["hello"];
			const many: NonEmptyArray<string> = ["hello", "world", "!"];

			// @ts-expect-error — empty array does not satisfy NonEmptyArray
			const empty: NonEmptyArray<string> = [];
		});

		test("allows safe first-element access", () => {
			function first<T>(arr: NonEmptyArray<T>): T {
				return arr[0]; // safe — position 0 is always T, never undefined
			}

			expect(first(["a", "b"])).toBe("a");
			expect(first([42])).toBe(42);
		});
	});

	describe("Head", () => {
		test("extracts the first element type of a tuple", () => {
			type _1 = Expect<Equal<Head<[string, number, boolean]>, string>>;
			type _2 = Expect<Equal<Head<[42]>, 42>>;
			type _3 = Expect<Equal<Head<[string]>, string>>;
		});

		test("resolves to never for empty tuples", () => {
			type _1 = Expect<Equal<Head<[]>, never>>;
		});
	});

	describe("Tail", () => {
		test("extracts all elements after the first", () => {
			type _1 = Expect<Equal<Tail<[string, number, boolean]>, [number, boolean]>>;
			type _2 = Expect<Equal<Tail<[string, number]>, [number]>>;
			type _3 = Expect<Equal<Tail<[string]>, []>>;
		});

		test("resolves to never for empty tuples", () => {
			type _1 = Expect<Equal<Tail<[]>, never>>;
		});

		test("composes with Head — Tail of a single-element tuple has never Head", () => {
			type Single = [number];
			type T = Tail<Single>;
			type H = Head<T>;
			type _1 = Expect<Equal<H, never>>;
		});
	});

	describe("Flatten", () => {
		test("deeply flattens nested homogeneous arrays", () => {
			type _1 = Expect<Equal<Flatten<string[][]>, string[]>>;
			type _2 = Expect<Equal<Flatten<number[][][]>, number[]>>;
			type _3 = Expect<Equal<Flatten<boolean[][]>, boolean[]>>;
		});

		test("deeply flattens typed tuples", () => {
			type _1 = Expect<Equal<Flatten<[1, [2, 3]]>, [1, 2, 3]>>;
			type _2 = Expect<Equal<Flatten<[string, [number, boolean]]>, [string, number, boolean]>>;
			type _3 = Expect<Equal<Flatten<[string, [number, [boolean]]]>, [string, number, boolean]>>;
		});

		test("handles empty tuples", () => {
			type _1 = Expect<Equal<Flatten<[]>, []>>;
		});

		test("handles tuples with no nesting", () => {
			type _1 = Expect<Equal<Flatten<[string, number]>, [string, number]>>;
		});
	});
});
