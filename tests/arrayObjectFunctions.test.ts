import {
  studentFilterHighGrades,
  studentMapNameAndGrade,
  studentFindMostExpensiveInStock,
  Student,
  Product
} from '../src/student-functions/arrayObjectFunctions';

describe('Array of Objects Functions Tests', () => {

  const sampleStudents: Student[] = [
    { id: 1, name: "Ana", age: 20, grade: 8.5, subject: "Mathematics" },
    { id: 2, name: "Carlos", age: 19, grade: 7.2, subject: "Physics" },
    { id: 3, name: "Elena", age: 21, grade: 9.1, subject: "Chemistry" },
    { id: 4, name: "Diego", age: 18, grade: 6.8, subject: "Biology" },
    { id: 5, name: "Sofía", age: 20, grade: 8.7, subject: "Mathematics" }
  ];

  const sampleProducts: Product[] = [
    { id: 1, name: "Laptop", price: 1200, category: "Electronics", inStock: true },
    { id: 2, name: "Phone", price: 800, category: "Electronics", inStock: false },
    { id: 3, name: "Tablet", price: 600, category: "Electronics", inStock: true },
    { id: 4, name: "Monitor", price: 300, category: "Electronics", inStock: true },
    { id: 5, name: "Keyboard", price: 100, category: "Accessories", inStock: false },
    { id: 6, name: "Mouse", price: 50, category: "Accessories", inStock: true }
  ];

  describe('Test 8: Filter Students with High Grades', () => {
    it('should filter students with grade >= 8.0', () => {
      const expected = [
        { id: 1, name: "Ana", age: 20, grade: 8.5, subject: "Mathematics" },
        { id: 3, name: "Elena", age: 21, grade: 9.1, subject: "Chemistry" },
        { id: 5, name: "Sofía", age: 20, grade: 8.7, subject: "Mathematics" }
      ];

      expect(() => studentFilterHighGrades(sampleStudents)).not.toThrow();
      const result = studentFilterHighGrades(sampleStudents);
      expect(result).toEqual(expected);
      expect(Array.isArray(result)).toBe(true);
    });

    it('should only include students with grade >= 8.0', () => {
      const result = studentFilterHighGrades(sampleStudents);
      expect(result.length).toBe(3);
      result.forEach(student => {
        expect(student.grade).toBeGreaterThanOrEqual(8.0);
      });
    });

    it('should preserve original student object structure', () => {
      const result = studentFilterHighGrades(sampleStudents);
      result.forEach(student => {
        expect(student).toHaveProperty('id');
        expect(student).toHaveProperty('name');
        expect(student).toHaveProperty('age');
        expect(student).toHaveProperty('grade');
        expect(student).toHaveProperty('subject');
      });
    });
  });

  describe('Test 9: Map Student Name and Grade', () => {
    it('should extract only name and grade from students', () => {
      const expected = [
        { name: "Ana", grade: 8.5 },
        { name: "Carlos", grade: 7.2 },
        { name: "Elena", grade: 9.1 },
        { name: "Diego", grade: 6.8 },
        { name: "Sofía", grade: 8.7 }
      ];

      expect(() => studentMapNameAndGrade(sampleStudents)).not.toThrow();
      const result = studentMapNameAndGrade(sampleStudents);
      expect(result).toEqual(expected);
      expect(Array.isArray(result)).toBe(true);
    });

    it('should return objects with only name and grade properties', () => {
      const result = studentMapNameAndGrade(sampleStudents);
      expect(result.length).toBe(5);
      
      result.forEach(item => {
        expect(Object.keys(item)).toEqual(['name', 'grade']);
        expect(typeof item.name).toBe('string');
        expect(typeof item.grade).toBe('number');
      });
    });

    it('should preserve correct values', () => {
      const result = studentMapNameAndGrade(sampleStudents);
      expect(result[0]).toEqual({ name: "Ana", grade: 8.5 });
      expect(result[2]).toEqual({ name: "Elena", grade: 9.1 });
    });
  });

  describe('Test 10: Find Most Expensive Product In Stock', () => {
    it('should find the most expensive product that is in stock', () => {
      const expected = { id: 1, name: "Laptop", price: 1200, category: "Electronics", inStock: true };

      expect(() => studentFindMostExpensiveInStock(sampleProducts)).not.toThrow();
      const result = studentFindMostExpensiveInStock(sampleProducts);
      expect(result).toEqual(expected);
    });

    it('should only consider products that are in stock', () => {
      const result = studentFindMostExpensiveInStock(sampleProducts);
      expect(result).not.toBeNull();
      if (result) {
        expect(result.inStock).toBe(true);
        expect(result.name).toBe("Laptop");
        expect(result.price).toBe(1200);
      }
    });

    it('should return null if no products are in stock', () => {
      const outOfStockProducts: Product[] = [
        { id: 1, name: "Product1", price: 100, category: "Test", inStock: false },
        { id: 2, name: "Product2", price: 200, category: "Test", inStock: false }
      ];

      const result = studentFindMostExpensiveInStock(outOfStockProducts);
      expect(result).toBeNull();
    });

    it('should handle single product correctly', () => {
      const singleProduct: Product[] = [
        { id: 1, name: "OnlyProduct", price: 500, category: "Test", inStock: true }
      ];

      const result = studentFindMostExpensiveInStock(singleProduct);
      expect(result).toEqual(singleProduct[0]);
    });
  });

});
