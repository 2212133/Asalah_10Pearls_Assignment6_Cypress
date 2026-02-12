class HomePage {

  verifyHomePage() {
    cy.url().should('include', 'inventory');
  }

  verifyProductsVisible() {
    cy.get('.inventory_item')
      .should('have.length.greaterThan', 0);
  }

  clickFirstProduct() {
    cy.get('.inventory_item_name')
      .first()
      .should('be.visible')
      .click();
  }

  verifyProductPage() {

  cy.url().should('include', 'inventory-item');

  cy.get('.inventory_details_name')
    .should('be.visible');

  cy.get('.inventory_details_desc')
    .should('be.visible');

}

verifyProblemUserImage() {

  cy.get('.inventory_item_img img')
    .first()
    .should('have.attr', 'src')
    .and('include', 'sl-404');

}


  addFirstProductToCart() {
    cy.get('.inventory_item')
      .first()
      .find('button')
      .click();
  }


  openCart() {
    cy.get('.shopping_cart_link').click();
  }


  verifyCartCount(count) {
    cy.get('.shopping_cart_badge')
      .should('contain', count);
  }


  removeFromCart() {
    cy.get('.cart_button').click();
  }


  verifyCartEmpty() {
    cy.get('.shopping_cart_badge')
      .should('not.exist');
  }

}

export default HomePage;
