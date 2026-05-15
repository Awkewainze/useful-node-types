import { describe, test } from "bun:test";
import type { Brand } from "../src/branded";

describe("branded", () => {
	describe("Brand", () => {
		test("creates distinct nominal types from the same primitive", () => {
			type UserId = Brand<string, "UserId">;
			type OrderId = Brand<string, "OrderId">;

			const userId = "user-123" as UserId;
			const orderId = "order-456" as OrderId;

			// @ts-expect-error — UserId and OrderId are not interchangeable
			const mixed: UserId = orderId;
		});

		test("requires an explicit cast from the underlying primitive", () => {
			type Email = Brand<string, "Email">;

			function sendEmail(_to: Email): void {}

			// @ts-expect-error — plain string is not assignable to Email
			sendEmail("user@example.com");

			sendEmail("user@example.com" as Email); // explicit cast works
		});

		test("branded numeric types are not interchangeable", () => {
			type Milliseconds = Brand<number, "Milliseconds">;
			type Seconds = Brand<number, "Seconds">;

			const ms = 1000 as Milliseconds;

			// @ts-expect-error — Milliseconds is not assignable to Seconds
			const s: Seconds = ms;
		});

		test("preserves arithmetic operations on the underlying type", () => {
			type ProductId = Brand<number, "ProductId">;

			const id = 42 as ProductId;
			const doubled: number = id * 2; // arithmetic works on the underlying number
		});

		test("different brands on the same base type are incompatible", () => {
			type Kilograms = Brand<number, "Kilograms">;
			type Pounds = Brand<number, "Pounds">;

			const weight = 70 as Kilograms;

			// @ts-expect-error — unit types must not be silently mixed
			const wrongUnit: Pounds = weight;
		});

		test("works with object types, not just primitives", () => {
			type ValidatedUser = Brand<{ name: string; email: string }, "ValidatedUser">;

			const raw = { name: "Alice", email: "alice@example.com" };

			// @ts-expect-error — unvalidated object is not a ValidatedUser
			const unvalidated: ValidatedUser = raw;

			const validated = raw as ValidatedUser; // explicit validation cast
		});
	});
});
