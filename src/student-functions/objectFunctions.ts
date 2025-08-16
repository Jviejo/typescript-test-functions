// STUDENT IMPLEMENTATION FILE - Object Functions
// Students must implement these functions to pass the tests

export interface Person {
  name: string;
  age: number;
  email: string;
}

export interface Car {
  brand: string;
  model: string;
  year: number;
  color: string;
}

/**
 * Test 5: Object Creation
 * Create a Person object with exact values:
 * name: "Juan Pérez", age: 25, email: "juan.perez@email.com"
 */
export function studentCreatePerson(): Person {
  // TODO: Implement this function
  // return {
  //   name: "Juan Pérez",
  //   age: 25,
  //   email: "juan.perez@email.com"
  // };
  
  throw new Error("Function studentCreatePerson not implemented");
}

/**
 * Test 6: Object Modification
 * Modify the age property and return the updated person
 */
export function studentModifyPersonAge(person: Person, newAge: number): Person {
  // TODO: Implement this function
  // person.age = newAge;
  // return person;
  // OR
  // return { ...person, age: newAge };
  
  throw new Error("Function studentModifyPersonAge not implemented");
}

/**
 * Test 7: Object Methods
 * Create a car object with brand: "Toyota", model: "Corolla", year: 2020, color: "Azul"
 * And add a method getDescription() that returns "Toyota Corolla 2020 - Color: Azul"
 */
export function studentCreateCarWithDescription(): Car & { getDescription: () => string } {
  // TODO: Implement this function
  // return {
  //   brand: "Toyota",
  //   model: "Corolla",
  //   year: 2020,
  //   color: "Azul",
  //   getDescription() {
  //     return `${this.brand} ${this.model} ${this.year} - Color: ${this.color}`;
  //   }
  // };
  
  throw new Error("Function studentCreateCarWithDescription not implemented");
}
