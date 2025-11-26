import { Reporter, FullResult, Suite, TestCase, TestResult } from '@playwright/test/reporter';
import fs from 'fs';
import path from 'path';

/**
 * Custom JSON Reporter for Playwright
 * Outputs comprehensive test results in JSON format
 */
class JSONReporter implements Reporter {
  private testResults: any[] = [];
  private startTime: number = 0;
  private outputPath: string;

  constructor() {
    this.outputPath = path.join(process.cwd(), 'test-results', 'results.json');
  }

  onBegin(config: any) {
    this.startTime = Date.now();
    console.log(`🚀 Starting test run at ${new Date().toISOString()}`);
  }

  onTestBegin(test: TestCase, result: TestResult) {
    console.log(`▶️  Running: ${test.title}`);
  }

  onTestEnd(test: TestCase, result: TestResult) {
    const testData = {
      title: test.title,
      fullTitle: test.titlePath().join(' > '),
      file: test.location.file,
      line: test.location.line,
      column: test.location.column,
      status: result.status,
      duration: result.duration,
      retry: result.retry,
      error: result.error ? {
        message: result.error.message,
        stack: result.error.stack,
      } : null,
      attachments: result.attachments.map(att => ({
        name: att.name,
        contentType: att.contentType,
        path: att.path,
      })),
    };

    this.testResults.push(testData);

    const statusIcon = result.status === 'passed' ? '✅' : result.status === 'failed' ? '❌' : '⏭️';
    console.log(`${statusIcon} ${test.title} - ${result.status} (${result.duration}ms)`);
  }

  onEnd(result: FullResult) {
    const endTime = Date.now();
    const duration = endTime - this.startTime;

    const summary = {
      status: result.status,
      totalTests: this.testResults.length,
      passed: this.testResults.filter(t => t.status === 'passed').length,
      failed: this.testResults.filter(t => t.status === 'failed').length,
      skipped: this.testResults.filter(t => t.status === 'skipped').length,
      timedOut: this.testResults.filter(t => t.status === 'timedOut').length,
      duration,
      timestamp: new Date().toISOString(),
      tests: this.testResults,
    };

    // Ensure output directory exists
    const outputDir = path.dirname(this.outputPath);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Write JSON file
    fs.writeFileSync(this.outputPath, JSON.stringify(summary, null, 2));

    // Console summary
    console.log('\n' + '='.repeat(60));
    console.log('📊 TEST SUMMARY');
    console.log('='.repeat(60));
    console.log(`Status: ${result.status}`);
    console.log(`Total Tests: ${summary.totalTests}`);
    console.log(`✅ Passed: ${summary.passed}`);
    console.log(`❌ Failed: ${summary.failed}`);
    console.log(`⏭️  Skipped: ${summary.skipped}`);
    console.log(`⏱️  Timed Out: ${summary.timedOut}`);
    console.log(`Total Duration: ${duration}ms`);
    console.log(`📄 Results saved to: ${this.outputPath}`);
    console.log('='.repeat(60) + '\n');
  }
}

export default JSONReporter;
