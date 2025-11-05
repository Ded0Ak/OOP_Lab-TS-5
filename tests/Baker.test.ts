import { Baker } from '../src/BLL/Baker';

describe('Baker', () => {
  describe('Constructor and Validation', () => {
    test('should create baker with valid data', () => {
      const baker = new Baker('John', 'Smith', 5);

      expect(baker.firstName).toBe('John');
      expect(baker.lastName).toBe('Smith');
      expect(baker.getExperience()).toBe(5);
    });

    test('should create baker with default experience', () => {
      const baker = new Baker('John', 'Smith');

      expect(baker.getExperience()).toBe(0);
    });

    test('should throw error if first name is empty', () => {
      expect(() => new Baker('', 'Smith', 5)).toThrow('First name is required');
    });

    test('should throw error if last name is empty', () => {
      expect(() => new Baker('John', '  ', 5)).toThrow('Last name is required');
    });

    test('should throw error if experience is negative', () => {
      expect(() => new Baker('John', 'Smith', -1)).toThrow('Experience cannot be negative');
    });
  });

  describe('getFullName', () => {
    test('should return full name with Baker prefix', () => {
      const baker = new Baker('John', 'Smith', 5);

      const fullName = baker.getFullName();

      expect(fullName).toBe('Baker John Smith');
    });
  });

  describe('prepareCake', () => {
    test('should prepare cake with ingredients', () => {
      const baker = new Baker('John', 'Smith', 5);

      const result = baker.prepareCake(['flour', 'sugar', 'eggs']);

      expect(result).toContain('Baker John Smith prepared a delicious cake');
      expect(result).toContain('flour');
      expect(result).toContain('sugar');
      expect(result).toContain('eggs');
    });

    test('should remove duplicate ingredients', () => {
      const baker = new Baker('John', 'Smith', 5);

      const result = baker.prepareCake(['flour', 'flour', 'sugar']);

      expect(result).toBe('Baker John Smith prepared a delicious cake with: flour, sugar');
    });

    test('should throw error if no ingredients provided', () => {
      const baker = new Baker('John', 'Smith', 5);

      expect(() => baker.prepareCake([])).toThrow('At least one ingredient is required');
    });
  });

  describe('jumpWithParachute', () => {
    test('should jump successfully with valid altitude', () => {
      const baker = new Baker('John', 'Smith', 5);

      const result = baker.jumpWithParachute(3000);

      expect(result).toContain('Baker John Smith successfully jumped from 3000m altitude');
    });

    test('should throw error if altitude is too low', () => {
      const baker = new Baker('John', 'Smith', 5);

      expect(() => baker.jumpWithParachute(400)).toThrow('Altitude too low for safe parachute jump');
    });

    test('should throw error if altitude is too high', () => {
      const baker = new Baker('John', 'Smith', 5);

      expect(() => baker.jumpWithParachute(6000)).toThrow('Altitude too high for recreational jump');
    });

    test('should allow minimum safe altitude', () => {
      const baker = new Baker('John', 'Smith', 5);

      const result = baker.jumpWithParachute(500);

      expect(result).toContain('successfully jumped from 500m');
    });
  });

  describe('gainExperience', () => {
    test('should increase experience', () => {
      const baker = new Baker('John', 'Smith', 5);

      baker.gainExperience(3);

      expect(baker.getExperience()).toBe(8);
    });

    test('should throw error for negative years', () => {
      const baker = new Baker('John', 'Smith', 5);

      expect(() => baker.gainExperience(-1)).toThrow('Years cannot be negative');
    });
  });
});