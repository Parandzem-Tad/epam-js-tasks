const { Given, When, Then } = require('@wdio/cucumber-framework');
const homePage = require('../pageobjects/home.page');

Given('I open the EPAM home page', async () => {
    await homePage.open();
    await browser.setWindowSize(1440, 900);
});

When('I search for {string} in the header', async (keyword) => {
    await homePage.header.searchFor(keyword);
});

When('I click on the {string} link in the header', async (linkName) => {
    if (linkName === 'Careers') {
        await homePage.header.careersLink.click();
    } else if (linkName === 'About') {
        await homePage.header.aboutLink.click();
    }
});

When('I open the language selector menu', async () => {
    await homePage.header.openLanguageMenu();
});

Then('the page title should contain {string}', async (expectedTitle) => {
    await expect(browser).toHaveTitle(new RegExp(expectedTitle, 'i'));
});

Then('the header logo should be displayed', async () => {
    await expect(homePage.header.logo).toBeDisplayed();
});

Then('the current URL should contain {string}', async (expectedUrlPart) => {
    await expect(browser).toHaveUrl(expect.stringContaining(expectedUrlPart));
});

Then('the main content should be displayed', async () => {
    await expect(homePage.mainContent).toBeDisplayed();
});

Then('the language selector panel should be displayed', async () => {
    await expect(homePage.header.langPanel).toBeDisplayed();
});