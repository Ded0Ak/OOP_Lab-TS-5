import { Entrepreneur } from '../src/BLL/Entrepreneur';

describe('Entrepreneur', () => {
  describe('Constructor and Validation', () => {
    test('should create entrepreneur with valid data', () => {
      const entrepreneur = new Entrepreneur('Emily', 'Johnson', 'Sweet Dreams', 1000);

      expect(entrepreneur.firstName).toBe('Emily');
      expect(entrepreneur.lastName).toBe('Johnson');
      expect(entrepreneur.getBusinessName()).toBe('Sweet Dreams');
      expect(entrepreneur.getRevenue()).toBe(1000);
    });

    test('should create entrepreneur with default revenue', () => {
      const entrepreneur = new Entrepreneur('Emily', 'Johnson', 'Sweet Dreams');

      expect(entrepreneur.getRevenue()).toBe(0);
    });

    test('should throw error if business name is empty', () => {
      expect(() => new Entrepreneur('Emily', 'Johnson', '', 1000))
        .toThrow('Business name is required');
    });

    test('should throw error if revenue is negative', () => {
      expect(() => new Entrepreneur('Emily', 'Johnson', 'Sweet Dreams', -100))
        .toThrow('Revenue cannot be negative');
    });
  });

  describe('prepareCake', () => {
    test('should prepare cake and increase revenue', () => {
      const entrepreneur = new Entrepreneur('Emily', 'Johnson', 'Sweet Dreams', 100);
      const initialRevenue = entrepreneur.getRevenue();

      const result = entrepreneur.prepareCake(['flour', 'sugar', 'eggs']);

      expect(result).toContain('Sweet Dreams prepared a premium cake');
      expect(result).toContain('Price: $25');
      expect(entrepreneur.getRevenue()).toBe(initialRevenue + 25);
    });

    test('should calculate price correctly based on ingredients', () => {
      const entrepreneur = new Entrepreneur('Emily', 'Johnson', 'Sweet Dreams', 0);

      entrepreneur.prepareCake(['flour', 'sugar', 'eggs', 'butter', 'vanilla']);

      expect(entrepreneur.getRevenue()).toBe(35);
    });
  });

  describe('jumpWithParachute', () => {
    test('should jump successfully', () => {
      const entrepreneur = new Entrepreneur('Emily', 'Johnson', 'Sweet Dreams', 1000);

      const result = entrepreneur.jumpWithParachute(2500);

      expect(result).toContain('took a break and jumped from 2500m altitude');
    });
  });

  describe('addRevenue', () => {
    test('should add revenue correctly', () => {
      const entrepreneur = new Entrepreneur('Emily', 'Johnson', 'Sweet Dreams', 100);

      entrepreneur.addRevenue(500);

      expect(entrepreneur.getRevenue()).toBe(600);
    });

    test('should throw error for negative amount', () => {
      const entrepreneur = new Entrepreneur('Emily', 'Johnson', 'Sweet Dreams', 100);

      expect(() => entrepreneur.addRevenue(-50)).toThrow('Amount cannot be negative');
    });
  });
});