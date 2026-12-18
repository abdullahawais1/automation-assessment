class ProductsPage {
  selectors = {
    card: '.features_items .productinfo',
    name: 'p',
    price: 'h2',
    addButton: '.add-to-cart',
    addButtonById: (id) => `.features_items .productinfo .add-to-cart[data-product-id="${id}"]`,
    modal: '#cartModal',
    continueButton: '#cartModal .close-modal',
  };

  visit() {
    cy.visit('/products');
  }

  // Returns [{ id, name, price }] for every product on the page
  getProducts() {
    const products = [];
    return cy
      .get(this.selectors.card)
      .each(($card) => {
        products.push({
          id: Number($card.find(this.selectors.addButton).attr('data-product-id')),
          name: $card.find(this.selectors.name).text().trim(),
          price: $card.find(this.selectors.price).text().trim(),
        });
      })
      .then(() => products);
  }

  pickRandomProducts(count) {
    return this.getProducts().then((products) => Cypress._.sampleSize(products, count));
  }

  // Needs the '@addToCart' intercept from the test
  addToCart(product) {
    cy.get(this.selectors.addButtonById(product.id)).click();
    cy.wait('@addToCart').its('response.statusCode').should('eq', 200);
    cy.get(this.selectors.modal).should('be.visible');
  }

  continueShopping() {
    cy.get(this.selectors.continueButton).click();
    cy.get(this.selectors.modal).should('not.be.visible');
  }

  addAllToCart(products) {
    products.forEach((product) => {
      this.addToCart(product);
      this.continueShopping();
    });
  }
}

export default new ProductsPage();
