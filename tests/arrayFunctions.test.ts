import {
  studentArrayBasicOperations,
  studentArrayMap,
  studentArrayFilter,
  studentArrayReduce
} from '../src/student-functions/arrayFunctions';

describe('Array Functions Tests', () => {
  
  describe('Test 1: Array Basic Operations', () => {
    it('should create array [1-10], add 11, remove first element', () => {
      const expected = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      
      expect(() => studentArrayBasicOperations()).not.toThrow();
      const result = studentArrayBasicOperations();
      expect(result).toEqual(expected);
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(10);
    });

    it('should handle array operations correctly', () => {
      const result = studentArrayBasicOperations();
      expect(result[0]).toBe(2); // First element should be 2 (after removing 1)
      expect(result[result.length - 1]).toBe(11); // Last element should be 11
    });
  });

  describe('Test 2: Array Map Transformation', () => {
    it('should double each number in [1, 2, 3, 4, 5]', () => {
      const expected = [2, 4, 6, 8, 10];
      
      expect(() => studentArrayMap()).not.toThrow();
      const result = studentArrayMap();
      expect(result).toEqual(expected);
      expect(result.every(num => num % 2 === 0)).toBe(true); // All should be even
    });

    it('should return array of correct length', () => {
      const result = studentArrayMap();
      expect(result.length).toBe(5);
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe('Test 3: Array Filter', () => {
    it('should filter even numbers from [1-10]', () => {
      const expected = [2, 4, 6, 8, 10];
      
      expect(() => studentArrayFilter()).not.toThrow();
      const result = studentArrayFilter();
      expect(result).toEqual(expected);
      expect(result.every(num => num % 2 === 0)).toBe(true); // All should be even
    });

    it('should return correct number of even numbers', () => {
      const result = studentArrayFilter();
      expect(result.length).toBe(5); // 5 even numbers in [1-10]
    });
  });

  describe('Test 4: Array Reduce', () => {
    it('should sum all numbers in [1, 2, 3, 4, 5] to get 15', () => {
      const expected = 15;
      
      expect(() => studentArrayReduce()).not.toThrow();
      const result = studentArrayReduce();
      expect(result).toBe(expected);
      expect(typeof result).toBe('number');
    });

    it('should return a single number value', () => {
      const result = studentArrayReduce();
      expect(Number.isInteger(result)).toBe(true);
      expect(result).toBeGreaterThan(0);
    });
  });

});
