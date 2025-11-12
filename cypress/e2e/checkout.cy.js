/// <reference types="cypress" />

describe('Fluxo de compra - EBAC Shop', () => {

  it('Deve adicionar o produto ao carrinho e acessar o checkout', () => {
    cy.visit('http://lojaebac.ebaconline.art.br/')

    // Seleciona primeiro produto
    cy.get('.product-block').first().click()
    cy.get('.button-variable-item-S').click()
    cy.get('.button-variable-item-Red').click()
    // Adiciona ao carrinho
    cy.get('.single_add_to_cart_button').click()
    // Clica em "Ver carrinho"
    cy.get('.woocommerce-message a').contains('Ver carrinho').click()

    // Valida se está na página do carrinho
    cy.get('h1').should('contain', 'Carrinho')
    cy.get('.checkout-button').click()
    // preenchend dados do cliente 
    cy.get('#billing_first_name').type('Ney')
    cy.get('#billing_last_name').type('Lima')
    cy.get('#billing_company').type('Rua Ciapo, 275 Novo Aleixo')
    cy.get('#billing_address_1').type('Rua QA Automation')
    cy.get('#billing_city').type('Manaus')
    cy.get('#billing_postcode').type('69098298')
    cy.get('#billing_phone').type('92993392029')
    cy.get('#billing_email').type('wfwarneyson@gmail.com')
    cy.get('#terms').click()
    cy.get('#place_order').click()

    // Valida finalização do pedido
    cy.get('.woocommerce-order').should('contain', 'Obrigado')
  
  })
})
