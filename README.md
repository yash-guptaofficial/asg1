# Playwright TypeScript Test Framework

A comprehensive Playwright testing setup with TypeScript support, custom JSON reporter, and multi-browser testing capabilities.

## Project Structure

```
asg-1/
├── tests/                    # Test files
│   ├── example.spec.ts      # Example test suite
│   └── validation.spec.ts   # Validation test suite
├── reporters/               # Custom reporters
│   └── json-reporter.ts     # JSON reporter implementation
├── test-results/            # Test output and artifacts
│   ├── html/               # HTML report
│   └── results.json        # JSON test results
├── playwright.config.ts    # Playwright configuration
├── tsconfig.json          # TypeScript configuration
├── package.json           # Project dependencies
└── README.md             # This file
```

## Features

✅ **TypeScript Support** - Full TypeScript configuration with strict mode
✅ **Multiple Browsers** - Test on Chromium, Firefox, WebKit, Edge, and Chrome
✅ **Custom JSON Reporter** - Detailed test results in JSON format
✅ **Headed & Headless Modes** - Easy switching between UI and headless execution
✅ **Test Artifacts** - Screenshots, videos, and traces on failure
✅ **HTML Reports** - Visual test report generation
✅ **Retry Logic** - Automatic retry on CI environments
✅ **Parallel Execution** - Tests run in parallel for faster execution

## Installation

```bash
# Install dependencies
npm install

# Install browsers
npx playwright install
```

## Running Tests

### Headless Mode (Default)
```bash
# Run all tests in headless mode
npm test

# Run specific browser
npm test -- --project=chromium
```

### Headed Mode
```bash
# Run tests with visible browser window
npm run test:headed

# Run specific browser in headed mode
npm run test:headed:chromium
```

### Debug Mode
```bash
# Run with Playwright Inspector
npm run test:debug

# Run with UI Mode
npm run test:ui
```

### Code Generation
```bash
# Generate test code by recording actions
npm run codegen
```

## Configuration Options

### Playwright Config (`playwright.config.ts`)

The configuration file supports:

- **Headless Mode**: Set `headless: true/false` in project device configurations
- **Timeouts**: Global timeout of 30 seconds, expect timeout of 5 seconds
- **Retries**: 2 retries on CI, 0 on local
- **Workers**: Parallel execution with configurable worker count
- **Reporters**: 
  - `list` - Console output
  - `html` - Visual HTML report
  - `json-reporter.ts` - Custom JSON reporter
- **Artifacts**:
  - Screenshots on failure
  - Videos on failure
  - Traces on first retry

### Custom JSON Reporter

The JSON reporter logs comprehensive test results to `test-results/results.json`:

```json
{
  "status": "passed",
  "totalTests": 5,
  "passed": 5,
  "failed": 0,
  "skipped": 1,
  "timedOut": 0,
  "duration": 5432,
  "timestamp": "2025-11-26T21:30:00.000Z",
  "tests": [
    {
      "title": "should have title",
      "fullTitle": "Example Tests > should have title",
      "file": "tests/example.spec.ts",
      "line": 3,
      "status": "passed",
      "duration": 1234,
      "retry": 0,
      "error": null,
      "attachments": []
    }
  ]
}
```

## Environment Variables

- `CI` - Set to enable CI mode (retries, limited workers)

## CLI Examples

```bash
# Run tests in headed mode
npx playwright test --headed

# Run tests with UI mode
npx playwright test --ui

# Run specific test file
npx playwright test tests/example.spec.ts

# Run tests matching pattern
npx playwright test -g "should have"

# Run on specific project
npx playwright test --project=chromium

# Debug mode
npx playwright test --debug
```

## Project Highlights

### TypeScript Configuration
- Strict mode enabled for type safety
- ES2020 target with proper module resolution
- Path aliases support ready for extension

### Test Structure
- Organized test suites using `test.describe()`
- Clear test naming conventions
- Example test cases for different scenarios

### Reporter Implementation
- Implements `@playwright/test/reporter` interface
- Captures comprehensive test metadata
- Generates both console and JSON output
- Color-coded console output with status indicators

### Browser Support
- Chromium (Edge, Chrome)
- Firefox
- WebKit (Safari)
- Chrome-specific device
- Edge-specific device

## Next Steps

1. **Add Tests** - Create test files following the pattern in `tests/`
2. **Configure Base URL** - Update `baseURL` in `playwright.config.ts` for your app
3. **Customize Reporter** - Extend `reporters/json-reporter.ts` for custom logic
4. **Set Up CI/CD** - Configure environment variable `CI=true` for CI systems
5. **Add Fixtures** - Create custom fixtures in `playwright.config.ts` for reusable logic

## Troubleshooting

**Tests timeout**: Increase `timeout` in `playwright.config.ts`
**Browser not found**: Run `npx playwright install`
**Port conflicts**: Change `baseURL` port in config
**JSON reporter not generating**: Check `test-results/` directory exists

## Resources

- [Playwright Documentation](https://playwright.dev)
- [TypeScript Setup](https://playwright.dev/docs/intro)
- [API Reference](https://playwright.dev/docs/api/class-test)
- [Configuration Options](https://playwright.dev/docs/test-configuration)
