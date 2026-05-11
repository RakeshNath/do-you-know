const fs = require('fs');
const path = require('path');

const root = process.cwd();

const requiredPaths = [
  'src/components/layout/AppLayout.js',
  'src/components/layout/ProtectedRoute.js',
  'src/components/navigation/ProfileDropdown.js',
  'src/components/pages/HomePage.js',
  'src/components/pages/HelpPage.js',
  'src/components/forms/LoginForm.js',
  'src/components/forms/JoinGameForm.js',
  'src/config/config.js',
  'src/constants/properties.json',
  'src/auth/AuthContext.js',
  'src/auth/authSession.js',
  '.env.example',
  'README.md',
];

const forbiddenPaths = [
  'src/components/AuthLayout.js',
  'src/components/StandardLayout.js',
  'src/components/AppLayout.js',
  'src/components/ProtectedRoute.js',
  'src/components/ProfileDropdown.js',
  'src/components/HomePage.js',
  'src/components/JoinPage.js',
  'src/components/LoginPage.js',
  'src/components/DashboardPage.js',
  'src/components/CreateQuizPage.js',
  'src/components/ActiveGamesPage.js',
  'src/components/LoginForm.js',
  'src/components/JoinGameForm.js',
  'src/components/LoginForm.test.js',
  'src/components/JoinGameForm.test.js',
  'src/constants/demoAuth.js',
];

const missing = requiredPaths.filter((relPath) => !fs.existsSync(path.join(root, relPath)));
const forbiddenPresent = forbiddenPaths.filter((relPath) => fs.existsSync(path.join(root, relPath)));

if (missing.length > 0) {
  console.error('Required files are missing:');
  missing.forEach((file) => console.error(`- ${file}`));
}

if (forbiddenPresent.length > 0) {
  console.error('Legacy/unused files still present:');
  forbiddenPresent.forEach((file) => console.error(`- ${file}`));
}

if (missing.length > 0 || forbiddenPresent.length > 0) {
  process.exit(1);
}

console.log('Directory structure verification passed.');
