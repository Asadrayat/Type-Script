# Why `any` Is Dangerous and `unknown` Is Better in TypeScript

## Introduction

A lot of developers use `any` when starting with TypeScript because it removes errors quickly. The problem is, it also removes TypeScript’s safety.

That’s why `any` is often called a **type safety hole**.

In most cases, `unknown` is the better choice when handling unpredictable data like API responses or user input.

---

## Why `any` Is Risky

`any` basically disables type checking.

```ts
let data: any = "hello";

data.toUpperCase();
data.notRealMethod();
```

TypeScript allows both lines, even though the second one will fail at runtime.

This becomes a real problem in larger projects because bugs are harder to catch early.

---

## Why `unknown` Is Safer

`unknown` can store any value too, but you cannot use it directly.

```ts
let data: unknown = "hello";

data.toUpperCase(); // Error
```

Before using the value, you must check its type first.

---

## Type Narrowing

This process is called **type narrowing**.

```ts
let data: unknown = "hello";

if (typeof data === "string") {
  console.log(data.toUpperCase());
}
```

Inside the `if` block, TypeScript understands that `data` is a string.

This makes the code safer and prevents unexpected runtime errors.

---

## Real Example

When working with API data:

```ts
const response: unknown = JSON.parse(data);

if (
  typeof response === "object" &&
  response !== null
) {
  console.log("Valid object");
}
```

This extra validation may feel annoying at first, but it prevents many production bugs.

---

## Conclusion

`any` is dangerous because it turns off TypeScript’s protection system.

`unknown` is safer because it forces developers to validate data before using it.

If the data type is uncertain, use `unknown` first and narrow the type properly instead of relying on `any`.