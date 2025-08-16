// Main Test Runner - Executes all 10 test functions and reports results

import { 
  testArrayBasicOperations, 
  testArrayMap, 
  testArrayFilter, 
  testArrayReduce 
} from './arrayFunctions';

import { 
  testObjectCreation, 
  testObjectModification, 
  testObjectMethods 
} from './objectFunctions';

import { 
  testFilterStudents, 
  testMapStudentData, 
  testFindMostExpensiveInStock 
} from './arrayObjectFunctions';

interface TestResult {
  testName: string;
  passed: boolean;
  error?: string;
  expected: any;
  received: any;
}

interface TestSummary {
  totalTests: number;
  passedTests: number;
  failedTests: number;
  successRate: number;
  results: TestResult[];
}

function runAllTests(): TestSummary {
  console.log('🚀 Iniciando Tests de TypeScript - Arrays, Objetos y Arrays de Objetos\n');
  console.log('=' .repeat(70));
  
  const tests = [
    { name: 'Test 1: Array Basic Operations', func: testArrayBasicOperations },
    { name: 'Test 2: Array Map Transformation', func: testArrayMap },
    { name: 'Test 3: Array Filter', func: testArrayFilter },
    { name: 'Test 4: Array Reduce', func: testArrayReduce },
    { name: 'Test 5: Object Creation', func: testObjectCreation },
    { name: 'Test 6: Object Modification', func: testObjectModification },
    { name: 'Test 7: Object Methods', func: testObjectMethods },
    { name: 'Test 8: Filter Students (Array of Objects)', func: testFilterStudents },
    { name: 'Test 9: Map Student Data (Array of Objects)', func: testMapStudentData },
    { name: 'Test 10: Find Most Expensive Product (Complex)', func: testFindMostExpensiveInStock }
  ];

  const results: TestResult[] = [];
  let passedTests = 0;

  tests.forEach((test, index) => {
    console.log(`\n📋 Ejecutando ${test.name}...`);
    
    try {
      const result = test.func();
      const testResult: TestResult = {
        testName: test.name,
        passed: result.passed,
        error: result.error,
        expected: result.expected,
        received: result.received
      };
      
      results.push(testResult);
      
      if (result.passed) {
        console.log(`✅ PASÓ: ${test.name}`);
        passedTests++;
      } else {
        console.log(`❌ FALLÓ: ${test.name}`);
        if (result.error) {
          console.log(`   Error: ${result.error}`);
        }
        console.log(`   Esperado: ${JSON.stringify(result.expected, null, 2)}`);
        console.log(`   Recibido: ${JSON.stringify(result.received, null, 2)}`);
      }
    } catch (error) {
      console.log(`💥 ERROR CRÍTICO en ${test.name}: ${error}`);
      results.push({
        testName: test.name,
        passed: false,
        error: `Critical error: ${error}`,
        expected: 'Function execution',
        received: null
      });
    }
  });

  const totalTests = tests.length;
  const failedTests = totalTests - passedTests;
  const successRate = (passedTests / totalTests) * 100;

  console.log('\n' + '=' .repeat(70));
  console.log('📊 RESUMEN DE RESULTADOS');
  console.log('=' .repeat(70));
  console.log(`📈 Tests ejecutados: ${totalTests}`);
  console.log(`✅ Tests exitosos: ${passedTests}`);
  console.log(`❌ Tests fallidos: ${failedTests}`);
  console.log(`📊 Tasa de éxito: ${successRate.toFixed(1)}%`);
  
  if (successRate === 100) {
    console.log('\n🎉 ¡FELICITACIONES! Todos los tests han pasado exitosamente.');
  } else if (successRate >= 70) {
    console.log('\n👍 Buen trabajo, pero hay algunos tests que necesitan atención.');
  } else if (successRate >= 50) {
    console.log('\n⚠️  Hay varios tests fallando. Revisa las implementaciones.');
  } else {
    console.log('\n🚨 La mayoría de tests están fallando. Revisa las funciones implementadas.');
  }

  console.log('\n💡 INSTRUCCIONES:');
  console.log('Para que los tests pasen, debes implementar las siguientes funciones en los archivos correspondientes:');
  console.log('📁 arrayFunctions.ts: studentArrayBasicOperations, studentArrayMap, studentArrayFilter, studentArrayReduce');
  console.log('📁 objectFunctions.ts: studentCreatePerson, studentModifyPersonAge, studentCreateCarWithDescription');
  console.log('📁 arrayObjectFunctions.ts: studentFilterHighGrades, studentMapNameAndGrade, studentFindMostExpensiveInStock');

  return {
    totalTests,
    passedTests,
    failedTests,
    successRate,
    results
  };
}

// Execute tests and exit with appropriate code
const summary = runAllTests();

// Exit with error code if any tests failed (for CI/CD integration)
if (summary.failedTests > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
