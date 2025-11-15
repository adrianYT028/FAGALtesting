# Quiz Application - Dynamic Quiz with Selenium Automation

A fully functional dynamic quiz application with automated testing using Selenium WebDriver.

## Features

### Quiz Application
- Multiple quiz categories (General Knowledge, Science, History, Technology)
- Three difficulty levels (Easy, Medium, Hard)
- 30-second countdown timer per question
- Dynamic question navigation
- Responsive design for all devices
- Detailed result analysis with charts
- Performance metrics visualization

### Automated Testing
- Complete Selenium WebDriver automation
- Screenshot capture at each step
- Detailed test logging
- Chrome WebDriver integration
- Comprehensive test reports

## Project Structure

```
quiz-application/
├── index.html              # Main HTML file
├── styles.css              # Responsive CSS styles
├── script.js               # JavaScript quiz logic
├── QuizAutomationTest.java # Selenium automation test
├── pom.xml                 # Maven dependencies
└── test-reports/           # Generated test reports and screenshots
```

## Prerequisites

- Java 11 or higher
- Maven 3.6 or higher
- Chrome Browser
- ChromeDriver (matching your Chrome version)

## Setup Instructions

### 1. Install Dependencies

Download ChromeDriver from https://chromedriver.chromium.org/ and add it to your system PATH.

For Maven dependencies, run:
```bash
mvn clean install
```

### 2. Running the Quiz Application

Simply open `index.html` in your web browser to start the quiz application.

### 3. Running Selenium Tests

#### Using Maven:
```bash
mvn clean compile
mvn exec:java -Dexec.mainClass="QuizAutomationTest"
```

#### Using Command Line:
```bash
javac -cp ".;selenium-server-4.15.0.jar;commons-io-2.15.0.jar" QuizAutomationTest.java
java -cp ".;selenium-server-4.15.0.jar;commons-io-2.15.0.jar" QuizAutomationTest
```

#### Using Eclipse:
1. Import project as Maven project
2. Right-click on QuizAutomationTest.java
3. Select Run As > Java Application

#### Using IntelliJ IDEA:
1. Open project in IntelliJ
2. Right-click on QuizAutomationTest.java
3. Click Run 'QuizAutomationTest.main()'

## Test Scenarios Covered

1. **Landing Page Verification**
   - URL and title verification
   - Page load confirmation

2. **Quiz Start**
   - Button click functionality
   - First question display

3. **Question Navigation & Answer Selection**
   - Question text verification
   - Option verification
   - Answer selection for all 10 questions

4. **Quiz Submission**
   - Submit button functionality
   - Results page navigation

5. **Score Calculation & Verification**
   - Correct/incorrect answer count
   - Total score calculation
   - Time spent per question
   - Detailed breakdown analysis

## Test Reports

After running tests, check the `test-reports` folder for:
- **Screenshots**: Captured at each significant step
- **Logs**: Detailed test execution logs with timestamps

## Quiz Categories & Questions

- **General Knowledge**: 10 questions per difficulty level
- **Science**: 10 questions per difficulty level
- **History**: 10 questions per difficulty level
- **Technology**: 10 questions per difficulty level

Total: 120 questions across all categories and difficulties

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript (ES6+)
- Chart.js for data visualization

### Testing
- Java
- Selenium WebDriver
- Maven
- Apache Commons IO

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Edge
- Safari

## Responsive Design

The application is fully responsive and works on:
- Desktop (1920px and above)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## Test Execution Time

Average test execution time: 2-3 minutes depending on system performance

## Screenshots Location

Screenshots are automatically saved to:
`test-reports/screenshots_[timestamp]/`

## Log Files Location

Test logs are saved to:
`test-reports/test-log_[timestamp].txt`
