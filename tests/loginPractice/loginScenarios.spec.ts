import { test, expect } from '@playwright/test';
import MainLoginPage from '../../pages/MainLoginPage';
import userData from '../../fixtures/logInScenarioData/loginData.json';
import LoggedInPage from '../../pages/LoggedInPage';

test('Test case 1: Positive LogIn test', async ({ page }) => {
  //initialize the MainLoginPage
  const mainLoginPage = new MainLoginPage(page);
  const loggedInPage = new LoggedInPage(page);

  //define test data
  const username = userData.validLogin.username;
  const password = userData.validLogin.password;

  //navigate to the login page
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  
  //login with valid credentials
  await mainLoginPage.login(username, password);

  //validate successful login
  expect(page.url()).toEqual('https://practicetestautomation.com/logged-in-successfully/');
  await loggedInPage.validateSuccessfulLogin("Successfully", "Congratulations student");

});

test('Test case 2: Negative username test', async ({ page }) => {
  //initialize the MainLoginPage
  const mainLoginPage = new MainLoginPage(page);

  //define test data
  const username = userData.invalidLoginUsername.username;
  const password = userData.invalidLoginUsername.password;
  const expectedErrorMessage = "Your username is invalid!";

  //navigate to the login page
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  
  //login with valid credentials
  await mainLoginPage.login(username, password);

  //validate successful login
  await mainLoginPage.validateErrorMessage(expectedErrorMessage);

});

test('Test case 3: Negative password test', async ({ page }) => {
  //initialize the MainLoginPage
  const mainLoginPage = new MainLoginPage(page);

  //define test data
  const username = userData.invalidLoginPassword.username;
  const password = userData.invalidLoginPassword.password;
  const expectedErrorMessage = "Your password is invalid!";

  //navigate to the login page
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  
  //login with valid credentials
  await mainLoginPage.login(username, password);

  //validate successful login
  await mainLoginPage.validateErrorMessage(expectedErrorMessage);

});

