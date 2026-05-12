describe('Product List / Dashboard Page', () => {
  beforeEach(() => {
    // Login intercept
    cy.intercept('GET', '**/products**', {
      statusCode: 200,
      body: [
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
    }).as('getProducts')

    // Fake login - localStorage 
    cy.visit('/')
    cy.window().then(win => {
      win.localStorage.setItem('token', 'fake-token')
      win.localStorage.setItem('user', JSON.stringify({
        name: 'Test User',
        role: 'ADMIN'
      }))
    })

    cy.visit('/dashboard')
    cy.wait(1000)
  })

  // Test 1: Dashboard load
  it('should display dashboard page', () => {
    cy.contains('Product List').should('exist')
  })

  // Test 2: Filter section
  it('should display filter section', () => {
    cy.contains('Filter Products').should('exist')
    cy.contains('Search').should('exist')
    cy.contains('Reset').should('exist')
  })

  // Test 3: Add Product button (ADMIN)
  it('should show Add Product button for admin', () => {
    cy.contains('Add Product').should('exist')
  })

  // Test 4: Logout button
  it('should have logout button', () => {
    cy.get('[data-testid="LogoutIcon"]').should('exist')
  })
})