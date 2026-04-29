# Project Structure
- app/ – calculator page route, renders main calculator component
- components/ – calculator/, display/, button/, layout/
- lib/ – types.ts, parser.ts, utils.ts
- styles/ – globals.css, calculator.css
- .agents/plan/ – implementation.md (the plan file itself)
- next.config.js – enables app router, tailwind config
- tailwind.config.js – Tailwind CSS configuration
- package.json – scripts, dependencies (next, react, react-dom, typescript, tailwindcss)

# Component Architecture
- Calculator (Client Component) – root component managing UI state and user interactions
- Display (Client Component) – renders current expression and result, pure presentation
- Button (Client Component) – individual button with role and handler, grouped via Layout
- Layout (Client Component) – arranges buttons in grid, handles responsive column count
- Toolbar (Client Component) – optional header/footer for theming or mode switch
- (All components classified as Client Components as they need interactivity)

# State & Logic Design
- State shape: { expression: string, result: number | null, error: string | null, lastComputed: string | null, isError: boolean }
- Tokens: NUMBER, OPERATOR, FUNCTION, PARENTHESIS, equals
- Action types: APPEND_TOKEN, CLEAR, BACKSPACE, EVALUATE, SET_ERROR
- Parsing uses shunting‑yard algorithm with precedence table; converts infix to postfix then evaluates
- Edge cases: empty expression → error, trailing operator → error, division by zero → error, unmatched parentheses → error

# Styling & UI Strategy
- Layout: CSS Grid for button matrix, flex column for display area
- Mobile breakpoint: single‑column display, larger tap targets
- Desktop breakpoint: expanded grid with additional scientific functions
- Visual hierarchy: expression text monospaced, scrollable; result text larger, highlighted; operator buttons distinct color; functional buttons (clear, evaluate) accentuated
- Keyboard: navigation follows natural order, focus ring visible, ARIA labels on buttons and display

# Implementation Roadmap for Gemma 4
- Step 1: Scaffold Next.js app with TypeScript and Tailwind, verify dev server runs
- Step 2: Create shared types file (expression, token, state) and commit
- Step 3: Implement parser utility (pure functions) handling shunting‑yard and evaluation; write unit tests for basic expressions
- Step 4: Build Display component rendering expression and result, integrate with parser state
- Step 5: Create Button and Layout components, wire up click handlers for token appending
- Step 6: Add keyboard event listeners for digit, operator, Enter, Escape, Backspace keys
- Step 7: Implement error handling and edge‑case validation, display user‑friendly messages
- Step 8: Apply accessibility attributes and responsive styling, perform final visual QA
- After each step verify checkpoint (e.g., after step 3 parser handles '2+3*4' → 14) before proceeding.
- Save this plan to .agents/plan/implementation.md