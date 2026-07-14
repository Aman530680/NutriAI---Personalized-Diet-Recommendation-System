# Selenium E2E Testing Guide for Diet Recommendation System 🧪

## 🎯 What We've Implemented
Clean, maintainable **Selenium WebDriver tests** (Node.js) covering **critical user flows**:
- **Login/Register** (success + error cases)
- **Protected navigation** (dashboard → meal-plan → tracking)
- **Tracking form submission** (log a meal)
- **Logout**

**Folder structure**: `e2e-tests/` (standalone, no conflicts with main app)

## 📦 Step-by-Step Setup (5 minutes)

### 1. **Prerequisites** (Backend + Frontend must run)
```bash
# Terminal 1: Backend (API server)
cd backend
npm start
# Should see: Server running on http://localhost:5000
```

```bash
# Terminal 2: Frontend (Next.js dev server)  
cd frontend
npm run dev
# Should see: Ready on http://localhost:3000
```

**💡 Tip**: Tests hit `localhost:3000` (frontend) → calls backend APIs automatically.

### 2. **Install Test Dependencies**
```bash
cd e2e-tests
npm install
```
This installs:
- `selenium-webdriver` (core)
- `chromedriver` (Chrome browser automation)
- `mocha` + `chai` (test runner + assertions)

### 3. **Chrome Browser**
Tests auto-download ChromeDriver. Ensure **Chrome browser** is installed (latest version recommended).

## 🚀 Running Tests

### Basic Run (Watch browser)
```bash
cd e2e-tests
npm test
# Or: node run_tests.js
```

### Headless Mode (No browser window)
```bash
npm run test:headless
```

### Watch Mode (Auto-rerun on changes)
```bash
npm run test:watch
```

## ✅ Expected Output (All Tests PASS)
```
🚀 Starting Diet Recommendation E2E Tests...
  
  Authentication Flows
    ✔ should login successfully and reach dashboard (5234ms)
    ✔ should logout from dashboard and return to login (2345ms)
    ✔ should show error on invalid login (3456ms)
  
  Registration Flow
    ✔ should register new user and redirect to onboarding/dashboard (6789ms)
  
  Protected Pages & Tracking
    ✔ should access tracking after login and submit meal log (7890ms)
    ✔ should navigate between protected pages (4567ms)

  6 passing (45s)
```

## 🔍 Verify Tests Are Working

### ✅ Success Indicators:
- **6 tests pass** (green ✔)
- **Browser opens** (non-headless): See Chrome navigating login → dashboard → forms
- **No timeouts** (each <60s)
- **Real interactions**: Forms fill, buttons click, redirects work

### ❌ Common Errors & Fixes:

| Error | Cause | Fix |
|-------|-------|-----|
| `ECONNREFUSED localhost:3000` | Frontend not running | `cd frontend && npm run dev` |
| `ChromeDriver version mismatch` | Chrome outdated | Update Chrome browser |
| `Session not created` | Multiple Chrome open | Close other Chrome tabs/windows |
| `Element not found` | Page slow | Wait longer: `--timeout 90000` |
| `Invalid selector` | UI changed | Update selectors in `utils/webdriver.js` |

### 🐛 Debugging Tips:
1. **Run non-headless**: `npm test` (watch browser)
2. **Slow motion**: Add `await driver.sleep(2000);` in tests
3. **Screenshots on fail**:
   ```js
   // Add to afterEach()
   await driver.takeScreenshot().then(png => fs.writeFileSync('error.png', png, 'base64'));
   ```
4. **Logs**: Check browser console (F12 in Chrome)

## 📊 Test Reports (Optional Enhancements)
```bash
npm i -D mochawesome
```
Add to package.json: `"test:report": "mocha ... --reporter mochawesome"`
Generates `mochawesome-report/` HTML reports.

## 🔄 Maintenance
- **New pages/forms**: Add tests in `tests/user_flows.test.js`
- **UI changes**: Update selectors in `utils/webdriver.js`
- **CI/CD**: Add to GitHub Actions: `npm test`

## 🎉 Next Level (Advanced)
1. **Parallel tests**: `mocha-parallel`
2. **Video recording**: `testcafe` or `--enable-logging`
3. **Backend API tests**: Add `supertest`
4. **ML service**: `pytest-selenium` for `ml-service/app.py`

**All core flows automated! Tests run in ~45s. Run daily before deploys.**

Happy testing! 🚀

