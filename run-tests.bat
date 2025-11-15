@echo off
echo ===============================================
echo Quiz Application Test Execution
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

echo Checking Maven installation...
mvn -version
if %errorlevel% neq 0 (
    echo ERROR: Maven is not installed or not in PATH
    pause
    exit /b 1
)
echo.

echo Cleaning previous builds...
mvn clean
echo.

echo Compiling project...
mvn compile
if %errorlevel% neq 0 (
    echo ERROR: Compilation failed
    pause
    exit /b 1
)
echo.

echo Running Selenium tests...
echo.
mvn exec:java -Dexec.mainClass="QuizAutomationTest"

echo.
echo ===============================================
echo Test execution completed
echo Check test-reports folder for results
echo ===============================================
pause
