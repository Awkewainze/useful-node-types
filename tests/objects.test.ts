import { describe, test } from "bun:test";
import type { DeepPartial, DeepReadonly, DeepRequired, Mutable, Prettify, RequireAtLeastOne, XOR } from "../src/objects";

type Expect<T extends true> = T;
type Equal<X, Y> =
	(<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;

type Address = { street: string; city: string };
type User = {
	readonly name: string;
	age: number;
	address: Address;
};

describe("objects", () => {
	describe("DeepPartial", () => {
		test("makes all nested properties optional", () => {
			const empty: DeepPartial<User> = {};
			const withName: DeepPartial<User> = { name: "Alice" };
			const withCity: DeepPartial<User> = { address: { city: "NYC" } };

			type _1 = Expect<Equal<DeepPartial<{ a: { b: string } }>, { a?: { b?: string } }>>;
		});
	});

	describe("DeepReadonly", () => {
		test("makes all nested properties readonly", () => {
			const frozen: DeepReadonly<User> = {
				name: "Alice",
				age: 30,
				address: { street: "123 Main St", city: "NYC" },
			};

			// @ts-expect-error — cannot assign to readonly property
			frozen.age = 31;

			// @ts-expect-error — cannot assign to deeply readonly property
			frozen.address.city = "LA";
		});
	});

	describe("DeepRequired", () => {
		test("removes all optional markers recursively", () => {
			type Partial = { a?: string; b?: { c?: number } };
			type Full = DeepRequired<Partial>;
			type _1 = Expect<Equal<Full, { a: string; b: { c: number } }>>;

			// @ts-expect-error — all fields are now required
			const missing: Full = {};
		});
	});

	describe("Mutable", () => {
		test("removes readonly from top-level properties only", () => {
			type Writable = Mutable<{ readonly a: string; readonly b: number }>;
			type _1 = Expect<Equal<Writable, { a: string; b: number }>>;

			const obj: Mutable<User> = { name: "Alice", age: 30, address: { street: "St", city: "NYC" } };
			obj.name = "Bob"; // top-level readonly removed
		});
	});

	describe("Prettify", () => {
		test("flattens intersection types into a readable shape", () => {
			type Merged = Prettify<{ a: string } & { b: number }>;
			type _1 = Expect<Equal<Merged, { a: string; b: number }>>;
		});
	});

	describe("RequireAtLeastOne", () => {
		test("requires at least one key from the set", () => {
			type SearchParams = RequireAtLeastOne<
				{ id?: string; slug?: string; email?: string },
				"id" | "slug"
			>;

			const byId: SearchParams = { id: "123" };
			const bySlug: SearchParams = { slug: "my-post" };
			const both: SearchParams = { id: "123", slug: "my-post" };
			const withExtra: SearchParams = { id: "123", email: "user@test.com" };

			// @ts-expect-error — neither id nor slug is present
			const neither: SearchParams = { email: "user@test.com" };
		});
	});

	describe("XOR", () => {
		test("accepts T or U exclusively, not both", () => {
			type LinkOrButton = XOR<{ href: string }, { onClick: () => void }>;

			const link: LinkOrButton = { href: "/home" };
			const button: LinkOrButton = { onClick: () => {} };

			// @ts-expect-error — cannot have both href and onClick
			const both: LinkOrButton = { href: "/home", onClick: () => {} };
		});

		test("enforces mutual exclusivity for config shapes", () => {
			type AuthConfig = XOR<{ apiKey: string }, { clientId: string; clientSecret: string }>;

			const withKey: AuthConfig = { apiKey: "key-123" };
			const withOAuth: AuthConfig = { clientId: "id", clientSecret: "secret" };

			// @ts-expect-error — cannot mix auth strategies
			const mixed: AuthConfig = { apiKey: "key", clientId: "id", clientSecret: "secret" };
		});
	});
});
