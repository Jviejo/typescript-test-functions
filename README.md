# 📚 TypeScript Test Functions con Jest - Instrucciones para Estudiantes

## 🎯 Objetivo
Completar 10 funciones de TypeScript que evalúan conocimientos en:
- **Arrays**: Creación, manipulación, transformación
- **Objetos**: Creación, modificación, métodos
- **Arrays de Objetos**: Filtrado, mapeo, búsqueda compleja

## 🚀 Configuración Inicial

1. **Instalar dependencias**:
```bash
npm install
```

2. **Ejecutar tests con Jest**:
```bash
npm test
```

3. **Ejecutar tests en modo watch (recomendado)**:
```bash
npm run test:watch
```

4. **Ver cobertura de código**:
```bash
npm run test:coverage
```

## 📁 Estructura del Proyecto

```
src/
├── student-functions/
│   ├── arrayFunctions.ts           # 🔢 Implementar 4 funciones de arrays
│   ├── objectFunctions.ts          # 🏗️ Implementar 3 funciones de objetos
│   └── arrayObjectFunctions.ts     # 🎯 Implementar 3 funciones de arrays de objetos
tests/
├── arrayFunctions.test.ts          # ✅ Tests de arrays (Jest)
├── objectFunctions.test.ts         # ✅ Tests de objetos (Jest)
└── arrayObjectFunctions.test.ts    # ✅ Tests de arrays de objetos (Jest)
```

## 📋 Funciones a Implementar

### 🔢 Array Functions (4 funciones)
**Archivo**: `src/student-functions/arrayFunctions.ts`

#### 1. `studentArrayBasicOperations()`
- **Objetivo**: Crear array [1-10], agregar 11, remover primer elemento
- **Resultado esperado**: `[2, 3, 4, 5, 6, 7, 8, 9, 10, 11]`
- **Tests**: 2 casos de prueba

#### 2. `studentArrayMap()`
- **Objetivo**: Duplicar cada número del array [1, 2, 3, 4, 5]
- **Resultado esperado**: `[2, 4, 6, 8, 10]`
- **Tests**: 2 casos de prueba

#### 3. `studentArrayFilter()`
- **Objetivo**: Filtrar números pares de [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
- **Resultado esperado**: `[2, 4, 6, 8, 10]`
- **Tests**: 2 casos de prueba

#### 4. `studentArrayReduce()`
- **Objetivo**: Sumar todos los números de [1, 2, 3, 4, 5]
- **Resultado esperado**: `15`
- **Tests**: 2 casos de prueba

### 🏗️ Object Functions (3 funciones)
**Archivo**: `src/student-functions/objectFunctions.ts`

#### 5. `studentCreatePerson()`
- **Objetivo**: Crear objeto Person con datos específicos
- **Resultado esperado**: 
```typescript
{
  name: "Juan Pérez",
  age: 25, 
  email: "juan.perez@email.com"
}
```
- **Tests**: 3 casos de prueba

#### 6. `studentModifyPersonAge(person, newAge)`
- **Objetivo**: Modificar la edad del objeto person
- **Tests**: 2 casos de prueba

#### 7. `studentCreateCarWithDescription()`
- **Objetivo**: Crear objeto Car con método getDescription()
- **Propiedades**: brand: "Toyota", model: "Corolla", year: 2020, color: "Azul"
- **Método**: getDescription() → "Toyota Corolla 2020 - Color: Azul"
- **Tests**: 3 casos de prueba

### 🎯 Array of Objects Functions (3 funciones)
**Archivo**: `src/student-functions/arrayObjectFunctions.ts`

#### 8. `studentFilterHighGrades(students)`
- **Objetivo**: Filtrar estudiantes con calificación >= 8.0
- **Tests**: 3 casos de prueba

#### 9. `studentMapNameAndGrade(students)`
- **Objetivo**: Extraer solo name y grade de cada estudiante
- **Tests**: 3 casos de prueba

#### 10. `studentFindMostExpensiveInStock(products)`
- **Objetivo**: Encontrar el producto más caro que esté en stock
- **Tests**: 4 casos de prueba

## 🛠️ Cómo Trabajar

### Paso 1: Ejecutar Tests
```bash
npm run test:watch
```
Esto ejecutará Jest en modo watch - los tests se ejecutarán automáticamente cada vez que guardes un archivo.

### Paso 2: Ver Resultados de Jest
```
FAIL  tests/arrayFunctions.test.ts
  Array Functions Tests
    Test 1: Array Basic Operations
      ✕ should create array [1-10], add 11, remove first element
      
Error: Function studentArrayBasicOperations not implemented
```

### Paso 3: Implementar Funciones
Ve al archivo correspondiente y reemplaza:
```typescript
throw new Error("Function studentArrayBasicOperations not implemented");
```

Con tu implementación:
```typescript
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
numbers.push(11);
numbers.shift();
return numbers;
```

### Paso 4: Ver Tests Pasar
```
PASS  tests/arrayFunctions.test.ts
  Array Functions Tests
    Test 1: Array Basic Operations
      ✅ should create array [1-10], add 11, remove first element
      ✅ should handle array operations correctly
```

## 📊 Comandos Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm test` | Ejecutar todos los tests una vez |
| `npm run test:watch` | **Recomendado** - Ejecutar tests en modo watch |
| `npm run test:coverage` | Ver cobertura de código |
| `npm run build` | Compilar TypeScript |

## 🎯 Ventajas de Jest

### ✅ Reportes Profesionales
- **Descriptivos**: Cada test tiene un nombre claro
- **Agrupados**: Tests organizados por funcionalidad
- **Detallados**: Errores específicos con ubicación exacta

### 🔄 Modo Watch
- **Auto-reload**: Tests se ejecutan al guardar
- **Rápido**: Solo ejecuta tests afectados
- **Interactivo**: Filtra tests por nombre o archivo

### 📈 Cobertura de Código
- **Líneas cubiertas**: Ve qué código se ejecuta
- **Ramas**: Verifica todas las condiciones
- **Reportes HTML**: Visualización detallada

### 🛠️ IntelliSense
- **Autocompletado**: Jest integrado con TypeScript
- **Debugging**: Breakpoints en tests
- **Navegación**: Saltar entre tests y código

## 📚 Ejemplos de Implementación

### Array Example:
```typescript
export function studentArrayMap(): number[] {
  const numbers = [1, 2, 3, 4, 5];
  return numbers.map(num => num * 2);
}
```

### Object Example:
```typescript
export function studentCreatePerson(): Person {
  return {
    name: "Juan Pérez",
    age: 25,
    email: "juan.perez@email.com"
  };
}
```

### Array of Objects Example:
```typescript
export function studentFilterHighGrades(students: Student[]): Student[] {
  return students.filter(student => student.grade >= 8.0);
}
```

## 🎯 Criterios de Evaluación

- ✅ **Tests Pasan**: Todos los casos de prueba deben pasar
- ✅ **Tipos Correctos**: Uso apropiado de TypeScript
- ✅ **Métodos Apropiados**: map, filter, reduce según corresponda
- ✅ **Estructura**: Objetos con propiedades correctas

## 🚨 Solución de Problemas

### "Function not implemented"
- La función aún tiene el `throw new Error(...)`
- Reemplázala con tu implementación

### Tests fallan después de implementar
- Verifica que el resultado sea **exactamente** igual al esperado
- Revisa tipos de datos (string vs number)
- Comprueba la estructura de objetos

### Jest no encuentra archivos
- Verifica que los archivos estén en `src/student-functions/`
- Ejecuta `npm install` si hay problemas de dependencias

## 🏆 Estado de Progreso

Ejecuta `npm run test:coverage` para ver tu progreso:

```
Test Suites: 3 passed, 3 total
Tests:       26 passed, 26 total
Coverage:    100% lines, 100% functions
```

¡Buena suerte! 🍀