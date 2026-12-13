function remediate(results, content) {
  let remediatedContent = content;
  const fixes = [];

  const missingAltViolations = results.violations.find(v => v.id === 'image-alt');
  
  if (missingAltViolations) {
    missingAltViolations.nodes.forEach(node => {
      const originalHtml = node.html;
      if (originalHtml && originalHtml.includes('<img')) {
        const fixedHtml = originalHtml.replace('<img ', '<img alt="MISSING_ALT_TEXT" ');
        remediatedContent = remediatedContent.replace(originalHtml, fixedHtml);
        fixes.push({
          rule: 'image-alt',
          original: originalHtml,
          fixed: fixedHtml
        });
      }
    });
  }

  const emptyLinkViolations = results.violations.find(v => v.id === 'link-name');
  
  if (emptyLinkViolations) {
    emptyLinkViolations.nodes.forEach(node => {
      const originalHtml = node.html;
      if (originalHtml && originalHtml.includes('<a ')) {
        const fixedHtml = originalHtml.replace('</a>', 'Missing Link Text</a>');
        remediatedContent = remediatedContent.replace(originalHtml, fixedHtml);
        fixes.push({
          rule: 'link-name',
          original: originalHtml,
          fixed: fixedHtml
        });
      }
    });
  }

  return { fixes, remediatedContent };
}

module.exports = { remediate };
