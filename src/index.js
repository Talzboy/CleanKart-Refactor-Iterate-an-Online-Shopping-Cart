const { runMessyDemo } = require('./iterations/v0_messy');
const { runRefactoredDemo } = require('./iterations/v1_refactored');
const { runStrategyDemo } = require('./iterations/v2_strategy');
const { runPatternsDemo } = require('./iterations/v3_patterns');

function runAll() {
  console.log('===== CLEAN KART REFACTORING JOURNEY =====\n');

  runMessyDemo();
  console.log('\n------------------------------------------\n');

  runRefactoredDemo();
  console.log('\n------------------------------------------\n');

  runStrategyDemo();
  console.log('\n------------------------------------------\n');

  runPatternsDemo();
}

runAll();
