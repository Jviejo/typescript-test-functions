// STUDENT IMPLEMENTATION FILE - Array of Objects Functions
// Students must implement these functions to pass the tests

export interface Student {
  id: number;
  name: string;
  age: number;
  grade: number;
  subject: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  inStock: boolean;
}

/**
 * Test 8: Filter Students
 * Filter students with grade >= 8.0
 */
export function studentFilterHighGrades(students: Student[]): Student[] {
  // TODO: Implement this function
  // return students.filter(student => student.grade >= 8.0);
  
  throw new Error("Function studentFilterHighGrades not implemented");
}

/**
 * Test 9: Map Student Data
 * Map students to objects with only name and grade properties
 */
export function studentMapNameAndGrade(students: Student[]): { name: string; grade: number }[] {
  // TODO: Implement this function
  // return students.map(student => ({
  //   name: student.name,
  //   grade: student.grade
  // }));
  
  throw new Error("Function studentMapNameAndGrade not implemented");
}

/**
 * Test 10: Find Most Expensive Product
 * Find the most expensive product that is in stock
 */
export function studentFindMostExpensiveInStock(products: Product[]): Product | null {
  // TODO: Implement this function
  // const inStockProducts = products.filter(product => product.inStock);
  // if (inStockProducts.length === 0) return null;
  // return inStockProducts.reduce((most, current) => 
  //   current.price > most.price ? current : most
  // );
  
  throw new Error("Function studentFindMostExpensiveInStock not implemented");
}
