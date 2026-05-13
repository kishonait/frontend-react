const mockProduct = {
  _id: '123',
  name: 'Test Product',
  price: 999,
  stock: 15,
  images: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}

describe('Product Detail Page', () => {

  beforeEach(() => {
    // ✅ Dashboard intercept
    cy.intercept('GET', '**/products**', {
      statusCode: 200,
      body: { data: [mockProduct] }
    }).as('getProducts')

    // ✅ Detail intercept
    cy.intercept('GET', '**/products/123**', {
      statusCode: 200,
      body: { data: mockProduct }
    }).as('getProduct')

   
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

    
    cy.get('.MuiDataGrid-row', { timeout: 10000 }).should('have.length.at.least', 1)

    
    cy.get('[data-testid="VisibilityIcon"]')
      .first()
      .closest('button')
      .click()

    cy.wait('@getProduct', { timeout: 10000 })
    cy.get('.MuiCircularProgress-root', { timeout: 10000 }).should('not.exist')
  })

  it('should display product detail page title', () => {
    cy.contains('Product Detail').should('exist')
  })

  it('should display product name', () => {
    cy.contains('Test Product').should('be.visible')
  })

  it('should display product price', () => {
    cy.contains('₹999').should('be.visible')
  })

  it('should display product stock', () => {
    cy.contains('15').should('be.visible')
  })

  it('should display product ID', () => {
    cy.contains('123').should('be.visible')
  })

  it('should show Edit and Delete buttons for admin', () => {
    cy.contains('Edit').should('exist')
    cy.contains('Delete').should('exist')
  })

  it('should navigate back to dashboard', () => {
    cy.get('[data-testid="ArrowBackIcon"]').closest('button').click()
    cy.url().should('include', '/dashboard')
  })

  it('should navigate to edit page', () => {
    cy.contains('Edit').click()
    cy.url().should('include', '/products/edit/123')
  })

  it('should delete product and redirect to dashboard', () => {
    cy.intercept('DELETE', '**/products/123**', {
      statusCode: 200,
      body: { success: true }
    }).as('deleteProduct')

    cy.on('window:confirm', () => true)
    cy.contains('Delete').click()
    cy.wait('@deleteProduct')
    cy.url().should('include', '/dashboard')
  })

  it('should stay on page when delete is cancelled', () => {
    cy.on('window:confirm', () => false)
    cy.contains('Delete').click()
    cy.url().should('include', '/products/123')
  })
})