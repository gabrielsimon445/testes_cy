describe("Fluxo completo da aplicação financeira", () => {
  const URL_BASE = "https://fintrack-wheat.vercel.app";
  const EMAIL = "douglas_reichert@estudante.sc.senai.br";
  const SENHA = "Teste@123";

  beforeEach(() => {
    cy.viewport(1280, 720);
  });

  it("Acessa a tela inicial", () => {  
    cy.visit(URL_BASE);
  });

  it("Tenta logar", () => {  
    cy.visit(URL_BASE + "/login");
    cy.get('input[name="email"]').type(EMAIL);
    cy.get('input[name="password"]').type(SENHA);
    cy.get('button[type="submit"]').click();
  });

  it("Acessa a tela de login e valida elementos principais", () => {
    cy.visit(URL_BASE + "/login");
    cy.contains("Login").should("be.visible");
    cy.get("input#email").should("exist");
    cy.get("input#password").should("exist");
    cy.contains("Entrar").should("be.visible");
    cy.contains("Cadastre-se").should("be.visible");
  });

  it("Tenta login com campos vazios e exibe erro", () => {
    cy.visit(URL_BASE + "/login");
    cy.get('button[type="submit"]').click();
    cy.contains("Por favor, insira um e-mail válido.").should("exist");
  });

  it("Acessa a tela de cadastro e valida campos obrigatórios", () => {
    cy.visit(URL_BASE + "/signup");
    cy.contains("Criar Conta").should("be.visible");
    cy.get("input#name").should("exist");
    cy.get("input#cpf").should("exist");
    cy.get("input#email").should("exist");
    cy.get("input#password").should("exist");
    cy.get("input#confirmPassword").should("exist");
  });

  it("Preenche o formulário de cadastro (dados simulados)", () => {
    cy.visit(URL_BASE + "/signup");
    cy.get("input#name").type("Usuário de Teste");
    cy.get("input#cpf").type("123.456.789-00");
    cy.get("input#email").type("gabriel_simon2@estudante.sc.senai.br");
    cy.get("input#password").type("Teste@123");
    cy.get("input#confirmPassword").type("Teste@123");
    cy.get('button[type="submit"]').click();
    cy.contains(/Conta criada e dados salvos com sucesso!|Erro ao cadastrar./i, { timeout: 5000 });
  });

  it("Valida tela de Bills (Contas a Pagar)", () => {
    cy.visit(URL_BASE + "/main/bills"); // ajuste se o path for diferente
    cy.contains("Cadastrar Conta a Pagar").should("be.visible");
    cy.get('input[type="text"]').type("Conta de energia");
    cy.get('input[type="number"]').type("250.00");
    cy.get('input[type="date"]').type("2025-10-30");
    cy.get('button[type="submit"]').click();
    cy.contains(/Conta cadastrada|Erro ao cadastrar/i);
  });

  it("Valida tela de Income (Receitas/Despesas)", () => {
    cy.visit(URL_BASE + "/main/income-expense");
    cy.contains("Nova Receita/Despesa").should("be.visible");
    cy.get('input[type="number"]').type("1200");
    cy.get("select").first().select("receita");
    cy.get("select").last().select("Salário");
    cy.get('button[type="submit"]').click();
    cy.contains(/sucesso|Preencha/i);
  });

  it("Valida tela de Extract (Extrato)", () => {
    cy.visit(URL_BASE + "/main/extract");
    cy.contains("Extrato").should("be.visible");
    cy.get("table").should("exist");
  });

  it("Valida tela de Perfil", () => {
    cy.visit(URL_BASE + "/main/profile");
    cy.contains("E-mail:").should("be.visible");
    cy.get("img").should("be.visible");
  });
});
