const fs = require('fs');
const path = require('path');

const readmePath = path.join(process.cwd(), 'README.md');

if (!fs.existsSync(readmePath)) {
  console.error('README.md is missing.');
  process.exit(1);
}

const content = fs.readFileSync(readmePath, 'utf8');
const requiredSections = [
  '# Do You Know - Quiz Portal',
  '## Features',
  '## Configuration',
  '## Testing',
  '## Development Workflow',
];

const missingSections = requiredSections.filter((section) => !content.includes(section));

if (missingSections.length > 0) {
  console.error('README.md is missing required sections:');
  missingSections.forEach((section) => console.error(`- ${section}`));
  process.exit(1);
}

console.log('README verification passed.');
