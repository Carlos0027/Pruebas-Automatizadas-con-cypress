describe('Ejercicio 1 - Nivel básico', () => {
  it('Visita la página y verifica el texto Kitchen Sink', () => {
    cy.visit('https://example.cypress.io')
    cy.contains('Kitchen Sink').should('be.visible')
    cy.contains('type').should('exist')
  })
})

describe('Ejercicio 2 - Nivel medio', () => {
  it('Ingresa a Type y escribe en el input', () => {
    cy.visit('https://example.cypress.io/commands/actions')
    cy.get('.action-email').type('carlos@correo.com')
    cy.get('.action-email').should('have.value', 'carlos@correo.com')
  })
})

describe('Ejercicio 3 - Nivel medio', () => {
  it('Va a Checkboxes y los selecciona', () => {
    cy.visit('https://example.cypress.io/commands/actions')
    cy.get('.action-checkboxes [type="checkbox"]').not('[disabled]')
      .check().should('be.checked')
  })
})

describe('Ejercicio 4 - Nivel avanzado', () => {
  it('Prueba de API - valida endpoint público', () => {
    cy.request('GET', 'https://jsonplaceholder.typicode.com/posts/1')
      .then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('id', 1)
        expect(response.body).to.have.property('title')
      })
  })
})

describe('Ejercicio 5 - Nivel avanzado', () => {
  it('Navega entre páginas y valida URLs', () => {
    cy.visit('https://example.cypress.io')
    cy.contains('type').click()
    cy.url().should('include', '/commands/actions')
    cy.go('back')
    cy.url().should('include', 'example.cypress.io')
  })
})