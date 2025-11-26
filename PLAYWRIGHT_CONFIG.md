# Playwright Configuration Guide

## Overview
This document explains the Playwright TypeScript configuration and how to use headed/headless modes with the custom JSON reporter.

## playwright.config.ts Breakdown

### Test Configuration
```typescript
testDir: path.join(__dirname, 'tests')  // Location of test files
testMatch: '**/*.spec.ts'               // Test file pattern
outputDir: 'test-results'               // Test artifact output
fullyParallel: true                     // Run tests in parallel
```

### Headless vs Headed Mode

**Headless Mode (Default)**
- Browser runs without UI
- Faster execution
- Suitable for CI/CD pipelines
- Set via `headless: true` in device config

**Headed Mode**
- Browser window visible during test execution
- Slower but useful for debugging
- Enable via CLI: `--headed` flag
- Set via `headless: false` in device config

### Project Configuration

The `projects` array defines different test environments:

```typescript
{
  name: 'chromium',
  use: {
    ...devices['Desktop Chrome'],
    headless: true,  // Change to false for headed mode
  },
}
```

Each project can have:
- Custom viewport size
- Device emulation settings
- Headless/headed preference
- Proxy settings
- Authentication context

### Reporter Configuration

Three reporters are configured:
1. **List Reporter** - Console output
2. **HTML Reporter** - Visual report at `test-results/html/index.html`
3. **Custom JSON Reporter** - Structured JSON at `test-results/results.json`

The custom reporter logs:
- Test name, file, and location
- Pass/fail status with duration
- Error messages and stack traces
- Attached artifacts (screenshots, videos)
- Test summary with total counts

### Test Retry Logic

```typescript
retries: process.env.CI ? 2 : 0  // Retry failed tests on CI only
workers: process.env.CI ? 1 : undefined  // Sequential on CI, parallel locally
```

### Artifacts Collection

```typescript
use: {
  trace: 'on-first-retry',        // Capture trace on first retry
  screenshot: 'only-on-failure',  // Screenshot on test failure
  video: 'retain-on-failure',     // Video on test failure
}
```

## Running Tests

### Command Examples

```bash
# Headless (default)
npm test

# Headed mode
npm run test:headed

# Headed Chromium only
npm run test:headed:chromium

# All browsers headless
npm run test:headless

# Debug mode
npm run test:debug

# UI mode (interactive)
npm run test:ui

# Specific test file
npx playwright test tests/example.spec.ts

# With specific project
npx playwright test --project=firefox

# With pattern matching
npx playwright test -g "should have"
```

## Custom JSON Reporter

Located at `reporters/json-reporter.ts`, implements the Playwright Reporter interface.

### Output Structure

```json
{
  "status": "passed|failed",
  "totalTests": 5,
  "passed": 5,
  "failed": 0,
  "skipped": 1,
  "timedOut": 0,
  "duration": 5432,
  "timestamp": "2025-11-26T21:30:00.000Z",
  "tests": [
    {
      "title": "test name",
      "fullTitle": "Suite > test name",
      "file": "tests/file.spec.ts",
      "line": 10,
      "column": 5,
      "status": "passed|failed|skipped|timedOut",
      "duration": 1234,
      "retry": 0,
      "error": {
        "message": "error message",
        "stack": "stack trace"
      },
      "attachments": [
        {
          "name": "screenshot",
          "contentType": "image/png",
          "path": "path/to/screenshot.png"
        }
      ]
    }
  ]
}
```

### Reporter Features

- **Lifecycle Hooks**: `onBegin()`, `onTestBegin()`, `onTestEnd()`, `onEnd()`
- **Console Output**: Colored emoji indicators for test status
- **File Output**: Structured JSON for programmatic access
- **Error Capture**: Full error stack traces
- **Attachment Tracking**: Screenshot and video references

## TypeScript Configuration

`tsconfig.json` features:
- Strict mode for type safety
- ES2020 target
- Module resolution set to `bundler`
- Path aliases support
- JSX support (React preset)

## Best Practices

1. **Use headed mode for debugging** - Run `npm run test:debug` to use Playwright Inspector
2. **Configure baseURL** - Update baseURL in config to match your dev server
3. **Use custom fixtures** - Create reusable test setup in config
4. **Monitor JSON reports** - Parse `results.json` for CI/CD integration
5. **Manage timeouts** - Adjust timeouts per test or globally as needed
6. **Use UI mode for test development** - `npm run test:ui` for interactive debugging

## Integration with CI/CD

Set environment variable `CI=true` to:
- Enable test retries (2 attempts)
- Use single worker (sequential execution)
- Disable server reuse

Example GitHub Actions:
```yaml
env:
  CI: true
run: npm test
```
