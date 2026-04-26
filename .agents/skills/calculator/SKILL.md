---
name: calculator
description: calculator app specification
---

# CALCULATOR LOGIC & UX
- State: { display: string; prev: number | null; op: string | null; waiting: boolean; error: string | null }
- Chaining: 5 + 5 = 10 → then + 3 yields 13. = finalizes the result and resets op.
- Precision: const safeNum = (n: number) => Number(parseFloat(n.toFixed(10))); Eliminates 0.30000000004 artifacts.
- Division by zero: error: "Error", display shows the error message; state resets on next digit input.
- Keyboard: map event.key → action. Enter==, Escape=C, Backspace=⌫, .=.. Always call e.preventDefault() on operator keys.
- Accessibility: role="group" on the grid, aria-label on each button, tabIndex="0", :focus-visible with visible outline.
- Forbidden: eval(), new Function(), direct state mutation, ignoring preventDefault(), floating-point math without safeNum, hardcoded colors instead of Tailwind classes.