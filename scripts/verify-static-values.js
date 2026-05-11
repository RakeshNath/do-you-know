const fs = require('fs');
const path = require('path');

const root = process.cwd();
const srcRoot = path.join(root, 'src');

const excludedPathFragments = [
  `${path.sep}src${path.sep}constants${path.sep}`,
  `${path.sep}src${path.sep}config${path.sep}`,
  '.test.js',
  `${path.sep}src${path.sep}setupTests.js`,
  `${path.sep}src${path.sep}reportWebVitals.js`,
];

const forbiddenLiterals = [
  'demo@doyouknow.app',
  'QuizMaster@2026',
  'doYouKnow:authUser',
  '/assets/images/do-u-know-logo.png',
];

function walk(dirPath) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  let files = [];

  entries.forEach((entry) => {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(walk(fullPath));
    } else if (entry.isFile() && fullPath.endsWith('.js')) {
      files.push(fullPath);
    }
  });

  return files;
}

function shouldSkip(filePath) {
  return excludedPathFragments.some((fragment) => filePath.includes(fragment));
}

function findLineNumber(content, needle) {
  const index = content.indexOf(needle);
  if (index < 0) {
    return -1;
  }

  return content.slice(0, index).split('\n').length;
}

const sourceFiles = walk(srcRoot).filter((filePath) => !shouldSkip(filePath));
const violations = [];

sourceFiles.forEach((filePath) => {
  const content = fs.readFileSync(filePath, 'utf8');

  forbiddenLiterals.forEach((literal) => {
    if (content.includes(literal)) {
      const line = findLineNumber(content, literal);
      const relative = path.relative(root, filePath);
      violations.push(`${relative}:${line} contains \"${literal}\"`);
    }
  });
});

if (violations.length > 0) {
  console.error('Static literals found outside config/constants files:');
  violations.forEach((issue) => console.error(`- ${issue}`));
  process.exit(1);
}

console.log('Static values verification passed.');
