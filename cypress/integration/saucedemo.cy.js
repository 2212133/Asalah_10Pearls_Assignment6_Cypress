import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';

const loginPage = new LoginPage();
const homePage = new HomePage();

describe('SauceDemo Automation Tests', () => {

  it('Should show error on invalid login', () => {

    loginPage.visit();
    loginPage.enterUsername('wrong_user');
    loginPage.enterPassword('wrong_pass');
    loginPage.clickLogin();

    loginPage.getErrorMessage()
      .should('be.visible')
      .and('contain', 'Username and password do not match');

  });



  it('Should login successfully', () => {

    cy.login('standard_user', 'secret_sauce');

    homePage.verifyHomePage();

  });



  it('Should display products', () => {

    cy.login('standard_user', 'secret_sauce');

    homePage.verifyProductsVisible();

  });



  it('Should open product details page', () => {

    cy.login('standard_user', 'secret_sauce');

    homePage.clickFirstProduct();

    homePage.verifyProductPage();

  });


it('Should not allow locked out user to login', () => {

  cy.login('locked_out_user', 'secret_sauce');

  cy.get('[data-test="error"]')
    .should('be.visible')
    .and('contain', 'locked out');

});


it('Should login with performance glitch user', () => {

  cy.login('performance_glitch_user', 'secret_sauce');

  homePage.verifyHomePage();

});


it('Should add product to cart and remove it', () => {

  cy.login('standard_user', 'secret_sauce');

  homePage.addFirstProductToCart();

  homePage.verifyCartCount(1);

  homePage.openCart();

  homePage.removeFromCart();

  homePage.verifyCartEmpty();

});

it('Should show broken product image for problem user', () => {

  cy.login('problem_user', 'secret_sauce');

  homePage.verifyHomePage();

  homePage.verifyProblemUserImage();

});




});
