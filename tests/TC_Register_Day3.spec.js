// import {test, expect} from '@playwright/test';      //we can comment this for using fixture when using fixture
import {HomePage} from '../PageObjects/HomePage';
import {RegistrationPage} from '../PageObjects/RegistrationPage';

import testData from '../utils/paraBank.json' assert{type: 'json'};
import {customTest as test, expect} from '../fixtures/testfixture.js';   //we can use this for using fixture when using fixture
import {POManager} from '../PageObjects/POManager';

for(const data of testData) {

test(`@smoke@sanity user registration DataDriven ${data.username}`, async ({page}) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.clickSignIn();   

    const registerPage = new RegistrationPage(page);
    await registerPage.registerNewUser(data.firstName, data.lastName, data.address, data.city, data.state, data.zipCode, data.phone, data.ssn, data.username, data.password);

    // await expect(page).toHaveTitle('The title of page');
    // await expect(page.locator('selector')).toHaveURL('Expected Text');

});
}

test.describe.serial('User Registration Tests', () => {
for(const data of testData) {
test(`user registration POM DataDriven ${data.username}`, async ({page}) => {
    // const homePage = new HomePage(page);
    const pomManager= new POManager(page);

    // await test.step('User Registration', async () => {

    const homePage= pomManager.getHomePage();
    await homePage.goto();
    await homePage.clickSignIn();   
    // })

    // const registerPage = new RegistrationPage(page);
    // await test.step('Fill Registration Form', async () => {
    const registerPage= pomManager.getRegistrationPage();
    await registerPage.registerNewUser(data.firstName, data.lastName, data.address, data.city, data.state, data.zipCode, data.phone, data.ssn, data.username, data.password);

    // await expect(page).toHaveTitle('The title of page');
    // await expect(page.locator('selector')).toHaveURL('Expected Text');

});
}
});
// )}

test.only('@regression user registration', async ({page}) => {
    
    await test.step('User Registration', async () => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.clickSignIn();   
    })

    await test.step('Fill Registration Form', async () => {
    const registerPage = new RegistrationPage(page);
    await registerPage.registerNewUser('John', 'Doe', '123 Main St', 'Anytown', 'Anystate', '12345', '555-1234', '123-45-6789', 'johndoe', 'password123');
    })

});


test('@regressionuser registration Fixture', async ({page, testdataRegistration}) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.clickSignIn();   

    const registerPage = new RegistrationPage(page);
    await registerPage.registerNewUser(testdataRegistration.firstName, testdataRegistration.lastName, testdataRegistration.address, testdataRegistration.city, testdataRegistration.state, testdataRegistration.zipCode, testdataRegistration.phone, testdataRegistration.ssn, testdataRegistration.username, testdataRegistration.password);
});