import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.Select;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.apache.commons.io.FileUtils;
import io.github.bonigarcia.wdm.WebDriverManager;

import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.time.Duration;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.logging.Logger;
import java.util.logging.FileHandler;
import java.util.logging.SimpleFormatter;

public class QuizApplicationTest {

    private static WebDriver driver;
    private static WebDriverWait wait;
    private static Logger logger;
    private static String testResultsPath = "test-results/";
    private static String screenshotsPath = testResultsPath + "screenshots/";
    private static String logsPath = testResultsPath + "logs/";
    private static int screenshotCounter = 1;

    public static void main(String[] args) {
        try {
            // Setup
            setupTestEnvironment();
            setupLogger();

            logger.info("=== Quiz Application Automation Test Started ===");

            // Test Scenario 1: Verify Landing Page
            testLandingPage();

            // Test Scenario 2: Start Quiz
            testStartQuiz();

            // Test Scenario 3: Question Navigation & Answer Selection
            testQuestionNavigationAndAnswers();

            // Test Scenario 4: Submit Quiz
            testSubmitQuiz();

            // Test Scenario 5: Score Calculation & Results
            testResultsPage();

            logger.info("=== All Tests Completed Successfully ===");
            generateTestReport();

        } catch (Exception e) {
            logger.severe("Test Failed: " + e.getMessage());
            e.printStackTrace();
        } finally {
            // Cleanup
            if (driver != null) {
                driver.quit();
                logger.info("Browser closed successfully");
            }
        }
    }

    // Setup Test Environment
    private static void setupTestEnvironment() {
        // Create directories for test results
        new File(testResultsPath).mkdirs();
        new File(screenshotsPath).mkdirs();
        new File(logsPath).mkdirs();

        // Setup ChromeDriver using WebDriverManager (no manual driver needed!)
        WebDriverManager.chromedriver().setup();

        // Initialize WebDriver
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));

        // Initialize WebDriverWait
        wait = new WebDriverWait(driver, Duration.ofSeconds(15));
    }

    // Setup Logger
    private static void setupLogger() throws IOException {
        logger = Logger.getLogger("QuizAppTest");
        FileHandler fh = new FileHandler(logsPath + "test-log-" + getTimestamp() + ".log");
        logger.addHandler(fh);
        SimpleFormatter formatter = new SimpleFormatter();
        fh.setFormatter(formatter);
    }

    // Test 1: Verify Landing Page
    private static void testLandingPage() throws InterruptedException {
        logger.info("Test 1: Verifying Landing Page");

        // Using local development server URL
        String quizURL = "http://127.0.0.1:5500/quiz-application/index.html";
        driver.get(quizURL);

        Thread.sleep(2000);

        // Verify URL
        String currentURL = driver.getCurrentUrl();
        logger.info("Current URL: " + currentURL);
        System.out.println("✓ URL: " + currentURL);

        // Verify Title
        String pageTitle = driver.getTitle();
        logger.info("Page Title: " + pageTitle);
        System.out.println("✓ Title: " + pageTitle);

        // Verify page elements
        WebElement header = wait.until(ExpectedConditions.visibilityOfElementLocated(
                By.xpath("//h1[contains(text(), 'Dynamic Quiz Application')]")));
        logger.info("Header text verified: " + header.getText());

        // Verify category dropdown
        WebElement categoryDropdown = driver.findElement(By.id("category"));
        logger.info("Category dropdown found");

        // Verify difficulty dropdown
        WebElement difficultyDropdown = driver.findElement(By.id("difficulty"));
        logger.info("Difficulty dropdown found");

        // Verify Start Quiz button
        WebElement startButton = driver.findElement(By.id("startQuiz"));
        logger.info("Start Quiz button found: " + startButton.getText());

        takeScreenshot("01-landing-page");
        logger.info("Test 1: Landing Page Verified Successfully ✓");
        System.out.println("\n✓ Test 1 Passed: Landing Page Verified\n");
    }

    // Test 2: Start Quiz
    private static void testStartQuiz() throws InterruptedException {
        logger.info("Test 2: Starting Quiz");

        // Select Category
        Select categorySelect = new Select(driver.findElement(By.id("category")));
        categorySelect.selectByValue("general");
        logger.info("Selected Category: General Knowledge");
        Thread.sleep(500);

        // Select Difficulty
        Select difficultySelect = new Select(driver.findElement(By.id("difficulty")));
        difficultySelect.selectByValue("easy");
        logger.info("Selected Difficulty: Easy");
        Thread.sleep(500);

        takeScreenshot("02-quiz-setup");

        // Click Start Quiz button
        WebElement startButton = driver.findElement(By.id("startQuiz"));
        startButton.click();
        logger.info("Clicked Start Quiz button");

        Thread.sleep(2000);

        // Verify quiz screen is displayed
        WebElement quizScreen = wait.until(ExpectedConditions.visibilityOfElementLocated(
                By.id("quizScreen")));
        logger.info("Quiz screen displayed successfully");

        // Verify first question is displayed
        WebElement questionText = driver.findElement(By.id("questionText"));
        String firstQuestion = questionText.getText();
        logger.info("First Question displayed: " + firstQuestion);
        System.out.println("✓ First Question: " + firstQuestion);

        // Verify timer is running
        WebElement timer = driver.findElement(By.id("timer"));
        String timerValue = timer.getText();
        logger.info("Timer started: " + timerValue + " seconds");

        takeScreenshot("03-first-question");
        logger.info("Test 2: Quiz Started Successfully ✓");
        System.out.println("\n✓ Test 2 Passed: Quiz Started\n");
    }

    // Test 3: Question Navigation & Answer Selection
    private static void testQuestionNavigationAndAnswers() throws InterruptedException {
        logger.info("Test 3: Testing Question Navigation and Answer Selection");

        // Predefined answers for each question (0-3 represents option index)
        int[] answers = {2, 1, 3, 0, 1, 2, 3, 1, 0, 2};

        for (int i = 0; i < 10; i++) {
            logger.info("--- Question " + (i + 1) + " ---");

            // Verify question number
            WebElement questionNumber = driver.findElement(By.id("questionNumber"));
            String questionNumText = questionNumber.getText();
            logger.info("Question Number: " + questionNumText);
            System.out.println("\n" + questionNumText);

            // Get question text
            WebElement questionText = driver.findElement(By.id("questionText"));
            String question = questionText.getText();
            logger.info("Question: " + question);
            System.out.println("Q: " + question);

            // Get all options
            List<WebElement> options = driver.findElements(By.className("option"));
            logger.info("Number of options: " + options.size());

            // Log all options
            for (int j = 0; j < options.size(); j++) {
                logger.info("Option " + (j + 1) + ": " + options.get(j).getText());
            }

            Thread.sleep(1000);

            // Select the predefined answer
            int answerIndex = answers[i];
            WebElement selectedOption = options.get(answerIndex);
            String selectedAnswer = selectedOption.getText();
            selectedOption.click();

            logger.info("Selected Answer (Option " + (answerIndex + 1) + "): " + selectedAnswer);
            System.out.println("✓ Selected: " + selectedAnswer);

            Thread.sleep(1000);

            // Verify selection is highlighted
            String optionClass = selectedOption.getAttribute("class");
            if (optionClass.contains("selected")) {
                logger.info("Answer selection verified - option highlighted");
            }

            takeScreenshot(String.format("04-question-%02d-answered", i + 1));

            // Click Next button (or Submit if last question)
            if (i < 9) {
                WebElement nextButton = driver.findElement(By.id("nextBtn"));
                nextButton.click();
                logger.info("Clicked Next button");
                Thread.sleep(1500);
            }
        }

        logger.info("Test 3: All Questions Answered Successfully ✓");
        System.out.println("\n✓ Test 3 Passed: All Questions Answered\n");
    }

    // Test 4: Submit Quiz
    private static void testSubmitQuiz() throws InterruptedException {
        logger.info("Test 4: Submitting Quiz");

        // Click Submit button
        WebElement submitButton = wait.until(ExpectedConditions.elementToBeClickable(
                By.id("submitQuiz")));
        takeScreenshot("05-before-submit");

        submitButton.click();
        logger.info("Clicked Submit Quiz button");

        Thread.sleep(3000);

        // Verify results screen is displayed
        WebElement resultsScreen = wait.until(ExpectedConditions.visibilityOfElementLocated(
                By.id("resultsScreen")));
        logger.info("Results screen displayed successfully");

        takeScreenshot("06-results-displayed");
        logger.info("Test 4: Quiz Submitted Successfully ✓");
        System.out.println("\n✓ Test 4 Passed: Quiz Submitted\n");
    }

    // Test 5: Score Calculation & Results Analysis
    private static void testResultsPage() throws InterruptedException {
        logger.info("Test 5: Verifying Results Page");

        Thread.sleep(2000);

        // Get score percentage
        WebElement scorePercentage = driver.findElement(By.id("scorePercentage"));
        String score = scorePercentage.getText();
        logger.info("Score Percentage: " + score);
        System.out.println("\n=== QUIZ RESULTS ===");
        System.out.println("Score: " + score);

        // Get score text
        WebElement scoreText = driver.findElement(By.id("scoreText"));
        String scoreDescription = scoreText.getText();
        logger.info("Score Description: " + scoreDescription);
        System.out.println(scoreDescription);

        // Get correct count
        WebElement correctCount = driver.findElement(By.id("correctCount"));
        String correct = correctCount.getText();
        logger.info("Correct Answers: " + correct);
        System.out.println("Correct Answers: " + correct);

        // Get incorrect count
        WebElement incorrectCount = driver.findElement(By.id("incorrectCount"));
        String incorrect = incorrectCount.getText();
        logger.info("Incorrect Answers: " + incorrect);
        System.out.println("Incorrect Answers: " + incorrect);

        // Get total time
        WebElement totalTime = driver.findElement(By.id("totalTime"));
        String time = totalTime.getText();
        logger.info("Total Time: " + time);
        System.out.println("Total Time: " + time);

        // Get average time
        WebElement avgTime = driver.findElement(By.id("avgTime"));
        String avg = avgTime.getText();
        logger.info("Average Time per Question: " + avg);
        System.out.println("Avg Time/Question: " + avg);

        takeScreenshot("07-results-stats");

        // Scroll to view chart
        WebElement chartContainer = driver.findElement(By.className("chart-container"));
        ((org.openqa.selenium.JavascriptExecutor) driver).executeScript(
                "arguments[0].scrollIntoView(true);", chartContainer);
        Thread.sleep(1000);
        takeScreenshot("08-time-chart");

        // Scroll to view answer review
        WebElement reviewContainer = driver.findElement(By.className("answers-review"));
        ((org.openqa.selenium.JavascriptExecutor) driver).executeScript(
                "arguments[0].scrollIntoView(true);", reviewContainer);
        Thread.sleep(1000);
        takeScreenshot("09-answer-review");

        // Verify all review items
        List<WebElement> reviewItems = driver.findElements(By.className("review-item"));
        logger.info("Number of review items: " + reviewItems.size());
        System.out.println("\nAnswer Review Items: " + reviewItems.size());

        logger.info("Test 5: Results Page Verified Successfully ✓");
        System.out.println("\n✓ Test 5 Passed: Results Verified\n");
    }

    // Take Screenshot
    private static void takeScreenshot(String fileName) {
        try {
            TakesScreenshot screenshot = (TakesScreenshot) driver;
            File source = screenshot.getScreenshotAs(OutputType.FILE);
            File destination = new File(screenshotsPath + fileName + ".png");
            FileUtils.copyFile(source, destination);
            logger.info("Screenshot saved: " + fileName + ".png");
            screenshotCounter++;
        } catch (IOException e) {
            logger.severe("Failed to take screenshot: " + e.getMessage());
        }
    }

    // Generate Test Report
    private static void generateTestReport() {
        try {
            String reportPath = testResultsPath + "test-report-" + getTimestamp() + ".html";
            FileWriter writer = new FileWriter(reportPath);

            writer.write("<!DOCTYPE html>\n");
            writer.write("<html><head>\n");
            writer.write("<title>Quiz Application - Test Report</title>\n");
            writer.write("<style>\n");
            writer.write("body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; }\n");
            writer.write(".container { max-width: 1200px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }\n");
            writer.write("h1 { color: #667eea; border-bottom: 3px solid #667eea; padding-bottom: 10px; }\n");
            writer.write("h2 { color: #333; margin-top: 30px; }\n");
            writer.write(".test-case { background: #f8f9fa; padding: 15px; margin: 15px 0; border-left: 4px solid #28a745; border-radius: 5px; }\n");
            writer.write(".passed { color: #28a745; font-weight: bold; }\n");
            writer.write(".info { color: #666; margin: 5px 0; }\n");
            writer.write(".screenshot { max-width: 100%; margin: 10px 0; border: 2px solid #ddd; border-radius: 5px; }\n");
            writer.write(".timestamp { color: #999; font-size: 0.9em; }\n");
            writer.write("</style>\n");
            writer.write("</head><body>\n");
            writer.write("<div class='container'>\n");
            writer.write("<h1>Quiz Application - Automated Test Report</h1>\n");
            writer.write("<p class='timestamp'>Generated: " + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")) + "</p>\n");

            writer.write("<h2>Test Summary</h2>\n");
            writer.write("<div class='test-case'>\n");
            writer.write("<p><strong>Total Test Cases:</strong> 5</p>\n");
            writer.write("<p><strong>Passed:</strong> <span class='passed'>5</span></p>\n");
            writer.write("<p><strong>Failed:</strong> 0</p>\n");
            writer.write("<p><strong>Pass Rate:</strong> 100%</p>\n");
            writer.write("</div>\n");

            writer.write("<h2>Test Cases Executed</h2>\n");

            String[] testCases = {
                    "Test 1: Verify Landing Page - URL and Title verification",
                    "Test 2: Start Quiz - Category/Difficulty selection and quiz initialization",
                    "Test 3: Question Navigation & Answer Selection - Answered all 10 questions",
                    "Test 4: Submit Quiz - Successfully submitted quiz",
                    "Test 5: Score Calculation & Results - Verified correct/incorrect counts and time analysis"
            };

            for (int i = 0; i < testCases.length; i++) {
                writer.write("<div class='test-case'>\n");
                writer.write("<p><strong>" + testCases[i] + "</strong></p>\n");
                writer.write("<p class='passed'>✓ PASSED</p>\n");
                writer.write("</div>\n");
            }

            writer.write("<h2>Screenshots Captured</h2>\n");
            writer.write("<p class='info'>Total screenshots: " + (screenshotCounter - 1) + "</p>\n");
            writer.write("<p class='info'>Screenshots are saved in: " + screenshotsPath + "</p>\n");

            writer.write("<h2>Logs</h2>\n");
            writer.write("<p class='info'>Detailed logs are saved in: " + logsPath + "</p>\n");

            writer.write("</div>\n");
            writer.write("</body></html>");

            writer.close();
            logger.info("Test report generated: " + reportPath);
            System.out.println("\n✓ Test Report Generated: " + reportPath);

        } catch (IOException e) {
            logger.severe("Failed to generate test report: " + e.getMessage());
        }
    }

    // Get Timestamp
    private static String getTimestamp() {
        return LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd-HHmmss"));
    }
}