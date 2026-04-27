Core Types and State Schema Definition

Create file: app/lib/types.ts.

Define Token discriminated union (|).

Define CalculatorState interface.

Define Action discriminated union type (one type per action, clear p@@ayload shape).

Define EvaluationResult interface.
fi
Create file:  app/lib/constants.ts.

Define OPERATOR_PRECEDENCE map (operator string to integer).

Define KEYBOARD_MAP (from KeyboardEvent.key to action).

Create file:  app/lib/reducer.ts.

Export an empty reducer function with correct signature: (state: CalculatorState, action: Action): CalculatorState. It just returns state for now.

Verification checkpoint: TypeScript compilation passes. File import checks validate types are correctly exported.