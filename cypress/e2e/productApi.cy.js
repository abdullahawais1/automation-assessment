import productsPage from '../pages/ProductsPage';
import { parseBody } from '../support/helpers';

describe('API & Network Interception', () => {
  it('TC17 - product API is valid and matches the products page', () => {
    cy.intercept('GET', '/api/productsList').as('productsApi');
    productsPage.visit();

    // The page does not call this API itself, so we call it from the browser
    cy.window().then((win) => {
      win.fetch('/api/productsList');
    });

    cy.wait('@productsApi').then(({ response }) => {
      const body = parseBody(response.body);

      expect(response.statusCode).to.eq(200);
      expect(body.responseCode).to.eq(200);
      expect(body.products).to.be.an('array').and.not.be.empty;
      body.products.forEach((product) => {
        expect(product).to.include.all.keys('id', 'name', 'price', 'brand', 'category');
      });

      productsPage.getProducts().then((pageProducts) => {
        expect(pageProducts.length).to.eq(body.products.length);
        body.products.forEach((apiProduct) => {
          const pageProduct = pageProducts.find((p) => p.id === apiProduct.id);
          expect(pageProduct.name).to.eq(apiProduct.name);
          expect(pageProduct.price).to.eq(apiProduct.price);
        });
      });
    });
  });

  it('TC18 - product API rejects an unsupported method with 405', () => {
    cy.request('POST', '/api/productsList').then((response) => {
      expect(parseBody(response.body).responseCode).to.eq(405);
    });
  });
});
