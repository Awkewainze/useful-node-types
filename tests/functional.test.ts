import { describe, test, expect } from "bun:test";
import type {
	Callback, Predicate, Provider, Consumer, Mapper, BiMapper, Reducer, Comparator,
	AsyncCallback, AsyncPredicate, AsyncProvider, AsyncConsumer,
	AsyncMapper, AsyncBiMapper, AsyncReducer, AsyncComparator,
} from "../src/functional";

type Expect<T extends true> = T;
type Equal<X, Y> =
	(<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;

describe("functional", () => {
	describe("Callback", () => {
		test("is a void function", () => {
			type _1 = Expect<Equal<Callback, () => void>>;

			const fn: Callback = () => {};
			fn();
		});
	});

	describe("Predicate", () => {
		test("takes a value and returns boolean", () => {
			type _1 = Expect<Equal<Predicate<string>, (value: string) => boolean>>;

			const isLong: Predicate<string> = (s) => s.length > 5;
			expect(isLong("hello world")).toBe(true);
			expect(isLong("hi")).toBe(false);
		});
	});

	describe("Provider", () => {
		test("returns a value with no args", () => {
			type _1 = Expect<Equal<Provider<number>, () => number>>;

			const getCount: Provider<number> = () => 42;
			expect(getCount()).toBe(42);
		});
	});

	describe("Consumer", () => {
		test("accepts a value and returns void", () => {
			type _1 = Expect<Equal<Consumer<string>, (value: string) => void>>;

			const results: string[] = [];
			const collect: Consumer<string> = (s) => { results.push(s); };
			collect("hello");
			expect(results).toEqual(["hello"]);
		});
	});

	describe("Mapper", () => {
		test("transforms a value", () => {
			type _1 = Expect<Equal<Mapper<string, number>, (value: string) => number>>;

			const length: Mapper<string, number> = (s) => s.length;
			expect(length("hello")).toBe(5);
		});
	});

	describe("BiMapper", () => {
		test("takes two inputs and produces one output", () => {
			type _1 = Expect<Equal<BiMapper<string, number, string>, (a: string, b: number) => string>>;

			const repeat: BiMapper<string, number, string> = (s, n) => s.repeat(n);
			expect(repeat("ab", 3)).toBe("ababab");
		});
	});

	describe("Reducer", () => {
		test("takes state and action and returns new state", () => {
			type _1 = Expect<Equal<Reducer<number, string>, (state: number, action: string) => number>>;

			const countReducer: Reducer<number, "inc" | "dec"> = (state, action) =>
				action === "inc" ? state + 1 : state - 1;
			expect(countReducer(0, "inc")).toBe(1);
			expect(countReducer(1, "dec")).toBe(0);
		});
	});

	describe("Comparator", () => {
		test("compares two values and returns a number", () => {
			type _1 = Expect<Equal<Comparator<number>, (a: number, b: number) => number>>;

			const numericAsc: Comparator<number> = (a, b) => a - b;
			expect([3, 1, 2].sort(numericAsc)).toEqual([1, 2, 3]);
		});
	});

	describe("AsyncCallback", () => {
		test("is an async void function", () => {
			type _1 = Expect<Equal<AsyncCallback, () => Promise<void>>>;

			const fn: AsyncCallback = async () => {};
			expect(fn()).toBeInstanceOf(Promise);
		});
	});

	describe("AsyncPredicate", () => {
		test("mirrors Predicate with a Promise return", () => {
			type _1 = Expect<Equal<AsyncPredicate<string>, (value: string) => Promise<boolean>>>;
		});
	});

	describe("AsyncProvider", () => {
		test("mirrors Provider with a Promise return", () => {
			type _1 = Expect<Equal<AsyncProvider<number>, () => Promise<number>>>;
		});
	});

	describe("AsyncConsumer", () => {
		test("mirrors Consumer with a Promise return", () => {
			type _1 = Expect<Equal<AsyncConsumer<string>, (value: string) => Promise<void>>>;
		});
	});

	describe("AsyncMapper", () => {
		test("is an async transform", async () => {
			type _1 = Expect<Equal<AsyncMapper<string, number>, (value: string) => Promise<number>>>;

			const asyncLength: AsyncMapper<string, number> = async (s) => s.length;
			expect(await asyncLength("hello")).toBe(5);
		});
	});

	describe("AsyncBiMapper", () => {
		test("mirrors BiMapper with a Promise return", () => {
			type _1 = Expect<Equal<AsyncBiMapper<string, number, string>, (a: string, b: number) => Promise<string>>>;
		});
	});

	describe("AsyncReducer", () => {
		test("mirrors Reducer with a Promise return", () => {
			type _1 = Expect<Equal<AsyncReducer<number, string>, (state: number, action: string) => Promise<number>>>;
		});
	});

	describe("AsyncComparator", () => {
		test("mirrors Comparator with a Promise return", () => {
			type _1 = Expect<Equal<AsyncComparator<number>, (a: number, b: number) => Promise<number>>>;
		});
	});
});
