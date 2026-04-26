You are an expert software architect specializing in modern Next.js and React applications. Your task is to design a complete, production-ready architectural blueprint for a Calculator web application. This blueprint will be handed off to a secondary AI developer (Gemma 4 E4B, 16k context) for step-by-step implementation.

### OBJECTIVE
Produce a precise, unambiguous technical specification that enables incremental implementation without requiring architectural decisions during coding. Optimize for clarity, modularity, and strict adherence to modern Next.js App Router best practices.

### TECHNICAL REQUIREMENTS
- Framework: Next.js (App Router, latest stable)
- Language: TypeScript (strict mode)
- Styling: Tailwind CSS (utility-first, responsive, mobile-first)
- State & Logic: React hooks only (useState/useReducer). No external state libraries or math expression parsers.
- Component Model: Strict separation of Server and Client Components. Keep client boundaries minimal.

### CORE FEATURES
1. Expression Display
   - Show the full mathematical expression in real-time as the user inputs (e.g., "2 + 3 × √4 ^ 2")
   - Separate display areas: current expression (history) and live result preview
   - Support for parentheses and operator precedence visualization

2. Arithmetic Operations
   - Basic: addition (+), subtraction (−), multiplication (×), division (÷)
   - Advanced: exponentiation (^ or xʸ), square root (√), optional: nth-root
   - Decimal numbers, negative values, and chained operations

3. Input & Interaction
   - On-screen button grid with logical grouping (digits, operators, functions, controls)
   - Full keyboard support: digits, operators, Enter (=), Escape (C), Backspace (⌫)
   - Expression editing: backspace to delete last token, clear all, clear entry

4. Evaluation & Error Handling
   - Safe expression parsing and evaluation (no eval(); use recursive descent or shunting-yard logic)
   - Handle edge cases: division by zero, invalid expressions, overflow, unmatched parentheses
   - Display contextual error messages without crashing the UI

5. Accessibility & UX
   - ARIA labels for all interactive elements, focus management, screen-reader friendly output
   - Responsive layout: mobile-first, scales to desktop with larger button grid
   - Visual feedback for active operator, last computed result, and error states

### OUTPUT STRUCTURE (STRICT)
Respond ONLY using the following Markdown sections. Do NOT include code, pseudocode, or inline implementation snippets under any circumstances.

1. **Project Structure**
   - Complete file/directory tree following Next.js App Router conventions
   - One-sentence purpose for each directory/file (e.g., app/page.tsx – main calculator view)

2. **Component Architecture**
   - List of all components with explicit Server/Client classification
   - Responsibilities, expected props, and internal state for each
   - Text-based data flow: User Input → Expression Parser → State Update → Display Render

3. **State & Logic Design**
   - State shape in natural language: { tokens: Token[], currentInput: string, result: number|null, error: string|null, ... }
   - Token types: number, operator, function (sqrt, power), parenthesis
   - Action types and transition rules (e.g., ADD_OPERATOR, APPEND_DIGIT, EVALUATE, UNDO)
   - Parsing strategy recommendation (e.g., shunting-yard algorithm for infix→postfix) and precedence rules
   - Edge-case handling: empty expression, trailing operator, function argument validation

4. **Styling & UI Strategy**
   - Layout system: CSS Grid for button matrix, flex for display area
   - Breakpoints: mobile (single-column display), tablet/desktop (expanded controls)
   - Visual hierarchy: expression (monospace, scrollable), result (prominent), buttons (size/contrast by function)
   - Keyboard navigation order and focus indicators

5. **Implementation Roadmap for Gemma 4**
   - Sequential, dependency-aware steps optimized for a 16k context window:
     1. Project scaffolding + TypeScript config
     2. Core types and state schema definition
     3. Expression parser utility (pure functions, testable)
     4. Display components (expression view, result view)
     5. Button components and input handling
     6. Keyboard event integration
     7. Accessibility enhancements
     8. Error handling and edge-case polish
   - Explicit file creation order and verification checkpoints (e.g., "after step 3, verify parser handles '2+3*4' → 14")
   - Context-management instructions: "Implement one file per step; reference only current file + shared types; avoid re-reading entire blueprint"
   - Guidance on maintaining consistency: use a shared state interface file as single source of truth

### CONSTRAINTS
- ZERO CODE. This is an architecture-only prompt. Any code will break the downstream workflow.
- Keep descriptions concise, deterministic, and machine-readable.
- Ensure the entire output comfortably fits within a 16k token window.
- Assume the implementing agent understands TypeScript/React but requires strict boundaries and incremental tasks.
- Do not recommend external dependencies (no mathjs, no eval), API routes, or backend integrations.
- Use clear headings, bullet points, and consistent terminology throughout.

Break the task into several small steps so that the Gemma 4 E4B Instruct Q4_K_M can handle each step in the context window 16384
Save plan to .agents/plan/implementation.md

