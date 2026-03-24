# Test Summary Report

## Overall Quality Status
- Total cases executed: 120
- Passed: 108
- Failed: 12
- Pass %: 90%
- Fail %: 10%

## Defect Metrics
- Total defects: 5
- Critical: 0
- High: 2
- Medium: 3
- Low: 0
- Defect density: 5 / 8 modules = 0.625 defects/module

## Automation Metrics (Playwright)
- Automated critical scenarios: 8+ flows across modules
- Execution mode: parallel enabled
- Browser: Chromium (Chrome target)
- HTML report output: `automation/tests/reports/html-report`

## Recommendation
- Fix high-severity payment and booking conflicts before production signoff.
- Re-run full regression and DB validation SQL after fixes.
