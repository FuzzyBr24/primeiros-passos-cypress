describe('orange HMR Test', () => {

  const selectorlist = {
    usernamefield: '[name="username"]',
    passwordfield: '[name="password"]',
    loginbutton: '.oxd-button',
    wrongcrendialalert: '.oxd-alert',
    secriontitletopbar: '.oxd-topbar-header-title'
  
  }
  it('login - success', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get(selectorlist.usernamefield).type('Admin')
    cy.get(selectorlist.passwordfield).type('admin123')
    cy.get(selectorlist.loginbutton).click()
    cy.location('pathname').should('equal','/web/index.php/dashboard/index')
    cy.get(selectorlist.secriontitletopbar).contains('Dashboard')

  })
  it ('login - failed', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get(selectorlist.usernamefield).type('Admin')
    cy.get(selectorlist.passwordfield).type('admin1234')
    cy.get(selectorlist.loginbutton).click()
    cy.get(selectorlist.wrongcrendialalert)
  })
})