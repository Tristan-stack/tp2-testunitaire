import { describe, it, expect } from 'vitest';

import { PasswordValidator } from '../src/PasswordValidator';

describe('PasswordValidator', () => {
  it.each([
    ['Abcdefg1!'],
    ['MonMotDePasse9@'],
    ['P4ssw0rdOk#'],
  ] as [string][])('isValid("%s") retourne true', (password) => {
    const validator = new PasswordValidator();
    const result = validator.isValid(password);
    expect(result).toBe(true);
  });

  it.each([
    ['Ab1'],
    ['Abcdef1'],
    ['Aa1!bcd'],
  ] as [string][])('isValid - trop court: "%s" retourne false', (password) => {
    const validator = new PasswordValidator();
    expect(validator.isValid(password)).toBe(false);
  });

  it.each([
    ['abcdefg1'],
    ['monmotdepasse9!'],
  ] as [string][])('isValid - pas de majuscule: "%s" retourne false', (password) => {
    const validator = new PasswordValidator();
    expect(validator.isValid(password)).toBe(false);
  });

  it.each([
    ['ABCDEFG1!'],
    ['MONMOTDEPASSE9#'],
  ] as [string][])('isValid - pas de minuscule: "%s" retourne false', (password) => {
    const validator = new PasswordValidator();
    expect(validator.isValid(password)).toBe(false);
  });

  it.each([
    ['Abcdefgh!'],
    ['MonMotDePasse!'],
  ] as [string][])('isValid - pas de chiffre: "%s" retourne false', (password) => {
    const validator = new PasswordValidator();
    expect(validator.isValid(password)).toBe(false);
  });

  it('isValid - chaine vide retourne false', () => {
    const validator = new PasswordValidator();
    expect(validator.isValid('')).toBe(false);
  });

  it('isValid - exactement 8 caracteres valides retourne true', () => {
    const validator = new PasswordValidator();
    expect(validator.isValid('Aa1!bcde')).toBe(true);
  });

  it('isValid - que des chiffres retourne false', () => {
    const validator = new PasswordValidator();
    expect(validator.isValid('12345678')).toBe(false);
  });

  it('isValid - que des majuscules et un chiffre retourne false', () => {
    const validator = new PasswordValidator();
    expect(validator.isValid('ABCDEFG1')).toBe(false);
  });

  it('isValid - mot de passe tres long valide retourne true', () => {
    const validator = new PasswordValidator();
    expect(validator.isValid('Aaaaaaaaaaaaaaa1!')).toBe(true);
  });

  it('isValid - undefined en entree retourne false', () => {
    const validator = new PasswordValidator();
    expect(validator.isValid(undefined as unknown as string)).toBe(false);
  });

  it('validate - trop court et pas de chiffre retourne les deux erreurs', () => {
    const validator = new PasswordValidator();
    const result = validator.validate('Abc!de');
    expect(result.isValid).toBe(false);
    expect(result.errors).toHaveLength(2);
    expect(result.errors.some((e) => e.includes('8 caracteres'))).toBe(true);
    expect(result.errors.some((e) => e.includes('chiffre'))).toBe(true);
  });

  it('validate - une seule erreur: trop court', () => {
    const validator = new PasswordValidator();
    const result = validator.validate('Aa1!bcd');
    expect(result.isValid).toBe(false);
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0]).toContain('8 caracteres');
  });

  it('validate - une seule erreur: pas de majuscule', () => {
    const validator = new PasswordValidator();
    const result = validator.validate('aaaaaa1!');
    expect(result.isValid).toBe(false);
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0]).toContain('majuscule');
  });

  it('validate - une seule erreur: pas de minuscule', () => {
    const validator = new PasswordValidator();
    const result = validator.validate('AAAAAA1!');
    expect(result.isValid).toBe(false);
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0]).toContain('minuscule');
  });

  it('validate - une seule erreur: pas de chiffre', () => {
    const validator = new PasswordValidator();
    const result = validator.validate('Aaaaaaa!');
    expect(result.isValid).toBe(false);
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0]).toContain('chiffre');
  });

  it('validate - une seule erreur: pas de caractere special', () => {
    const validator = new PasswordValidator();
    const result = validator.validate('Aaaaaaa1');
    expect(result.isValid).toBe(false);
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0]).toContain('caractere special');
  });

  it('isValid - sans caractere special alors que les 4 autres regles sont ok retourne false', () => {
    const validator = new PasswordValidator();
    expect(validator.isValid('Abcdefg1')).toBe(false);
  });

  it('validate - sans caractere special retourne une erreur sur le caractere special', () => {
    const validator = new PasswordValidator();
    const result = validator.validate('Abcdefg1');
    expect(result.isValid).toBe(false);
    expect(result.errors.some((e) => e.includes('caractere special'))).toBe(true);
  });

  it.each(['!', '@', '#', '$', '%', '^', '&', '*'] as const)(
    'isValid - contient le caractere special %s',
    (special) => {
      const validator = new PasswordValidator();
      expect(validator.isValid(`Abcdefg1${special}`)).toBe(true);
    },
  );
});
