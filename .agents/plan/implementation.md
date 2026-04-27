app/
├── layout.tsx                  # Root layout: metadata, global styles, font imports
├── page.tsx                    # Server Component: static shell rendering
└── globals.css                # Tailwind directives and CSS custom properties for theme
├── components/
│   ├── calculator.tsx              # Client Component: orchestrates state, keyboard, and layout
│   ├── display/
│   │   ├── expression-display.tsx  # Client Component: renders tokenized expression history
│   │   └── result-display.tsx      # Client Component: renders live preview or computed result
│   ├── keypad/
│   │   ├── keypad.tsx              # Client Component: CSS Grid button matrix layout
│   │   ├── button-base.tsx         # Client Component: single button with styling, ARIA, feedback
│   │   └── button-config.ts        # Static definition of button grid labels, groups, and actions
│   └── error-boundary.tsx          # Client Component: catches render errors, displays fallback
├── lib/
│   ├── types.ts                    # Shared TypeScript interfaces for Token, State, Action
│   ├── reducer.ts                  # Pure reducer function: state transitions logic
│   ├── parser.ts                   # Pure functions: tokenizer, shunting-yard algorithm, evaluator
│   └── constants.ts                # Operator precedence map, display symbols, keyboard key maps
├── hooks/
│   └── use-calculator-keyboard.ts  # Client hook: attaches/detaches global keyboard event listeners
└── next.config.js                  # Next.js configuration (strict TypeScript enabled)

2. Component Architecture
Component Classification and Responsibilities

app/layout.tsx (Server Component)

Purpose: Provides HTML head metadata and wraps children with Tailwind base styles.

Props: children: React.ReactNode.

Output: Full HTML document shell.

app/page.tsx (Server Component)

Purpose: Entry point; renders the Calculator client component. No logic.

Props: None.

Output: <Calculator />.

components/calculator.tsx (Client Component)

Responsibility: Single source of truth for state. Instantiates useReducer. Integrates keyboard hook. Passes state slices and dispatch to children.

Internal State: CalculatorState via useReducer.

Data Flow: User Input (Button or Keyboard) → dispatch(Action) → reducer(state, action) → new state → re-render children.

components/display/expression-display.tsx (Client Component)

Responsibility: Renders the list of tokens in state.tokens as formatted mathematical expression. Handles scrolling for long expressions.

Props: tokens: Token[], error: string | null.

State: None.

components/display/result-display.tsx (Client Component)

Responsibility: Shows the live evaluation preview or the final computed result. Displays contextual error message. Handles font-size scaling for overflow.

Props: result: number | null, error: string | null, isLive: boolean.

State: None.

components/keypad/keypad.tsx (Client Component)

Responsibility: Maps button-config data to ButtonBase components arranged via CSS Grid. Groups buttons visually.

Props: onAction: (action: Action) => void, activeOperator: string | null.

State: None.

components/keypad/button-base.tsx (Client Component)

Responsibility: Accessible, styled button. Handles active state highlighting. Calls onAction with appropriate Action object.

Props: label: string, action: Action, group: 'digit' | 'operator' | 'function' | 'control', isActive: boolean, onAction: (action: Action) => void.

State: None.

components/keypad/button-config.ts (Static Data, not a Component)

Responsibility: Defines the ordered structure of the keypad: rows, buttons per row, their visual labels, and the corresponding Action type strings.

components/error-boundary.tsx (Client Component)

Responsibility: Wraps the main calculator to catch unexpected runtime errors during render. Displays a generic "Something went wrong" message with a reset option.

Props: children: React.ReactNode.

Internal State: hasError: boolean.

Data Flow Narrative

User clicks button "2" or presses keyboard "2".

ButtonBase or keyboard hook calls dispatch({ type: 'APPEND_TOKEN', payload: { type: 'number', value: '2' } }).

reducer appends a digit to the current token in state.tokens or starts a new token.

reducer calls the parsing utility parseAndEvaluate(state.tokens).

Parser returns { result: number, error: string | null }.

reducer updates state.result and state.error.

Calculator re-renders, passing updated tokens, result, and error to display components.

3. State & Logic Design
State Shape
The single CalculatorState object managed by useReducer has this shape:

tokens: An ordered array of Token objects representing the current expression. Empty initially.

result: A nullable number. Contains the live evaluation preview if syntactically complete, or the last computed result. Null if no evaluation possible.

error: A nullable string. Contextual error message ("Division by zero", "Malformed expression", "Unmatched parenthesis"). Null when expression is valid.

history: A nullable number. Stores the last finalized result before a new operator press, enabling chaining.

Token Types

number: { type: 'number', value: string } (value is a string to support decimal construction like "3.14").

operator: { type: 'operator', value: '+' | '-' | '×' | '÷' | '^' }.

function: { type: 'function', value: 'sqrt' | 'nth-root' }.

parenthesis: { type: 'paren', value: '(' | ')' }.

Action Types
All user interactions are described as dispatched actions:

APPEND_DIGIT: payload is a single digit character '0'-'9' or '.'.

SET_OPERATOR: payload is an operator symbol (+, -, ×, ÷, ^).

TOGGLE_SIGN: negates the current number token or result.

APPLY_FUNCTION: payload is 'sqrt' or 'nth-root'. Expects an open parenthesis token right after.

INSERT_PAREN: payload is '(' or ')'.

DELETE_LAST: removes the last token or the last character of a multi-character number token.

CLEAR_ALL: resets state to initial.

CLEAR_ENTRY: clears only the current input number without clearing the stored expression.

EVALUATE: triggers final computation and moves result into the expression as a single token.

State Transition Rules

On APPEND_DIGIT: If the last token is a number, append the digit to its value string. If the last token is an operator or right-parenthesis, push a new number token. Handle single decimal point constraint.

On SET_OPERATOR: If the last token is an operator, replace it (handles operator switching). If the last token is a number and an operation is pending, evaluate the prior part first (implicit equals). Conditions for inserting implicit multiplication before open parenthesis apply.

On EVALUATE: Take the current tokens array, run the full parser and evaluator. On success, set tokens to a single number token of the result, clear other fields. On error, set error.

Parsing Strategy

Algorithm: Shunting-yard for converting infix tokens to postfix (Reverse Polish Notation), followed by a stack-based evaluator for the postfix queue.

Precedence Levels (highest to lowest):

Functions (sqrt, nth-root) and Parentheses
Exponentiation (^) — right-associative
Implicit multiplication (e.g., between a number and a '(' or before a function)
Multiplication (×), Division (÷)
Addition (+), Subtraction (−)
All binary operators are left-associative except ^ which is right-associative.

The parser receives the Token[] array and returns { result: number, error: string | null }.

Edge-Case Handling

Empty expression: Result is null, error is null. Clearing the display is a no-op.

Trailing operator: Live preview suppresses evaluation until a number completes the expression. Shows the expression as-is.

Division by zero: Evaluator detects the operation, returns Infinity logic error, sets error message. Expression remains intact for editing.

Overflow: Evaluator checks result against Number.MAX_SAFE_INTEGER. Sets "Overflow" error.

Unmatched parentheses: Parser detects mismatch in shunting-yard final stack check. Sets "Unmatched parenthesis" error.

Function argument validation: sqrt token must be followed by a valid expression (often inside parentheses). If missing, evaluation step returns error.

4. Styling & UI Strategy
Layout System

Top-level Shell: Full viewport height (h-dvh), flexbox column, preventing unwanted scroll.

Display Area: Flexbox column, flex-shrink-0 to maintain space. Expression area scrolls horizontally on overflow (overflow-x-auto, whitespace-nowrap). Result area uses dynamic font size (text-4xl to text-6xl based on value length).

Button Grid: CSS Grid with grid-cols-4 (or custom columns for function row) and equal fraction units. Gutters using gap-1 or gap-2. Buttons stretch to fill cells (aspect-square on smallest device).

Breakpoints (Mobile-First)

Base (mobile): Single-column layout. Buttons fill the width. Font sizes scaled for comfortable thumb tapping (min h-14).

Tablet (md:): Calculator width constrained to max-w-md, centered on screen. Button cells increase in size.

Desktop (lg:): Button grid gains a dedicated function row. Consider wider aspect ratio for the calculator container (max-w-lg).

Visual Hierarchy

Display Background: Dark neutral (zinc-900), providing high contrast with white text.

Expression Text: Monospaced font (font-mono), smaller size (text-xl), low opacity for secondary hierarchy (text-zinc-400), trail truncation with text-right.

Result Text: Sans-serif, large size (text-5xl), white (text-white), prominent weight (font-light). Error states shown in text-red-400.

Button Categories:

Digits (0-9, .): Neutral background (bg-zinc-700), white text, hover darkens.

Operators (+, -, ×, ÷, ^): Accent color (bg-amber-500), white text. Active state shows inner border or intensity increase.

Functions (√, xⁿ): Muted accent (bg-amber-700).

Controls (C, ⌫, =): Clear/Delete with destructive semantics (bg-red-600). Equals has a strong action color (bg-blue-600).

Keyboard Navigation & Focus

Natural tab order follows left-to-right, top-to-bottom button layout.

Visual focus ring: ring-2 ring-offset-2 ring-blue-400 on focused button.

Global keyboard listener is attached to the document. Key mapping:

0-9, ., +, -, *(mapped to ×), /(mapped to ÷), ^ → respective APPEND_DIGIT or SET_OPERATOR.

Enter → EVALUATE.

Backspace → DELETE_LAST.

Escape → CLEAR_ALL.

(, ) → INSERT_PAREN.

Ensure keyboard inputs do not conflict with default browser backspace navigation by calling preventDefault.

5. Implementation Roadmap for Gemma 4
Context Management Instruction
Implement files sequentially. In each step, you only need to know the shared type interfaces in lib/types.ts and the specific function signature you are building. You may reference the constants file but should not be distracted by component code while building logic, or vice versa.

Step 1: Project Scaffolding & TypeScript Configuration

Create the Next.js application with npx create-next-app@latest calc --typescript --tailwind --eslint --app --src-dir=false.

Enable TypeScript strict mode in tsconfig.json.

Create the exact directory tree as defined in "Project Structure" (all empty files except layout.tsx, page.tsx, globals.css).

Verification checkpoint: npm run dev starts without errors on clean scaffold.

Throughout implementation, the lib/types.ts file serves as the binding contract. When writing any component or logic file, refer only to the type definitions from types.ts and the immediate function signatures from the utilities you are implementing or calling. This ensures consistency across all modular parts.

