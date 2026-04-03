import { test, expect } from '@playwright/test';
import dashboardPage from '../pages/dashboardPage';
import testData from '../testdata/dashboardData.json' assert { type: 'json' };

const { credentials, testCases , loginValidation } = testData;


    test.beforeEach(async ({ page }) => {
        const dashboard = new dashboardPage(page);

        // Navigate to the application and validate the URL
        const actualUrl = await dashboard.navigateToApp();
        expect(actualUrl).toMatch(loginValidation.loginURL);

        //Login to the application and validate the page title after login
        const actualPageTitle = await dashboard.loginToApp(credentials.username, credentials.password);  
        expect(actualPageTitle).toMatch(loginValidation.pageTitle);
    });

    testCases.forEach((testCase) => { 
        test(testCase.id + ': ' + testCase.project + ': ' + testCase.description, async ({ page }) => {
            
            const dashboard = new dashboardPage(page);

            // Navigate to the specified project board and validate the header text
            const actualHeader = await dashboard.navigateTo(testCase.project);
            expect(actualHeader).toMatch(testCase.project);  

            // Verify the presence of the task in the specified column
            const isTaskPresent = await dashboard.verifyTaskInColumn(testCase.task, testCase.column);
            expect(isTaskPresent).toBeTruthy();

            // Verify the tags associated with the task
            const matchedTags = await dashboard.verifyTags(testCase.task, testCase.tags);
            expect(matchedTags).toEqual(testCase.tags);

        });
    });
