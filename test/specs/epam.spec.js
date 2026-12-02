const homePage = require('../pageobjects/home.page');

describe('EPAM website UI tests', () => {
beforeEach(async () => {
await homePage.open();
await browser.setWindowSize(1440, 900);
});

it('Should open Home page and verify title and logo', async () => {
    await expect(browser).toHaveTitle(/EPAM/i);
    await expect(homePage.header.logo).toBeDisplayed();
});

it('Should open search panel and search for "Automation"', async () => {
    await homePage.header.searchFor('Automation');
    await expect(browser).toHaveUrl(expect.stringContaining('/search'));
});

it('Should navigate to Careers page', async () => {
    await homePage.header.careersLink.click();
    await expect(browser).toHaveUrl(expect.stringContaining('/careers'));
    await expect(homePage.mainContent).toBeDisplayed();
});

it('Should navigate to About page', async () => {
    await homePage.header.aboutLink.click();
    await expect(browser).toHaveUrl(expect.stringContaining('/about'));
    await expect(homePage.mainContent).toBeDisplayed();
});

it('Should open language selector menu', async () => {
    await homePage.header.openLanguageMenu();
    await expect(homePage.header.langPanel).toBeDisplayed();
});
});