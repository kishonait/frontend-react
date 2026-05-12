describe('Product Form Page', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.window().then(win => {
      win.localStorage.setItem('token', 'fake-token')
      win.localStorage.setItem('user', JSON.stringify({
        name: 'Test User',
        role: 'ADMIN'
      }))
    })
    cy.visit('/products/create')
    cy.wait(1000)
  })

  // Test 1: Form elements
  it('should display product form', () => {
    cy.contains('Create Product').should('exist')
    cy.get('input').should('have.length.greaterThan', 0)
  })

  // Test 2: Empty submit
  it('should show error when fields are empty', () => {
    cy.contains('Create Product →').click()
    cy.contains('All fields required!').should('be.visible')
  })

  // Test 3: Successful create - intercept
  it('should create product and redirect to dashboard', () => {
    cy.intercept('POST', '**/products**', {
      statusCode: 201,
      body: { message: 'Product created successfully' }
    }).as('createProduct')

    cy.get('input').eq(0).type('Test Product')   // Name
    cy.get('input[type="number"]').eq(0).type('999')   // Price
    cy.get('input[type="number"]').eq(1).type('10')    // Stock

    cy.contains('Create Product →').click()
    cy.wait('@createProduct')
    cy.url({ timeout: 8000 }).should('include', '/dashboard')
  })

  // Test 4: Back button
  it('should navigate back on back button click', () => {
    cy.get('[data-testid="ArrowBackIcon"]').click()
    cy.url().should('include', '/dashboard')
  })
})