
# 📌 MoneyRegister Frontend

Aplicação frontend desenvolvida em Angular para gerenciamento de transações financeiras, consumindo uma API REST construída com Spring Boot.

O projeto tem foco em boas práticas, organização de código e simulação de um ambiente profissional full stack.

## 🚀 Tecnologias Utilizadas

Angular

TypeScript

Angular Material

RxJS

HTML / SCSS

## 🎯 Funcionalidades

Cadastro de transações (entrada e saída)

Edição de transações

Exclusão de transações

Paginação de resultados

Filtro por descrição

Cálculo automático de totais (entrada, saída e saldo)

## 🧱 Arquitetura

A aplicação segue uma separação clara de responsabilidades:

Components: interface e interação do usuário

Services: comunicação com a API

Models: tipagem das entidades

Directives: comportamentos reutilizáveis

Angular Material: componentes de UI

## 🔗 Integração com Backend

O frontend consome a seguinte API:

http://localhost:8080


## Principais endpoints utilizados:

GET /transactions

POST /transactions

PUT /transactions/{id}

DELETE /transactions/{id}

## ▶️ Executando o Projeto
### npm install
### ng serve


Acesse no navegador:

http://localhost:4200
