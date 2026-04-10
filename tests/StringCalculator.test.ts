import { describe, it, expect } from 'vitest';
import { StringCalculator } from '../src/StringCalculator';

describe('StringCalculator', () => {
 it.each([
  ['', 0],
  ['1', 1],
  ['1,2', 3],
  ['1,2,3', 6],
  ['1,2,3,4,5', 15],
 ] as [string, number][])('add("%s") retourne %d', (input, expected) => {
  const calculator = new StringCalculator();
  const result = calculator.add(input);
  expect(result).toBe(expected);
 });

it('add - nombres avec espaces autour retourne la somme', () => {
 // Arrange
 const calculator = new StringCalculator();
 // Act
 const result = calculator.add('1, 2 , 3');
 // Assert
 expect(result).toBe(6);
});

it('add - undefined en entree retourne 0', () => {
 // Arrange
 const calculator = new StringCalculator();
 // Act
 const result = calculator.add(undefined as any);
 // Assert
 expect(result).toBe(0);
});

it('add - un seul nombre avec virgule finale retourne le nombre', () => {
 // Arrange
 const calculator = new StringCalculator();
 // Act
 const result = calculator.add('7,');
 // Assert
 expect(result).toBe(7);
});

it('add - nombre negatif leve une erreur', () => {
 const calculator = new StringCalculator();
 expect(() => calculator.add('1,-2,3')).toThrow(Error);
 expect(() => calculator.add('1,-2,3')).toThrow('-2');
});

it.each([
 ['//;\n1;2', 3],
 ['//|\n4|5|6', 15],
] as [string, number][])(
 'add("%s") avec delimiteur personnalise retourne %d',
 (input, expected) => {
  const calculator = new StringCalculator();
  const result = calculator.add(input);
  expect(result).toBe(expected);
 },
);

});