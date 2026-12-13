const chalk = require('chalk');

function generateReport(results, fixes) {
  const violations = results.violations;

  if (violations.length === 0) {
    console.log(chalk.green.bold('\n✅ SUCCESS: No accessibility violations found! This page is WCAG AAA compliant.\n'));
    return true;
  }

  console.log(chalk.red.bold(`\n❌ FAILURE: Found ${violations.length} accessibility violation(s).\n`));

  violations.forEach((violation, index) => {
    console.log(chalk.yellow(`\n[${index + 1}] Rule Violated: ${violation.id}`));
    console.log(chalk.white(`    Impact: ${violation.impact ? violation.impact.toUpperCase() : 'UNKNOWN'}`));
    console.log(chalk.white(`    Description: ${violation.description}`));
    console.log(chalk.white(`    Help: ${violation.helpUrl}`));
    console.log(chalk.cyan(`    Elements affected: ${violation.nodes.length}`));
    
    violation.nodes.forEach(node => {
      console.log(chalk.gray(`      - ${node.html}`));
    });
  });

  if (fixes && fixes.length > 0) {
    console.log(chalk.magenta.bold('\n🔧 AUTO-REMEDIATION GENERATED:'));
    fixes.forEach(fix => {
      console.log(chalk.white(`\nRule: ${fix.rule}`));
      console.log(chalk.red(`- Original: ${fix.original}`));
      console.log(chalk.green(`+ Fixed:    ${fix.fixed}`));
    });
  }

  console.log('\n');
  return false;
}

module.exports = { generateReport };
