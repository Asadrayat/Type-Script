# Using `Pick` and `Omit` to Keep TypeScript Code DRY

## Introduction

One common mistake in TypeScript projects is creating multiple similar interfaces for different use cases.

Example:

```ts
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}
```

Then later developers create:

```ts
interface PublicUser {
  id: number;
  name: string;
  email: string;
}
```

This works, but now the same fields are repeated in multiple places.  
That duplication becomes painful when the main interface changes.

This is where TypeScript utility types like `Pick` and `Omit` become useful.

---

## The Problem with Duplicated Interfaces

Imagine adding a new field later:

```ts
phone: string;
```

Now every related interface must also be updated manually.

That creates:

- duplicated code
- inconsistent types
- maintenance issues
- easy-to-miss bugs

This directly breaks the DRY principle:

> Don’t Repeat Yourself

---

# Using `Pick`

`Pick` creates a smaller "slice" of an existing interface.

```ts
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

type PublicUser = Pick<User, "id" | "name" | "email">;
```

Now `PublicUser` automatically stays synced with `User`.

Instead of rewriting properties manually, you reuse the source type.

---

## Using `Omit`

`Omit` does the opposite.

It removes specific fields from an interface.

```ts
type SafeUser = Omit<User, "password">;
```

Result:

```ts
{
  id: number;
  name: string;
  email: string;
}
```

This is very common when sending user data to the frontend while hiding sensitive fields.

---

## Why This Keeps Code DRY

Without utility types:

```ts
interface UserCard {
  id: number;
  name: string;
  email: string;
}
```

You are rewriting existing properties again and again.

With `Pick` or `Omit`:

```ts
type UserCard = Pick<User, "id" | "name" | "email">;
```

Now there is only one source of truth: `User`.

If the main interface changes, related types update automatically.

That reduces maintenance cost and prevents inconsistencies.

---

## Real Project Example

Backend response:

```ts
interface Product {
  id: number;
  title: string;
  price: number;
  costPrice: number;
}
```

Frontend should not receive `costPrice`.

Instead of rewriting another interface:

```ts
type PublicProduct = Omit<Product, "costPrice">;
```

Cleaner, safer, and easier to maintain.

---

## Conclusion

`Pick` and `Omit` help create specialized versions of a master interface without rewriting code.

This prevents duplication and keeps your types consistent across the project.

In simple terms:

- `Pick` → select needed fields
- `Omit` → remove unwanted fields

Both help maintain a DRY codebase by avoiding repeated interface definitions.