# Result discriminant uses `ok: boolean`

We needed a discriminant for `Result`'s two arms. We chose `ok: boolean` over `success`, `type`, or a string literal because it aligns with the most widely-used TypeScript Result libraries (neverthrow, true-myth) and reads naturally in English — `if (result.ok)` is immediately clear without domain knowledge. The named arms (`Ok<T>`, `Err<E>`) are exported alongside `Result<T, E>` so consumers can type individual branches without carrying the full union.
