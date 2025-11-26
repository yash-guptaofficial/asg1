# 🚀 Quick Reference Guide

## Installation
```bash
npm install              # Install dependencies
npx playwright install   # Install browsers
```

## Running Tests

| Command | Purpose |
|---------|---------|
| `npm test` | Run all tests in headless mode (default) |
| `npm run test:headed` | Run tests with visible browser window |
| `npm run test:debug` | Run with Playwright Inspector for debugging |
| `npm run test:ui` | Run with interactive UI mode (recommended for development) |
| `npm run test:headed:chromium` | Run Chromium in headed mode |
| `npm run test:headless` | Run all projects (Chromium, Firefox, WebKit) in headless mode |
| `npm run codegen` | Generate test code by recording browser actions |

## Playwright CLI Examples

```bash
# Run specific test file
npx playwright test tests/example.spec.ts

# Run tests matching pattern
npx playwright test -g "should have"

# Run on specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit

# Run in debug mode
npx playwright test --debug

# Show trace viewer
npx playwright show-trace test-results/trace.zip

# List all tests
npx playwright test --list
```

## Project Configuration

| File | Purpose |
|------|---------|
| `playwright.config.ts` | Main Playwright configuration |
| `tsconfig.json` | TypeScript compiler settings |
| `package.json` | Project dependencies and scripts |
| `reporters/json-reporter.ts` | Custom JSON reporter implementation |

## Test Files Location
- Test files: `tests/` directory
- Test pattern: `*.spec.ts`
- Example tests: `tests/example.spec.ts`, `tests/validation.spec.ts`

## Test Results

| Location | Content |
|----------|---------|
| `test-results/results.json` | JSON formatted test results (custom reporter) |
| `test-results/html/` | HTML test report (built-in reporter) |
| `test-results/` | Screenshots, videos, traces on failure |

## Headed vs Headless Mode

### Headless Mode (Default)
```bash
npm test                              # Default behavior
npx playwright test                   # Explicit headless
```
- No browser UI
- Faster execution
- Suitable for CI/CD
- Set in config: `headless: true`

### Headed Mode
```bash
npm run test:headed                   # CLI shortcut
npx playwright test --headed          # Explicit headed
```
- Browser window visible
- Slower but useful for debugging
- Better for local development
- Set in config: `headless: false`

## Key Features

✅ **Multi-Browser Support**
- Chromium (Chrome/Edge)
- Firefox
- WebKit (Safari)

✅ **Custom JSON Reporter**
- Comprehensive test metrics
- Error details with stack traces
- Artifact references
- CI/CD integration ready

✅ **Artifact Collection**
- Screenshots on failure
- Videos on failure
- Traces on first retry

✅ **Retry Logic**
- 2 retries on CI
- 0 retries locally
- Configurable per test

## Common Tasks

### Run specific test
```bash
npx playwright test tests/example.spec.ts
```

### Debug a failing test
```bash
npm run test:debug
# OR
npx playwright test --debug
```

### Generate test code
```bash
npm run codegen
# Navigate in browser and actions are recorded as code
```

### View HTML report
```bash
npx playwright show-report
```

### Check setup
```bash
bash verify-setup.sh
```

## TypeScript Features

- Strict mode enabled
- Full type safety
- Path resolution: bundler
- Target: ES2020
- JSX support (React)

## Environment Variables

- `CI=true` - Enables CI mode (retries, single worker)
- Can be set for GitHub Actions, GitLab CI, Jenkins, etc.

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Browser not found | Run `npx playwright install` |
| Tests timeout | Increase `timeout` in `playwright.config.ts` |
| Port conflicts | Update `baseURL` in config to different port |
| JSON report not generated | Check `test-results/` directory exists |
| TypeScript errors | Run `npm install` to ensure all types are installed |

## File Structure
```
asg-1/
├── tests/
│   ├── example.spec.ts          # Example tests
│   ├── validation.spec.ts       # Validation tests
│   └── fixtures.ts              # Test setup/teardown
├── reporters/
│   └── json-reporter.ts         # Custom reporter
├── playwright.config.ts         # Configuration
├── tsconfig.json               # TypeScript config
├── package.json                # Dependencies
├── README.md                   # Full documentation
├── PLAYWRIGHT_CONFIG.md        # Config reference
├── SETUP_SUMMARY.md           # Setup summary
├── setup.sh                   # Setup script
└── verify-setup.sh            # Verification script
```

## Documentation Files

- **README.md** - Complete user guide
- **PLAYWRIGHT_CONFIG.md** - Detailed config reference
- **SETUP_SUMMARY.md** - Implementation summary
- **This file** - Quick reference

---

**Last Updated:** Nov 26, 2025
**Playwright Version:** 1.40.0
**TypeScript Version:** 5.3.3
