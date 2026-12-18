import productsPage from '../pages/ProductsPage';
import cartPage from '../pages/CartPage';

describe('Product & Cart', () => {
  let products;

  // Each test starts with 2 random products in the cart
  beforeEach(() => {
    cy.intercept('GET', '/add_to_cart/*').as('addToCart');
    cy.intercept('GET', '/delete_cart/*').as('deleteFromCart');

    productsPage.visit();
    productsPage.pickRandomProducts(2).then((picked) => {
      products = picked;
      productsPage.addAllToCart(products);
      cartPage.visit();
      cartPage.verifyItemCount(2);
    });
  });

  it('TC14 - cart shows the same names and prices as the products page', () => {
    products.forEach((product) => cartPage.verifyProduct(product));

    cy.reload();
    products.forEach((product) => cartPage.verifyProduct(product));
  });

  it('TC15 - removes one product and keeps the other', () => {
    const [first, second] = products;
    cartPage.removeProduct(first);

    cy.reload();
    cartPage.verifyItemCount(1);
    cartPage.verifyProduct(second);
  });

  it('TC16 - shows an empty cart after removing all products', () => {
    products.forEach((product) => cartPage.removeProduct(product));

    cartPage.verifyEmpty();
    cy.reload();
    cartPage.verifyEmpty();
  });
});
