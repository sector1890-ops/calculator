/**
 * Constants related to the calculator logic, such as operator precedence and keyboard mappings.
 */

import { Action } from './types';
export const OPERATOR_PRECEDENCE: Record<string, number> = {
  '+': 1,
  '-': 1,
  '×': 2, // Multiplication
  '÷': 2, // Division
  '^': 3,  // Exponentiation (Highest binary operator)
};

/**
 * Maps keyboard event keys to calculator actions.
 */
export const KEYBOARD_MAP: Record<string, Action['type'] | string> = {
  '0': 'APPEND_DIGIT',
  '1': 'APPEND_DIGIT',
  '2': 'APPEND_DIGIT',
  '3': 'APPEND_DIGIT',
  '4': 'APPEND_DIGIT',
  '5': 'APPEND_DIGIT',
  '6': 'APPEND_DIGIT',
  '7': 'APPEND_DIGIT',
  '8': 'APPEND_DIGIT',
  '9': 'APPEND_DIGIT',
  '.': 'APPEND_DIGIT',

  '+': 'SET_OPERATOR',
  '-': 'SET_OPERATOR',
  '*': 'SET_OPERATOR', // Physical * maps to logical ×
  '/': 'SET_OPERATOR', // Physical / maps to logical ÷
  '^': 'SET_OPERATOR',
  '=': 'EVALUATE',

  '(': 'INSERT_PAREN',
  ')': 'INSERT_PAREN',

  '\b': 'DELETE_LAST', // Backspace
  'Enter': 'EVALUATE',
  'Escape': 'CLEAR_ALL',
};