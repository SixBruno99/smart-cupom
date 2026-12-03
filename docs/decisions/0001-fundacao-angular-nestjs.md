# ADR-0001 — Fundação Angular e NestJS

- Status: Aceita
- Data: 2026-12-03

## Contexto

O repositório continha a documentação do MVP, mas ainda não tinha código executável. A etapa 1 do roadmap define Angular no frontend e NestJS como BFF. O ambiente local tem Node.js 24.14.0.

## Decisão

- Criar aplicações independentes em `frontend/` e `backend/`.
- Usar Angular 21.2 com Standalone Components, TypeScript Strict e SCSS.
- Usar NestJS 11 com TypeScript Strict para o BFF.
- Expor inicialmente `GET /health` para identificar que o BFF está ativo.
- Manter fontes, persistência e regras de negócio fora desta fundação até as próximas etapas do roadmap.

As versões geradas e resolvidas estão registradas nos `package.json` e `package-lock.json` de cada aplicação.

## Alternativas consideradas

- Um único workspace monolítico: não adotado para manter os limites entre apresentação e BFF explícitos e simples de executar.
- Atualizar o Node antes de gerar os projetos: adiado; Angular 21 e a CLI Nest 11 funcionam com o Node instalado. A CLI Nest atual requer uma versão Node mais recente para geração.

## Consequências

- Cada aplicação tem dependências e comandos próprios; é necessário manter dois terminais durante o desenvolvimento.
- A instalação usa Angular e NestJS, conforme a arquitetura já documentada, sem adicionar bibliotecas de domínio, banco, cache ou IA.
- A tela inicial é apenas informativa e a rota de saúde não representa funcionalidades do MVP.

## Referências

- [Compatibilidade de versões Angular](https://angular.dev/reference/versions)
- [Visão geral da CLI NestJS](https://docs.nestjs.com/cli/overview)
- [Roadmap do SmartCupom](../08-roadmap.md)
