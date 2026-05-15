/**
 * Produces a union of all value strings in a const object enum.
 *
 * @example
 * const Direction = { Up: 'up', Down: 'down' } as const
 * type Direction = Enumerable<typeof Direction>  // 'up' | 'down'
 */
export type Enumerable<T extends Readonly<Record<string, string>>> = {
	[K in keyof T]: T[K]
}[keyof T];

/**
 * Produces a union of [key, value] tuple pairs from a const object enum.
 *
 * @example
 * const Direction = { Up: 'up', Down: 'down' } as const
 * type DirectionEntry = EnumEntry<typeof Direction>  // ['Up', 'up'] | ['Down', 'down']
 */
export type EnumEntry<T extends Readonly<Record<string, string>>> = {
	[K in keyof T]: [K, T[K]]
}[keyof T];
