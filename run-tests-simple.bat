@echo off
echo ===============================================
echo Quiz Application Test Execution (No Maven)
echo ===============================================
echo.

echo Checking Java installation...
java -version
if %errorlevel% neq 0 (
    echo ERROR: Java is not installed or not in PATH
    pause
    exit /b 1
)
echo.

echo Downloading Selenium dependencies...
if not exist "lib" mkdir lib

if not exist "lib\selenium-server-4.15.0.jar" (
    echo Downloading Selenium WebDriver...
    curl -L -o "lib\selenium-server-4.15.0.jar" "https://github.com/SeleniumHQ/selenium/releases/download/selenium-4.15.0/selenium-server-4.15.0.jar"
)

if not exist "lib\commons-io-2.15.0.jar" (
    echo Downloading Commons IO...
    curl -L -o "lib\commons-io-2.15.0.jar" "https://repo1.maven.org/maven2/commons-io/commons-io/2.15.0/commons-io-2.15.0.jar"
)

echo.
echo Compiling test file...
javac -cp ".;lib\*" QuizAutomationTest.java
if %errorlevel% neq 0 (
    echo ERROR: Compilation failed
    pause
    exit /b 1
)
echo Compilation successful!
echo.

echo Running Selenium tests...
echo.
java -cp ".;lib\*" QuizAutomationTest

echo.
echo ===============================================
echo Test execution completed
echo Check test-reports folder for results
echo ===============================================
pause
