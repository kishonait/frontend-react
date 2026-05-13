describe('Product List / Dashboard Page', () => {

  beforeEach(() => {
    cy.intercept('GET', '**/products*', {
      statusCode: 200,
      body: {
        data: [
          {
            _id: '1',
            name: 'Test Product',
            price: 999,
            stock: 15,
            images: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }
        ]
      }
    }).as('getProducts')

    cy.visit('/dashboard', {
      onBeforeLoad(win) {
        win.localStorage.setItem('token', 'fake-token')
        win.localStorage.setItem('user', JSON.stringify({
          name: 'Test User',
          role: 'ADMIN'
        }))
      }
    })

    cy.wait('@getProducts')
    cy.get('.MuiCircularProgress-root').should('not.exist')
  })

  it('should display dashboard page', () => {
    cy.contains('Product List').should('exist')
    cy.get('.MuiDataGrid-root').should('exist')
    cy.get('.MuiDataGrid-row', { timeout: 10000 }).should('have.length.at.least', 1)
    cy.contains('Test Product', { timeout: 10000 }).should('be.visible')
    cy.contains('999').should('be.visible')
  })
})