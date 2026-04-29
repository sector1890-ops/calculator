# Calculator Implementation Plan

## 1. Project Structure

```
calculator/
├── app/
│   ├── layout.tsx           – Root layout with Tailwind CSS configuration and font setup
│   ├── page.tsx             – Main calculator view with client component wrapper
│   └── globals.css          – Global Tailwind CSS styles and custom utilities
├── src/
│   ├── lib/
│   │   ├── parser.ts        – Pure expression parser utility (tokenization, evaluation)
│   │   └── types.ts         – Shared TypeScript interfaces and type definitions
│   └── components/
│       ├── Display/
│       │   ├── DisplayArea.tsx       – Server component for expression display
│       │   └── ResultDisplay.tsx     – Server component for result/output area
│       └── Calculator/
│           ├── Calculator.tsx        – Main client component container with state
│           ├── ButtonGrid.tsx        – Client component for button matrix layout
│           └── CalculatorButton.tsx  – Client component for individual buttons
└── public/                    – Static assets (favicon, icons)
```

## 2. Component Architecture

### Server Components
- **DisplayArea** – Renders the current expression string with scrollable monospace text
- **ResultDisplay** – Shows the evaluated result or error message prominently
- **page.tsx** – Entry point that wraps the client calculator component

### Client Components
- **Calculator** – Main stateful container with useReducer for expression state
- **ButtonGrid** – CSS Grid layout containing all calculator buttons
- **CalculatorButton** – Individual button with ARIA labels and click handlers

### Data Flow
User Input (click/keyboard) → Calculator handler → State update → Parser evaluates → Display re-renders

## 3. State & Logic Design

### State Shape
```
{
  tokens: Token[]              – Array of parsed tokens (number, operator, function)
  currentInput: string         – Current digit being entered
  result: number | null        – Evaluated result or null
  error: string | null         – Error message if evaluation fails
  lastKey: string | null       – Last pressed key for UX feedback
}
```

### Token Types
- `NUMBER` – Numeric values including decimals and negatives
- `OPERATOR` – +, -, ×, ÷, ^
- `FUNCTION` – sqrt, optional nth-root
- `PARENTHESIS` – ( and )

### Action Types
- `ADD_DIGIT` – Append digit to current input
- `ADD_OPERATOR` – Insert operator token
- `ADD_FUNCTION` – Insert function (sqrt) with opening parenthesis
- `ADD_PARENTHESIS` – Toggle between ( and )
- `EVALUATE` – Parse and compute result
- `CLEAR_ALL` – Reset entire state
- `CLEAR_ENTRY` – Clear current input only
- `BACKSPACE` – Remove last token or current input

### Parsing Strategy
Use recursive descent parser with operator precedence:
1. Highest: Functions (sqrt), Unary minus
2. High: Exponentiation (^)
3. Medium: Multiplication (×), Division (÷)
4. Low: Addition (+), Subtraction (−)

### Edge Cases
- Empty expression: return null result
- Trailing operator: ignore during evaluation
- Function without closing parenthesis: auto-close or error
- Division by zero: return error message
- Overflow: return "Error: Value too large"

## 4. Styling & UI Strategy

### Layout
- Display area: Flexbox column with top-aligned scrollable expression
- Button grid: CSS Grid with 4 columns on mobile, 6 columns on desktop
- Gap: 8px between buttons with rounded corners

### Breakpoints
- Mobile (default): Single display area, 4-column button grid
- Tablet (md: 768px): Wider display, same grid
- Desktop (lg: 1024px): Expanded max-width container

### Visual Hierarchy
- Expression: Monospace font (18px), light gray text, scrollable
- Result: Bold font (32px), high contrast, centered
- Buttons: Number buttons (neutral), operators (accent color), functions (secondary)

### Accessibility
- Tab order: Sequential through button grid, expression, result
- ARIA live region for result updates
- Role="button" with aria-label for all interactive elements

## 5. Implementation Roadmap for Gemma 4

### Step 1: Project Scaffolding + TypeScript Config
Create `src/lib/types.ts` with Token, ParserResult, and State interfaces. Verify TypeScript compiles.

### Step 2: Core Types and State Schema
Extend `types.ts` with Action union type and initial state. Create reducer function signature.

### Step 3: Expression Parser Utility
Create `src/lib/parser.ts` with pure tokenization and evaluation functions. Test with "2+3*4" expecting 14.

### Step 4: Display Components
Create `src/components/Display/DisplayArea.tsx` and `ResultDisplay.tsx`. Accept display props and render expression/result.

### Step 5: Button Components
Create `src/components/Calculator/CalculatorButton.tsx` with variant prop (number, operator, function).

### Step 6: Button Grid and Input Handling
Create `ButtonGrid.tsx` and main `Calculator.tsx` with useReducer, keyboard event handlers, and click handlers.

### Step 7: Keyboard Integration
Add useKeyDown hook in Calculator for full keyboard support (digits, operators, Enter, Escape, Backspace).

### Step 8: Accessibility and Polish
Add ARIA labels, live regions, focus management, and error message styling.

### Verification Checkpoints
- After Step 3: Parser handles "2+3*4" → 14, "2^3" → 8, "sqrt(16)" → 4
- After Step 6: UI shows expression, buttons respond to clicks, basic evaluation works
- After Step 8: Full keyboard support, ARIA labels, responsive layout verified