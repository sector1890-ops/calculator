# Calculator Application - Architectural Blueprint

## 1. Project Structure

```
calculator/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Calculator.tsx
│   ├── Display.tsx
│   ├── ButtonGrid.tsx
│   ├── Button.tsx
│   └── KeyboardProvider.tsx
├── lib/
│   ├── types.ts
│   ├── parser.ts
│   └── reducer.ts
├── hooks/
│   └── useCalculator.ts
└── styles/
    └── calculator.css
```

### File Purposes

- **app/layout.tsx** – Root layout with HTML document structure and font configuration
- **app/page.tsx** – Entry point rendering the main Calculator component
- **app/globals.css** – Global Tailwind CSS imports and base styles
- **components/Calculator.tsx** – Main orchestrator component managing display and button grid
- **components/Display.tsx** – Renders expression history and result preview
- **components/ButtonGrid.tsx** – Arranges calculator buttons in logical groups
- **components/Button.tsx** – Individual button with ARIA and styling
- **components/KeyboardProvider.tsx** – Context provider for keyboard event handling
- **lib/types.ts** – Shared TypeScript interfaces and type definitions
- **lib/parser.ts** – Pure functions for expression parsing and evaluation
- **lib/reducer.ts** – useReducer actions and transition logic
- **hooks/useCalculator.ts** – Custom hook encapsulating calculator state and operations
- **styles/calculator.css** – Component-specific responsive styles

---

## 2. Component Architecture

### Server Components (0 client boundaries)

- **app/layout.tsx** – Static HTML structure only
- **app/page.tsx** – Renders Calculator (passes through)

### Client Components (minimal boundaries)

- **Calculator.tsx** – Root client component, manages overall state flow
- **Display.tsx** – Receives expression/result props, renders UI
- **ButtonGrid.tsx** – Receives onButtonClick handler prop
- **Button.tsx** – Receives label, onClick, aria-label props
- **KeyboardProvider.tsx** – Provides keyboard event context

### Component Responsibilities

**Calculator.tsx**
- State initialization via useCalculator hook
- Passes handlers and state to Display and ButtonGrid
- No internal state (delegates to hook)

**Display.tsx**
- Props: { expression: string, result: string | null, error: string | null }
- Renders two-tier display: history (top) and result (bottom)
- Monospace font, scrollable overflow for long expressions

**ButtonGrid.tsx**
- Props: { onButtonClick: (value: string) => void }
- 5x4 grid layout: digits, operators, functions, controls
- Groups: [7,8,9,÷], [4,5,6,×], [1,2,3,-], [0,.,=,+], [√,^,(),C,⌫]

**Button.tsx**
- Props: { label: string, onClick: () => void, variant?: 'digit'|'operator'|'function'|'control' }
- Accessible button with aria-label and data-testid
- Visual variants: primary (digits), secondary (operators), accent (equals), danger (clear)

**KeyboardProvider.tsx**
- Context: { handleKeyDown: (e: KeyboardEvent) => void }
- Wraps ButtonGrid, intercepts keyboard events
- Maps: 0-9 → digits, +, -, *, / → operators, Enter → =, Escape → C, Backspace → ⌫

### Data Flow

```
User Input (click/key) → Button/onClick → Calculator.handleInput
    → useCalculator reducer → { tokens, result, error }
    → Display re-render with new expression/result
```

---

## 3. State & Logic Design

### State Shape

```
{
  tokens: Token[],           // Parsed expression elements
  expression: string,        // Raw expression string for display
  result: number | null,     // Last computed result
  error: string | null,      // Validation/evaluation error
  history: string[]          // Previous calculations
}
```

### Token Types

- **NUMBER**: { type: 'number', value: string }
- **OPERATOR**: { type: 'operator', value: '+' | '-' | '×' | '÷' | '^' }
- **FUNCTION**: { type: 'function', name: 'sqrt' | 'power' }
- **PARENTHESIS**: { type: 'paren', value: '(' | ')' }
- **DECIMAL**: { type: 'decimal', value: '.' }

### Action Types

- **APPEND_DIGIT**: { type: 'APPEND_DIGIT', payload: string }
- **APPEND_OPERATOR**: { type: 'APPEND_OPERATOR', payload: string }
- **APPEND_FUNCTION**: { type: 'APPEND_FUNCTION', payload: string }
- **APPEND_PARENTHESIS**: { type: 'APPEND_PARENTHESIS', payload: '(' | ')' }
- **APPEND_DECIMAL**: { type: 'APPEND_DECIMAL' }
- **DELETE_LAST**: { type: 'DELETE_LAST' }
- **CLEAR_ALL**: { type: 'CLEAR_ALL' }
- **CLEAR_ENTRY**: { type: 'CLEAR_ENTRY' }
- **EVALUATE**: { type: 'EVALUATE' }
- **SET_ERROR**: { type: 'SET_ERROR', payload: string }

### Parsing Strategy: Shunting-Yard Algorithm

**Precedence (highest to lowest):**
1. Functions (sqrt, power)
2. Parentheses
3. Exponentiation (^): right-associative
4. Multiplication/Division (×, ÷)
5. Addition/Subtraction (+, -)

**Algorithm Steps:**
1. Tokenize input string into tokens
2. Initialize operator stack and output queue
3. For each token:
   - Number → output queue
   - Function → operator stack
   - Parenthesis ( → operator stack
   - Parenthesis ) → pop to output until (
   - Operator → pop higher precedence operators to output
4. Pop remaining operators to output
5. Evaluate postfix expression

**Edge Cases:**
- Empty expression → return 0
- Trailing operator → ignore or show error
- Unmatched parentheses → SET_ERROR
- Division by zero → SET_ERROR with message
- Overflow → SET_ERROR with "Result too large"
- Invalid characters → SET_ERROR with "Invalid input"

---

## 4. Styling & UI Strategy

### Layout System

- **Display Area**: Flexbox column, fixed height 20% viewport
- **Button Grid**: CSS Grid 5 columns × 4 rows, flexible button sizing
- **Container**: Flexbox column, min-height 100vh, max-width 500px (desktop)

### Breakpoints

- **Mobile (default)**: Single-column, viewport height, 60px buttons
- **Tablet (640px)**: 5-column grid maintained, larger display
- **Desktop (768px)**: Max-width container, 70px buttons, side-by-side optional

### Visual Hierarchy

- **Expression Display**: 
  - Font: monospace (font-family: ui-monospace)
  - Size: 1.5rem, right-aligned
  - Max-height: 80px, vertical scroll
  - Color: #6b7280 (gray-500)

- **Result Display**:
  - Font: 2.5rem, bold, right-aligned
  - Color: #111827 (gray-900)
  - Background: #f9fafb (gray-50) inset

- **Buttons**:
  - Digits: Gray gradient (#f3f4f6 → #e5e7eb)
  - Operators: Blue (#3b82f6 → #2563eb)
  - Functions: Purple (#8b5cf6 → #7c3aed)
  - Controls: Red for clear, orange for backspace

### Accessibility

- All buttons: aria-label matching visible text
- Display: aria-live="polite" for result updates
- Focus: outline-2 outline-offset-2 for keyboard navigation
- Tab order: Left-to-right, top-to-bottom
- Screen reader: "Result is {value}" on evaluation

---

## 5. Implementation Roadmap for Gemma 4

### Context Management

- Work one file at a time, referencing only:
  - Current file being created
  - `/lib/types.ts` (shared types)
  - Tailwind classes for styling
- Verify each step before proceeding
- Use existing files as reference, not re-read entire blueprint

### Step Sequence

**Step 1: Project Scaffolding**
- Create file structure above
- Initialize Tailwind CSS in `app/globals.css`
- Create minimal `app/layout.tsx` with font imports
- Create placeholder `app/page.tsx`
- Checkpoint: `npm run build` succeeds with empty pages

**Step 2: Shared Types**
- Create `/lib/types.ts`
- Define Token, State, Action interfaces
- Export all type constants
- Checkpoint: TypeScript compiles with no errors

**Step 3: Expression Parser**
- Create `/lib/parser.ts`
- Implement shunting-yard algorithm
- Pure functions: tokenize(), parse(), evaluate()
- Handle all operators and functions
- Checkpoint: Parser correctly evaluates:
  - "2+3*4" → 14
  - "2^3" → 8
  - "sqrt(16)" → 4
  - "(2+3)*4" → 20

**Step 4: Reducer & Hook**
- Create `/lib/reducer.ts` with action handlers
- Create `/hooks/useCalculator.ts`
- Implement state transitions for all actions
- Checkpoint: useReducer handles APPEND_DIGIT correctly

**Step 5: Display Components**
- Create `/components/Display.tsx`
- Create `/components/Button.tsx`
- Create `/components/ButtonGrid.tsx`
- Use Tailwind classes for styling
- Checkpoint: Buttons render 5×4 grid

**Step 6: Calculator Integration**
- Create `/components/Calculator.tsx`
- Connect Display and ButtonGrid to useCalculator hook
- Add basic click handlers
- Checkpoint: Clicking "1+2=" shows "3"

**Step 7: Keyboard Support**
- Create `/components/KeyboardProvider.tsx`
- Add keyboard event listeners
- Map keys to calculator actions
- Checkpoint: Typing "2+2" then Enter shows "4"

**Step 8: Accessibility & Polish**
- Add ARIA labels to all buttons
- Add aria-live to result display
- Implement error display with styling
- Add visual feedback (active operator highlight)
- Checkpoint: Screen reader announces results

**Step 9: Edge Cases**
- Handle division by zero
- Handle unmatched parentheses
- Handle overflow
- Handle invalid characters
- Checkpoint: All error cases display user-friendly messages

### Verification Checkpoints

| Step | File(s) | Success Criteria |
|------|---------|------------------|
| 1 | app/* | Build succeeds |
| 2 | lib/types.ts | tsc --noEmit passes |
| 3 | lib/parser.ts | Unit tests pass for 10 expressions |
| 4 | lib/reducer.ts, hooks/useCalculator.ts | State updates correctly |
| 5 | components/Display.tsx, Button.tsx, ButtonGrid.tsx | UI renders correctly |
| 6 | components/Calculator.tsx | Click interactions work |
| 7 | components/KeyboardProvider.tsx | Keyboard input works |
| 8 | All components | Accessibility audit passes |
| 9 | lib/parser.ts | All edge cases handled |

### File Creation Order

1. `app/globals.css`
2. `app/layout.tsx`
3. `app/page.tsx`
4. `lib/types.ts`
5. `lib/parser.ts`
6. `lib/reducer.ts`
7. `hooks/useCalculator.ts`
8. `components/Display.tsx`
9. `components/Button.tsx`
10. `components/ButtonGrid.tsx`
11. `components/KeyboardProvider.tsx`
12. `components/Calculator.tsx`
13. Update `app/page.tsx` to render Calculator