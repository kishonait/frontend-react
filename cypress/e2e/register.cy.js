describe('Register Page', () => {
  beforeEach(() => {
    cy.visit('/register')
    cy.wait(1000)
  })

  // Test 1: Page load
  it('should display register form elements', () => {
    cy.get('input[type="email"]').should('be.visible')
    cy.get('input[type="password"]').should('be.visible')
    cy.get('button').should('exist')
  })

  // Test 2: Empty submit
  it('should show error when fields are empty', () => {
    cy.get('button').first().click()
    cy.contains('All fields required!').should('be.visible')
  })

  // Test 3: Role dropdown check
it('should allow selecting role', () => {
  cy.get('[role="combobox"]').click()

  cy.contains('Admin').click()

  cy.get('[role="combobox"]').should('contain', 'Admin')
})

  // Test 4: Successful register - intercept
  it('should redirect to login on successful register', () => {
    cy.intercept('POST', '**/auth/register', {
      statusCode: 200,
      body: { message: 'User registered successfully' }
    }).as('registerRequest')

    cy.get('input').eq(0).type('Test User')        // Name
    cy.get('input[type="email"]').type('test@gmail.com')
    cy.get('input[type="password"]').type('password123')
    cy.get('button').first().click()

    cy.wait('@registerRequest')
    cy.url({ timeout: 8000 }).should('eq', 'http://localhost:5173/')
  })

  // Test 5: Login link check
  it('should have login link', () => {
    cy.get('a[href="/"]').should('exist')
  })
})