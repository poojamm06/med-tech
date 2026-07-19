const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, 'maternity-tracker');

// Detect package manager (npm or yarn) based on what lockfile exists
let pkgManager = 'npm';
if (fs.existsSync(path.join(targetDir, 'yarn.lock')) || fs.existsSync(path.join(__dirname, 'yarn.lock'))) {
  pkgManager = 'yarn';
}

console.log(`Building project using ${pkgManager} in directory: ${targetDir}`);

try {
  // Install dependencies inside maternity-tracker
  console.log(`Installing dependencies...`);
  execSync(`${pkgManager} install`, { cwd: targetDir, stdio: 'inherit' });

  // Build the project inside maternity-tracker
  console.log(`Running build...`);
  const buildCmd = pkgManager === 'npm' ? 'npm run build' : 'yarn build';
  execSync(buildCmd, { cwd: targetDir, stdio: 'inherit' });

  // Copy dist folder to root dist folder for Render deployment
  const srcDist = path.join(targetDir, 'dist');
  const destDist = path.join(__dirname, 'dist');

  console.log(`Copying build output from ${srcDist} to ${destDist}...`);
  if (fs.existsSync(destDist)) {
    fs.rmSync(destDist, { recursive: true, force: true });
  }
  fs.cpSync(srcDist, destDist, { recursive: true });
  console.log('Build completed successfully!');
} catch (error) {
  console.error('Build process failed:', error);
  process.exit(1);
}
