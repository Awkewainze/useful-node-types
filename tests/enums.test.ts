import { describe, test } from "bun:test";
import type { Enumerable, EnumEntry } from "../src/enums";

type Expect<T extends true> = T;
type Equal<X, Y> =
	(<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;

const Direction = {
	Up: "up",
	Down: "down",
	Left: "left",
	Right: "right",
} as const;

const Status = {
	Active: "active",
	Inactive: "inactive",
} as const;

describe("enums", () => {
	describe("Enumerable", () => {
		test("produces a union of the enum values, not the keys", () => {
			type DirectionValue = Enumerable<typeof Direction>;
			type _1 = Expect<Equal<DirectionValue, "up" | "down" | "left" | "right">>;

			const valid: DirectionValue = "up";

			// @ts-expect-error — 'Up' is a key, not a value
			const key: DirectionValue = "Up";
		});

		test("works for two-value enums", () => {
			type StatusValue = Enumerable<typeof Status>;
			type _1 = Expect<Equal<StatusValue, "active" | "inactive">>;
		});

		test("keys are still plain keyof — independent from Enumerable", () => {
			type DirectionKey = keyof typeof Direction;
			type _1 = Expect<Equal<DirectionKey, "Up" | "Down" | "Left" | "Right">>;

			type DirectionValue = Enumerable<typeof Direction>;
			type _2 = Expect<Equal<DirectionValue, "up" | "down" | "left" | "right">>;
		});
	});

	describe("EnumEntry", () => {
		test("produces a union of [key, value] tuple pairs", () => {
			type DirectionEntry = EnumEntry<typeof Direction>;
			type _1 = Expect<Equal<
				DirectionEntry,
				["Up", "up"] | ["Down", "down"] | ["Left", "left"] | ["Right", "right"]
			>>;

			const validEntry: DirectionEntry = ["Up", "up"];

			// @ts-expect-error — mismatched key-value pair is not a valid entry
			const invalid: DirectionEntry = ["Up", "down"];
		});

		test("works for two-value enums", () => {
			type StatusEntry = EnumEntry<typeof Status>;
			type _1 = Expect<Equal<StatusEntry, ["Active", "active"] | ["Inactive", "inactive"]>>;
		});
	});
});
