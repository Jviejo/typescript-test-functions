import {
  studentCreatePerson,
  studentModifyPersonAge,
  studentCreateCarWithDescription,
  Person
} from '../src/student-functions/objectFunctions';

describe('Object Functions Tests', () => {

  describe('Test 5: Object Creation', () => {
    it('should create Person object with exact properties', () => {
      const expected = {
        name: "Juan Pérez",
        age: 25,
        email: "juan.perez@email.com"
      };

      expect(() => studentCreatePerson()).not.toThrow();
      const result = studentCreatePerson();
      expect(result).toEqual(expected);
      expect(typeof result).toBe('object');
      expect(result).not.toBeNull();
    });

    it('should have all required Person properties', () => {
      const result = studentCreatePerson();
      expect(result).toHaveProperty('name');
      expect(result).toHaveProperty('age');
      expect(result).toHaveProperty('email');
      expect(typeof result.name).toBe('string');
      expect(typeof result.age).toBe('number');
      expect(typeof result.email).toBe('string');
    });

    it('should have exact values', () => {
      const result = studentCreatePerson();
      expect(result.name).toBe("Juan Pérez");
      expect(result.age).toBe(25);
      expect(result.email).toBe("juan.perez@email.com");
    });
  });

  describe('Test 6: Object Modification', () => {
    it('should modify person age correctly', () => {
      const originalPerson: Person = {
        name: "María García",
        age: 30,
        email: "maria.garcia@email.com"
      };

      const expected = {
        name: "María García",
        age: 31,
        email: "maria.garcia@email.com"
      };

      expect(() => studentModifyPersonAge(originalPerson, 31)).not.toThrow();
      const result = studentModifyPersonAge(originalPerson, 31);
      expect(result).toEqual(expected);
      expect(result.age).toBe(31);
    });

    it('should preserve other properties', () => {
      const originalPerson: Person = {
        name: "Test User",
        age: 20,
        email: "test@test.com"
      };

      const result = studentModifyPersonAge(originalPerson, 25);
      expect(result.name).toBe("Test User");
      expect(result.email).toBe("test@test.com");
      expect(result.age).toBe(25);
    });
  });

  describe('Test 7: Object Methods', () => {
    it('should create Car object with correct properties and method', () => {
      expect(() => studentCreateCarWithDescription()).not.toThrow();
      const result = studentCreateCarWithDescription();
      
      // Check properties
      expect(result.brand).toBe("Toyota");
      expect(result.model).toBe("Corolla");
      expect(result.year).toBe(2020);
      expect(result.color).toBe("Azul");
      
      // Check method exists and works
      expect(typeof result.getDescription).toBe('function');
      expect(result.getDescription()).toBe("Toyota Corolla 2020 - Color: Azul");
    });

    it('should have all required Car properties', () => {
      const result = studentCreateCarWithDescription();
      expect(result).toHaveProperty('brand');
      expect(result).toHaveProperty('model');
      expect(result).toHaveProperty('year');
      expect(result).toHaveProperty('color');
      expect(result).toHaveProperty('getDescription');
    });

    it('should method return correct format', () => {
      const result = studentCreateCarWithDescription();
      const description = result.getDescription();
      expect(description).toContain("Toyota");
      expect(description).toContain("Corolla");
      expect(description).toContain("2020");
      expect(description).toContain("Azul");
      expect(description).toMatch(/Toyota Corolla 2020 - Color: Azul/);
    });
  });

});
