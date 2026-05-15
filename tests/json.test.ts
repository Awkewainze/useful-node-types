import { describe, test } from "bun:test";
import type { JsonPrimitive, JsonSerializable, JsonObject, JsonArray, IsJsonSerializable } from "../src/json";

type Expect<T extends true> = T;
type Equal<X, Y> =
	(<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;

describe("json", () => {
	describe("JsonPrimitive", () => {
		test("covers boolean, number, string, null", () => {
			const b: JsonPrimitive = true;
			const n: JsonPrimitive = 42;
			const s: JsonPrimitive = "hello";
			const nil: JsonPrimitive = null;

			// @ts-expect-error — undefined is not a JsonPrimitive
			const u: JsonPrimitive = undefined;
		});
	});

	describe("JsonObject", () => {
		test("is a string-keyed record of serializable values", () => {
			const obj: JsonObject = { name: "Alice", age: 30, active: true, address: null };

			// @ts-expect-error — function values are not JsonSerializable
			const withFn: JsonObject = { fn: () => {} };
		});
	});

	describe("JsonArray", () => {
		test("is a list of serializable values", () => {
			const arr: JsonArray = [1, "two", true, null, { nested: "ok" }, [1, 2]];

			// @ts-expect-error — functions are not serializable
			const withFn: JsonArray = [() => {}];
		});
	});

	describe("JsonSerializable", () => {
		test("accepts all valid JSON shapes", () => {
			const primitive: JsonSerializable = "hello";
			const number: JsonSerializable = 42;
			const nested: JsonSerializable = { a: [1, { b: null }, true] };
			const arr: JsonSerializable = [1, "two", { three: 3 }];

			// @ts-expect-error — functions are not serializable
			const fn: JsonSerializable = () => {};

			// @ts-expect-error — undefined is not serializable
			const undef: JsonSerializable = undefined;
		});
	});

	describe("IsJsonSerializable", () => {
		test("resolves to T for valid types", () => {
			type Valid = { name: string; tags: string[]; meta: { count: number } };
			type _1 = Expect<Equal<IsJsonSerializable<Valid>, Valid>>;
		});

		test("resolves to never for types containing functions", () => {
			type WithFn = { name: string; fn: () => void };
			type _1 = Expect<Equal<IsJsonSerializable<WithFn>, never>>;
		});

		test("resolves to never for function types directly", () => {
			type _1 = Expect<Equal<IsJsonSerializable<() => void>, never>>;
		});
	});
});
