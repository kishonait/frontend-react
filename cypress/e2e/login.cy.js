describe('Login Page', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.wait(1000)
  })

  // Test 1: Page load
  it('should display login form elements', () => {
    cy.get('input[type="email"]').should('be.visible')
    cy.get('input[type="password"]').should('be.visible')
    cy.get('button').should('exist')
  })

  // Test 2: Empty submit
  it('should show error when fields are empty', () => {
    cy.get('button').first().click()
    cy.contains('Email & Password required!').should('be.visible')
  })

  // Test 3: Invalid credentials
  it('should show error for invalid credentials', () => {
    cy.get('input[type="email"]').type('wrong@gmail.com')
    cy.get('input[type="password"]').type('wrongpass')
    cy.get('button').first().click()
    cy.get('.MuiAlert-root', { timeout: 6000 }).should('be.visible')
  })

  // Test 4: Valid login - intercept use 
  it('should redirect to dashboard on valid login', () => {
    
    cy.intercept('POST', '**/auth/login', {
      statusCode: 200,
      body: {
        token: 'fake-token-123',
        data: { name: 'Test User', email: 'test@gmail.com' }
      }
    }).as('loginRequest')

    cy.get('input[type="email"]').type('test@gmail.com')
    cy.get('input[type="password"]').type('password123')
    cy.get('button').first().click()

    cy.wait('@loginRequest')
    cy.url({ timeout: 8000 }).should('include', '/dashboard')
  })

  // Test 5: Register link
  it('should have register link', () => {
    cy.get('a[href="/register"]').should('exist')
  })
})