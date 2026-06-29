const fs = require('fs');
const path = require('path');

console.log('\x1b[36m%s\x1b[0m', '=== Iniciando Pruebas Unitarias de Integración Continua ===\n');

let failedTests = 0;

function runTest(description, testFn) {
  try {
    testFn();
    console.log(`\x1b[32m✔ PASSED:\x1b[0m ${description}`);
  } catch (error) {
    console.error(`\x1b[31m✘ FAILED:\x1b[0m ${description}`);
    console.error(`  Detalle: ${error.message}\n`);
    failedTests++;
  }
}

// Test 1: Verificar existencia de archivos esenciales
runTest('Los archivos esenciales del frontend existen en /src', () => {
  const requiredFiles = [
    'src/index.html',
    'src/styles.css',
    'src/app.js'
  ];
  
  requiredFiles.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Falta el archivo requerido: ${file}`);
    }
  });
});

// Test 2: Verificar la estructura básica de index.html
runTest('index.html tiene una estructura HTML5 válida y contiene elementos clave', () => {
  const htmlPath = path.join(__dirname, 'src/index.html');
  const htmlContent = fs.readFileSync(htmlPath, 'utf8');
  
  if (!htmlContent.includes('<!DOCTYPE html>')) {
    throw new Error('index.html no declara <!DOCTYPE html>');
  }
  if (!htmlContent.includes('styles.css')) {
    throw new Error('index.html no vincula el archivo styles.css');
  }
  if (!htmlContent.includes('app.js')) {
    throw new Error('index.html no vincula el script app.js');
  }
  if (!htmlContent.includes('id="app"')) {
    throw new Error('index.html debe contener un contenedor principal con id="app"');
  }
});

// Test 3: Verificar que el archivo CSS no esté vacío
runTest('styles.css contiene estilos de diseño', () => {
  const cssPath = path.join(__dirname, 'src/styles.css');
  const cssContent = fs.readFileSync(cssPath, 'utf8');
  
  if (cssContent.trim().length < 50) {
    throw new Error('styles.css está vacío o contiene muy pocos estilos');
  }
});

// Test 4: Verificar la validez del script JavaScript
runTest('app.js se puede analizar sintácticamente', () => {
  const jsPath = path.join(__dirname, 'src/app.js');
  const jsContent = fs.readFileSync(jsPath, 'utf8');
  
  // Evaluamos sintaxis básica (sin ejecutar en navegador)
  try {
    new Function(jsContent);
  } catch (e) {
    throw new Error(`Error de sintaxis en app.js: ${e.message}`);
  }
});

console.log('\n----------------------------------------');
if (failedTests === 0) {
  console.log('\x1b[32m%s\x1b[0m', '¡Todas las pruebas pasaron con éxito! Ready for CD.');
  process.exit(0);
} else {
  console.error('\x1b[31m%s\x1b[0m', `Se encontraron ${failedTests} prueba(s) fallida(s). CI fallido.`);
  process.exit(1);
}
