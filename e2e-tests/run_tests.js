#!/usr/bin/env node

/**
 * run_tests.js — convenience wrapper around Mocha
 *
 * Usage:
 *   node run_tests.js            ← headless (default)
 *   HEADLESS=false node run_tests.js  ← visible browser window
 */

const { spawn } = require('child_process');
const path = require('path');

console.log('╔══════════════════════════════════════════════════════╗');
console.log('║     Diet Recommendation System — E2E Test Runner     ║');
console.log('╚══════════════════════════════════════════════════════╝');
console.log('');
console.log('Prerequisites (must all be running before this script):');
console.log('  ✅ Google Chrome installed (any version — Selenium Manager auto-matches)');
console.log('  ✅ Backend : cd backend  && npm start      → http://localhost:5000');
console.log('  ✅ Frontend: cd frontend && npm run dev    → http://localhost:3000');
console.log('');
console.log('Starting tests...\n');

// Use an explicit file path — shell globs are unreliable on Windows with spawn()
const testFile = path.join(__dirname, 'tests', 'user_flows.test.js');

const proc = spawn(
  'npx',
  ['mocha', testFile, '--timeout', '60000', '--exit'],
  {
    stdio: 'inherit',
    shell: true,   // required on Windows so npx resolves correctly
    cwd: __dirname,
    env: { ...process.env } // forward HEADLESS=false if set
  }
);

proc.on('error', (err) => {
  console.error('\n❌  Failed to launch Mocha:', err.message);
  console.error('    Make sure mocha is installed: npm install');
  process.exit(1);
});

proc.on('close', (code) => {
  console.log('');
  if (code === 0) {
    console.log('✅  All tests passed!');
  } else {
    console.log(`❌  ${code} test(s) failed.`);
    console.log('    Tip: confirm both frontend (port 3000) and backend (port 5000) are running.');
  }
  process.exit(code);
});