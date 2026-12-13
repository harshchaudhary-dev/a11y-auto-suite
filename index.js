const fs = require('fs');
const path = require('path');
const { scanPage } = require('./src/scanner');
const { generateReport } = require('./src/reporter');
const { remediate } = require('./src/remediator');

async function main() {
  const url = process.argv[2];

  if (!url || !url.startsWith('http')) {
    console.error('❌ Please provide a valid URL. Example: npm run scan -- https://example.com');
    process.exit(1);
  }

  try {
    const { results, content } = await scanPage(url);
    const { fixes, remediatedContent } = remediate(results, content);
    const passed = generateReport(results, fixes);

    if (fixes.length > 0) {
      fs.writeFileSync(path.join(__dirname, 'remediated.html'), remediatedContent);
      console.log('📁 Remediated HTML saved to remediated.html');
    }

    if (!passed) {
      process.exit(1);
    }
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
}

main();
