# playwright_ts
Enterprise-grade Playwright automation framework using TypeScript and Page Object Model (POM). Features include custom fixtures, session storage for fast login, environment-based configuration via .env, secret management, JSON test data, and organized test tagging/annotations.

Key Features
Page Object Model (POM): Clean separation of locators and test logic.

Session Storage: Global setup via auth.setup.ts to save cookies/session state, allowing tests to skip repetitive login steps.

Custom Fixtures: Simplifies test scripts by injecting Page Objects directly into the test hook.

Environment Management: Seamless switching between environments (Dev, QA, Prod) using .env files and cross-env.

Data-Driven Testing: Uses JSON files for managing test input data.

Advanced Tagging: Built-in support for @smoke, @regression, and custom annotations for flexible test execution.

Security: Integrated for secret management via Jenkins/CI environment variables.

📂 Project Structure
Plaintext
├── .auth/                  # Stores session/cookies (gitignored)
├── data/                   # JSON files for test data
├── pages/                  # Page Object Model (POM) classes
├── tests/                  # Test spec files
│   ├── auth.setup.ts       # Global login & session capture
│   └── example.spec.ts     # Actual test scripts
├── fixtures/               # Custom Playwright fixtures
├── .env                    # Environment variables (Secrets)
├── playwright.config.ts    # Main configuration
└── package.json            # Scripts and dependencies

Getting Started
1. Prerequisites
Node.js (v16 or higher)

npm or yarn

2. Installation
Bash
# Clone the repository
git clone https://github.com/pushpyadav86/playwright_ts.git

# Install dependencies
npm install

# Install Playwright Browsers
npx playwright install
3. Environment Setup
Create a .env file in the root directory and add your credentials:
