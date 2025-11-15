import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.Select;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.apache.commons.io.FileUtils;

import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.time.Duration;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

public class QuizAutomationTest {
    
    private WebDriver driver;
    private WebDriverWait wait;
    private List<String> testLogs;
    private String screenshotDir;
    private String logFile;
    private int screenshotCounter = 1;
    
    public QuizAutomationTest() {
        testLogs = new ArrayList<>();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss");
        String timestamp = LocalDateTime.now().format(formatter);
        screenshotDir = "test-reports/screenshots_" + timestamp;
        logFile = "test-reports/test-log_" + timestamp + ".txt";
        
        new File(screenshotDir).mkdirs();
        new File("test-reports").mkdirs();
    }
    
    public void setUp() {
        log("Setting up Chrome WebDriver");
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--start-maximized");
        options.addArguments("--disable-notifications");
        
        driver = new ChromeDriver(options);
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        
        log("WebDriver initialized successfully");
    }
    
    public void runTest() {
        try {
            log("========== Quiz Application Automation Test Started ==========");
            
            verifyLandingPage();
            selectQuizOptions();
            startQuiz();
            answerAllQuestions();
            submitQuiz();
            verifyResults();
            
            log("========== Test Completed Successfully ==========");
            
        } catch (Exception e) {
            log("ERROR: Test failed - " + e.getMessage());
            e.printStackTrace();
            takeScreenshot("error");
        } finally {
            saveLogFile();
            tearDown();
        }
    }
    
    public void verifyLandingPage() {
        log("\n--- Step 1: Verify Landing Page ---");
        
        String quizUrl = "file:///" + System.getProperty("user.dir").replace("\\", "/") + "/index.html";
        driver.get(quizUrl);
        
        log("Opened URL: " + driver.getCurrentUrl());
        log("Page Title: " + driver.getTitle());
        
        wait.until(ExpectedConditions.presenceOfElementLocated(By.id("landing-page")));
        
        WebElement landingPage = driver.findElement(By.id("landing-page"));
        if (landingPage.getAttribute("class").contains("active")) {
            log("SUCCESS: Landing page loaded correctly");
        } else {
            log("ERROR: Landing page not active");
        }
        
        takeScreenshot("landing_page");
    }
    
    public void selectQuizOptions() {
        log("\n--- Step 2: Select Quiz Options ---");
        
        WebElement categorySelect = driver.findElement(By.id("category-select"));
        Select category = new Select(categorySelect);
        category.selectByValue("general");
        log("Selected Category: General Knowledge");
        
        WebElement difficultySelect = driver.findElement(By.id("difficulty-select"));
        Select difficulty = new Select(difficultySelect);
        difficulty.selectByValue("easy");
        log("Selected Difficulty: Easy");
        
        takeScreenshot("quiz_options_selected");
    }
    
    public void startQuiz() {
        log("\n--- Step 3: Start Quiz ---");
        
        WebElement startButton = driver.findElement(By.id("start-quiz-btn"));
        log("Clicking 'Start Quiz' button");
        startButton.click();
        
        wait.until(ExpectedConditions.presenceOfElementLocated(By.id("quiz-page")));
        wait.until(ExpectedConditions.attributeContains(By.id("quiz-page"), "class", "active"));
        
        WebElement firstQuestion = driver.findElement(By.id("question-text"));
        log("First question displayed: " + firstQuestion.getText());
        log("SUCCESS: Quiz started successfully");
        
        takeScreenshot("quiz_started");
    }
    
    public void answerAllQuestions() {
        log("\n--- Step 4: Answer All Questions ---");
        
        int[] answers = {2, 2, 2, 1, 2, 1, 1, 3, 1, 2};
        
        for (int i = 0; i < 10; i++) {
            log("\nQuestion " + (i + 1) + ":");
            
            WebElement questionText = driver.findElement(By.id("question-text"));
            log("Question: " + questionText.getText());
            
            List<WebElement> options = driver.findElements(By.className("option"));
            log("Number of options: " + options.size());
            
            for (int j = 0; j < options.size(); j++) {
                log("Option " + (j + 1) + ": " + options.get(j).getText());
            }
            
            int answerIndex = answers[i];
            log("Selecting answer: Option " + (answerIndex + 1));
            
            wait.until(ExpectedConditions.elementToBeClickable(options.get(answerIndex)));
            options.get(answerIndex).click();
            
            wait.until(ExpectedConditions.attributeContains(options.get(answerIndex), "class", "selected"));
            log("Answer selected successfully");
            
            takeScreenshot("question_" + (i + 1) + "_answered");
            
            try {
                Thread.sleep(500);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
            
            if (i < 9) {
                WebElement nextButton = driver.findElement(By.id("next-btn"));
                log("Clicking 'Next Question' button");
                nextButton.click();
                
                try {
                    Thread.sleep(500);
                } catch (InterruptedException e) {
                    e.printStackTrace();
                }
            }
        }
        
        log("\nSUCCESS: All questions answered");
    }
    
    public void submitQuiz() {
        log("\n--- Step 5: Submit Quiz ---");
        
        WebElement submitButton = driver.findElement(By.id("submit-btn"));
        log("Clicking 'Submit Quiz' button");
        submitButton.click();
        
        wait.until(ExpectedConditions.presenceOfElementLocated(By.id("result-page")));
        wait.until(ExpectedConditions.attributeContains(By.id("result-page"), "class", "active"));
        
        log("SUCCESS: Quiz submitted successfully");
        takeScreenshot("quiz_submitted");
    }
    
    public void verifyResults() {
        log("\n--- Step 6: Verify Results ---");
        
        try {
            Thread.sleep(1000);
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
        
        WebElement totalScore = driver.findElement(By.id("total-score"));
        WebElement correctAnswers = driver.findElement(By.id("correct-answers"));
        WebElement incorrectAnswers = driver.findElement(By.id("incorrect-answers"));
        WebElement totalTime = driver.findElement(By.id("total-time"));
        
        log("Total Score: " + totalScore.getText());
        log("Correct Answers: " + correctAnswers.getText());
        log("Incorrect Answers: " + incorrectAnswers.getText());
        log("Total Time: " + totalTime.getText());
        
        List<WebElement> questionResults = driver.findElements(By.className("question-result"));
        log("\nDetailed Question Results:");
        log("Total questions analyzed: " + questionResults.size());
        
        for (int i = 0; i < questionResults.size(); i++) {
            WebElement result = questionResults.get(i);
            String resultClass = result.getAttribute("class");
            String status = resultClass.contains("correct") ? "CORRECT" : "INCORRECT";
            log("Question " + (i + 1) + ": " + status);
        }
        
        log("\nSUCCESS: Result analysis page verified");
        takeScreenshot("results_page");
        
        JavascriptExecutor js = (JavascriptExecutor) driver;
        js.executeScript("window.scrollTo(0, document.body.scrollHeight / 2)");
        takeScreenshot("results_charts");
        
        js.executeScript("window.scrollTo(0, document.body.scrollHeight)");
        takeScreenshot("detailed_results");
    }
    
    private void takeScreenshot(String stepName) {
        try {
            TakesScreenshot screenshotDriver = (TakesScreenshot) driver;
            File srcFile = screenshotDriver.getScreenshotAs(OutputType.FILE);
            String fileName = String.format("%02d_%s.png", screenshotCounter++, stepName);
            File destFile = new File(screenshotDir + "/" + fileName);
            FileUtils.copyFile(srcFile, destFile);
            log("Screenshot saved: " + fileName);
        } catch (IOException e) {
            log("ERROR: Failed to capture screenshot - " + e.getMessage());
        }
    }
    
    private void log(String message) {
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("HH:mm:ss"));
        String logMessage = "[" + timestamp + "] " + message;
        System.out.println(logMessage);
        testLogs.add(logMessage);
    }
    
    private void saveLogFile() {
        try {
            FileWriter writer = new FileWriter(logFile);
            writer.write("Quiz Application Automation Test Log\n");
            writer.write("=====================================\n\n");
            
            for (String log : testLogs) {
                writer.write(log + "\n");
            }
            
            writer.close();
            System.out.println("\nTest log saved to: " + logFile);
        } catch (IOException e) {
            System.out.println("ERROR: Failed to save log file - " + e.getMessage());
        }
    }
    
    public void tearDown() {
        if (driver != null) {
            log("\nClosing WebDriver");
            driver.quit();
        }
    }
    
    public static void main(String[] args) {
        QuizAutomationTest test = new QuizAutomationTest();
        test.setUp();
        test.runTest();
    }
}
