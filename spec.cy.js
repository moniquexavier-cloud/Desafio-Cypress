describe('Página Inicial', () => {
  it('verificar se a navegação da página corretamente', () => {
    cy.visit('http://127.0.0.1:5500/index.html');
    cy.get('body').should('be.visible');
  })
})

describe('Texto-Botão', () => {
  it('verificar se o botão altera o texto corretamente da página corretamente', () => {
    cy.visit('http://127.0.0.1:5500/index.html');
    cy.get('#btnGerar').click();
  })
})

describe('Campo de entrada', () => {
  it('verificar se o preenchimento de texto é visível', () => {
    cy.visit('http://127.0.0.1:5500/index.html');
    cy.get('#inputNome').type('Andrezito Tomatito');
    cy.get('#inputCargo').type('Analista de Sistemas');
    cy.get('#btnGerar').click();
  })
})

describe('Jornada do Usuário', () => {
  it('simula como será a interação do usuário com o site', () => {
    cy.visit('http://127.0.0.1:5500/index.html');
    cy.get('#inputNome').type('Andrezito Tomatito');
    cy.get('#inputCargo').type('Designer');
    cy.get('#inputDepart')
    .select('Marketing')
    .should('have.value', 'Marketing')
    cy.get('#btnGerar').click();
  })
})