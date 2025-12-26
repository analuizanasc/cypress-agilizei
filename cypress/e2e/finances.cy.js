describe('Transações', () => {

    //hooks -> executar antes ou depois de casa ou de todos os testes
    //before
    //after
    //beforeEach
    //afeterEach

    beforeEach(() => {
        cy.visit("https://devfinance-agilizei.netlify.app/#")
    });

    it('Cadastrar uma entrada', () => {

        //chama função
        criarTransacao("Freela", 250)

        cy.get("tbody tr td.description").should("have.text", "Freela")

    });

    //.skip - pula o cenário
    it('Cadastrar uma saída', () => {
        
        criarTransacao("Rolê", -50)

        cy.get("tbody tr td.description").should("have.text", "Rolê")
    });
    
    it('Excluir Transação', () => {
        
        criarTransacao('Freela',100)
        criarTransacao('Salario',1000)

        cy.contains(".description","Freela")
        .parent() // parent - navegar para o elemento pai. Nesse caso, está indo para a linha da tabela de .description. Nesse caso tr
        .find('img') //elemento que a gente precisa
        .click()

        //outra opçao/estratégia:
        
        /* cy.contains(".description","Freela")
        .siblings() // irmaos - navegar para o elementos irmaos. Nesse caso, outras  tr
        .children('img') //pegar o filho
        .click()  */


        cy.get("tbody tr").should("have.length",1) //validar se só ficou 1 linha depois de exclluir o elemento acima
    });
    
});

function criarTransacao(descricao, valor) {

        // achar através do conteúdo
        cy.contains("Nova Transação").click()

        cy.get('#description').type(descricao)
        cy.get('#amount').type(valor)
        cy.get('#date').type("2024-10-10") // modelo do type date tem de ser: yyy-mm--dd

        cy.contains('button','Salvar').click() // dentro dos seletores (button), qual contem o texto (salvar).click()
  
}

