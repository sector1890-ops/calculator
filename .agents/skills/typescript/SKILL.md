---
name: typescript
description: Expert in Next.js
---

# TYPESCRIPT STRICT MODE
any, unknown without narrowing, and // @ts-ignore are forbidden. Use explicit types for props, state, and reducer actions.
Reducer actions: discriminated unions. Example:
type CalcAction = { type: 'INPUT_DIGIT'; value: string } | { type: 'SET_OP'; op: Operator } | ...
Functions: explicit argument and return types. Event handlers → React.MouseEventHandler<HTMLButtonElement>, etc.
Constants: const OPERATORS = ['+', '-', '*', '/'] as const; or enum Operator { ... }.
Utilities: Partial<T>, Pick<T, K> only when necessary. Avoid Record<string, any>.
Forbidden: implicit any in arrays/objects, as any, linter suppression without justification, generics for the sake of generics.