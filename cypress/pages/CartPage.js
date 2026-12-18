class CartPage {
  selectors = {
    row: (id) => `#product-${id}`,
    anyRow: '#cart_info_table tr[id^="product-"]',
    name: '.cart_description h4',
    price: '.cart_price',
    quantity: '.cart_quantity',
    total: '.cart_total_price',
    deleteButton: '.cart_quantity_delete',
    emptyMessage: '#empty_cart',
  };

  visit() {
    cy.visit('/view_cart');
  }

  verifyItemCount(count) {
    cy.get(this.selectors.anyRow).should('have.length', count);
  }

  // Quantity is 1, so the total equals the price
  verifyProduct(product) {
    const s = this.selectors;
    cy.get(s.row(product.id)).find(s.name).should('contain', product.name);
    cy.get(s.row(product.id)).find(s.price).should('contain', product.price);
    cy.get(s.row(product.id)).find(s.quantity).should('contain', '1');
    cy.get(s.row(product.id)).find(s.total).should('contain', product.price);
  }

  // Needs the '@deleteFromCart' intercept from the test
  removeProduct(product) {
    cy.get(this.selectors.row(product.id)).find(this.selectors.deleteButton).click();
    cy.wait('@deleteFromCart').its('response.statusCode').should('eq', 200);
    cy.get(this.selectors.row(product.id)).should('not.exist');
  }

  verifyEmpty() {
    cy.get(this.selectors.anyRow).should('not.exist');
    cy.get(this.selectors.emptyMessage).should('be.visible');
  }
}

export default new CartPage();
