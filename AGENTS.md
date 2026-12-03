# AGENTS.md --- SmartCupom

## Missão

Desenvolver o SmartCupom de forma incremental, segura, testável e
didática. O Codex deve atuar como assistente de engenharia: analisar o
repositório, explicar a proposta, implementar mudanças pequenas e
demonstrar como validá-las.

## Regras obrigatórias

1.  Antes de alterar arquivos, inspecione a estrutura existente e leia a
    documentação relevante em `docs/`.
2.  Não reestruture ou substitua código existente sem necessidade
    explícita.
3.  Respeite a arquitetura por funcionalidades e as fronteiras entre
    apresentação, aplicação, domínio e infraestrutura.
4.  No Angular, use Standalone Components, TypeScript Strict e Signals
    quando apropriado.
5.  Componentes não devem conter regras de negócio nem realizar chamadas
    HTTP diretamente.
6.  A Facade coordena operações e estado de apresentação; não deve se
    tornar um serviço genérico gigante.
7.  Serviços de API encapsulam a comunicação HTTP com o BFF.
8.  Regras de desconto, elegibilidade e ranking devem ser
    determinísticas e testáveis, sem depender de uma resposta de IA.
9.  A IA pode extrair e interpretar dados, mas toda saída deve ser
    validada por schema e pelas regras de domínio.
10. Trate URLs, textos colados, páginas externas e respostas de IA como
    dados não confiáveis.
11. Não implemente scraping que viole termos de uso, automação de
    checkout, bypass de CAPTCHA, evasão de rate limit ou contorno de
    controles técnicos.
12. Nunca coloque segredos, tokens privados ou cookies de sessão no
    frontend ou no repositório.
13. Evite `any`; justifique qualquer exceção de tipagem.
14. Não adicione dependências sem explicar a necessidade, alternativas e
    impacto.
15. Inclua testes para regras novas e atualize a documentação afetada.

## Fluxo de trabalho esperado

Antes de implementar uma tarefa: - Resuma o comportamento solicitado. -
Inspecione os arquivos relacionados. - Proponha a solução e os arquivos
que serão criados/alterados. - Identifique riscos, decisões em aberto e
testes necessários. - Se a tarefa envolver decisão arquitetural
relevante, proponha um ADR.

Depois da implementação: - Execute os testes, lint e build aplicáveis. -
Informe exatamente o que foi alterado. - Informe os comandos executados
e seus resultados. - Explique as decisões técnicas e os conceitos que o
mantenedor deve estudar. - Liste limitações conhecidas; não declare
testes como aprovados se não foram executados.

## Convenções

-   Prefira nomes claros e consistentes em inglês no código;
    documentação em português.
-   Modele estados e erros explicitamente.
-   Use contratos DTO na fronteira HTTP e modelos de domínio
    internamente.
-   Não misture dados brutos de fonte com entidades normalizadas.
-   Registre timestamps em UTC e apresente-os no fuso do usuário.
-   Não confunda `ELIGIBLE` com `APPLICATION_CONFIRMED`.
-   Não use `bypassSecurityTrustHtml` para conteúdo externo.
-   Não faça chamadas de rede a partir de componentes Angular.

## Critério de conclusão de uma tarefa

Uma tarefa só está concluída quando: - O comportamento esperado está
implementado. - Casos relevantes e limites estão cobertos por testes. -
Não há regressões conhecidas. - A documentação necessária foi
atualizada. - As limitações e evidências são descritas com precisão.
