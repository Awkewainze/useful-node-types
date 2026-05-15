/** Trivial method containing logic. */
export type Callback = () => void;

/**
 * Represents the method that defines a set of criteria and determines whether the specified value meets those criteria.
 * @param value Value to compare against within this method.
 * @typeParam T Type of the value to compare.
 * @returns `true` if value meets criteria defined within this method, otherwise `false`.
 */
export type Predicate<T> = (value: T) => boolean;

/**
 * Represents a method that returns a single value.
 * @typeParam T Type of the value that will be returned.
 * @returns Value.
 */
export type Provider<T> = () => T;

/**
 * Encapsulates a method that has a single parameter and does not return a value.
 * @param value Value that the method takes in.
 * @typeParam T Type of the value provided.
 */
export type Consumer<T> = (value: T) => void;

/**
 * Method that transforms a value from one type to another.
 * @param value Value to be transformed.
 * @typeParam T Input value's type.
 * @typeParam U Output value's type.
 */
export type Mapper<T, U> = (value: T) => U;

/**
 * Method that takes two inputs and produces a single output.
 * @param a First input.
 * @param b Second input.
 * @typeParam T First input type.
 * @typeParam U Second input type.
 * @typeParam V Output type.
 */
export type BiMapper<T, U, V> = (a: T, b: U) => V;

/**
 * Pure function that produces a new state from a current state and an action.
 * @param state Current state.
 * @param action Action to apply.
 * @typeParam S State type.
 * @typeParam A Action type.
 */
export type Reducer<S, A> = (state: S, action: A) => S;

/**
 * Function that compares two values of the same type for ordering.
 * Returns negative if a < b, positive if a > b, zero if equal.
 * @typeParam T Type of values to compare.
 */
export type Comparator<T> = (a: T, b: T) => number;

/** Async trivial method containing logic. */
export type AsyncCallback = () => Promise<void>;

/**
 * Async method that defines a set of criteria and determines whether the specified value meets those criteria.
 * @param value Value to compare against within this method.
 * @typeParam T Type of the value to compare.
 * @returns A promise that returns `true` if value meets criteria, otherwise `false`.
 */
export type AsyncPredicate<T> = (value: T) => Promise<boolean>;

/**
 * Async method that returns a single value.
 * @typeParam T Type of the value that will be returned.
 * @returns Value.
 */
export type AsyncProvider<T> = () => Promise<T>;

/**
 * Async method that has a single parameter and does not return a value.
 * @param value Value that the method takes in.
 * @typeParam T Type of the value provided.
 */
export type AsyncConsumer<T> = (value: T) => Promise<void>;

/**
 * Async method that transforms a value from one type to another.
 * @param value Value to be transformed.
 * @typeParam T Input value's type.
 * @typeParam U Output value's type.
 */
export type AsyncMapper<T, U> = (value: T) => Promise<U>;

/**
 * Async method that takes two inputs and produces a single output.
 * @typeParam T First input type.
 * @typeParam U Second input type.
 * @typeParam V Output type.
 */
export type AsyncBiMapper<T, U, V> = (a: T, b: U) => Promise<V>;

/**
 * Async pure function that produces a new state from a current state and an action.
 * @typeParam S State type.
 * @typeParam A Action type.
 */
export type AsyncReducer<S, A> = (state: S, action: A) => Promise<S>;

/**
 * Async function that compares two values of the same type for ordering.
 * @typeParam T Type of values to compare.
 */
export type AsyncComparator<T> = (a: T, b: T) => Promise<number>;
