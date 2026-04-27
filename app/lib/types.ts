/**
 * Shared TypeScript interfaces for the calculator application state and actions.
 */

export type Token = {
  type: 'number' | 'operator' | 'function' | 'paren';
  value: string; // Use string for number values to handle multi-character decimals like "3.14"
};

export interface CalculatorState {
  tokens: Token[];
  result: number | null;
  error: string | null;
  history: number | null;
}

/**
 * Discriminated union for all possible user interactions and state transitions.
 */
export type Action = 
  | { type: 'APPEND_DIGIT'; payload: string } // Digit or '.'
  | { type: 'SET_OPERATOR'; payload: '+' | '-' | '×' | '÷' | '^' }
  | { type: 'TOGGLE_SIGN' }
  | { type: 'APPLY_FUNCTION'; payload: 'sqrt' | 'nth-root' }
  | { type: 'INSERT_PAREN'; payload: '(' | ')' }
  | { type: 'DELETE_LAST' }
  | { type: 'CLEAR_ALL' }
  | { type: 'CLEAR_ENTRY' }
  | { type: 'EVALUATE' };

export interface EvaluationResult {
  result: number;
  error: string | null;
}