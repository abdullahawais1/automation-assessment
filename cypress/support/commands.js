import loginPage from '../pages/LoginPage';
import registrationPage from '../pages/RegistrationPage';
import { parseBody } from './helpers';

Cypress.Commands.add('registerUser', (user) => {
  loginPage.visit();
  loginPage.startSignup(user.name, user.email);
  registrationPage.fillForm(user);
  registrationPage.submit();
});

Cypress.Commands.add('login', (email, password) => {
  loginPage.visit();
  loginPage.login(email, password);
});

// Creates a user through the API for test setup, returns { responseCode, message }
Cypress.Commands.add('createUserByApi', (user) => {
  return cy
    .request({
      method: 'POST',
      url: '/api/createAccount',
      form: true,
      body: {
        name: user.name,
        email: user.email,
        password: user.password,
        title: user.title,
        birth_date: user.day,
        birth_month: user.month,
        birth_year: user.year,
        firstname: user.firstName,
        lastname: user.lastName,
        company: user.company,
        address1: user.address,
        address2: user.address2,
        country: user.country,
        zipcode: user.zipcode,
        state: user.state,
        city: user.city,
        mobile_number: user.mobile,
      },
    })
    .then((response) => parseBody(response.body));
});

// Cleanup after a test, does not fail the test if the site is busy
Cypress.Commands.add('deleteUserByApi', (user) => {
  cy.request({
    method: 'DELETE',
    url: '/api/deleteAccount',
    form: true,
    body: { email: user.email, password: user.password },
    failOnStatusCode: false,
  });
});
