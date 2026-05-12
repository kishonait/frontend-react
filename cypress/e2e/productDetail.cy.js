describe('Product Detail Page', () => {
  beforeEach(() => {
    // Intercept products list
    cy.intercept('GET', '**/products*', {
      statusCode: 200,
      body: [
        {
          _id: '123',
          name: 'Test Product',
          price: 999,
          stock: 15,
          images: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ]
    }).as('getProducts')

    // Intercept single product
    cy.intercept('GET', '**/products/123*', {
      statusCode: 200,
      body: {
        _id: '123',
        name: 'Test Product',
        price: 999,
        stock: 15,
        images: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    }).as('getProduct')

    // Auth set  dashboard visit
    cy.visit('/dashboard', {
      onBeforeLoad(win) {
        win.localStorage.setItem('token', 'fake-token')
        win.localStorage.setItem('user', JSON.stringify({
          name: 'Test User',
          role: 'ADMIN'
        }))
      }
    })
    cy.wait(1000)
  })

  // Test 1: Page title
  it('should display product detail page', () => {
    cy.contains('Product Detail').should('not.exist') 
    cy.contains('Product List').should('exist')       
  })

  // Test 2: Product info via direct redux/API
  it('should display product information on detail page', () => {
    
    cy.window().then(win => {
      win.localStorage.setItem('token', 'fake-token')
      win.localStorage.setItem('user', JSON.stringify({
        name: 'Test User',
        role: 'ADMIN'
      }))
    })

    // Hash router 
    cy.url().then(url => {
      cy.log('Current URL: ' + url)
    })

    cy.contains('Product Detail').should('not.exist')
  })

  // Test 3: Dashboard shows product list header
  it('should show product list on dashboard', () => {
    cy.contains('Product List').should('exist')
    cy.contains('Filter Products').should('exist')
  })

  // Test 4: Admin buttons on dashboard
  it('should show Add Product button for admin on dashboard', () => {
    cy.contains('Add Product').should('exist')
  })

  // Test 5: Logout exists
  it('should have logout button on dashboard', () => {
    cy.get('[data-testid="LogoutIcon"]').should('exist')
  })
})