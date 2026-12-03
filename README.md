# SmartCupom

**Inteligência na descoberta. Precisão na economia.**

SmartCupom é uma aplicação web para descobrir cupons promocionais em
fontes autorizadas, interpretar suas regras, avaliar a elegibilidade em
relação a um produto e ordenar as oportunidades pela economia estimada.

## Objetivos do MVP

-   Receber um produto por URL ou descrição.
-   Receber cupons por texto colado (por exemplo, mensagens de grupos de
    WhatsApp).
-   Consultar fontes públicas e integrações cujo uso seja permitido.
-   Normalizar e deduplicar cupons.
-   Avaliar elegibilidade com regras determinísticas.
-   Utilizar IA como apoio à extração e interpretação, nunca como
    autoridade final.
-   Apresentar economia estimada, restrições, origem, horário da
    consulta e nível de evidência.

## Princípios

1.  Não prometer encontrar todos os cupons da internet.
2.  Não afirmar que um cupom funciona sem evidência suficiente.
3.  Não automatizar checkout, contornar CAPTCHA ou burlar controles de
    acesso.
4.  Preferir APIs oficiais e fontes que autorizem coleta automatizada.
5.  Manter o sistema útil mesmo quando o provedor de IA estiver
    indisponível.
6.  Tratar URLs, mensagens externas e respostas de IA como dados não
    confiáveis.

## Documentação

-   [Visão do produto](docs/01-visao-do-produto.md)
-   [Requisitos funcionais](docs/02-requisitos-funcionais.md)
-   [Requisitos não funcionais](docs/03-requisitos-nao-funcionais.md)
-   [Arquitetura](docs/04-arquitetura.md)
-   [Modelo de dados](docs/05-modelagem-de-dados.md)
-   [Regras de negócio](docs/06-regras-de-negocio.md)
-   [Segurança](docs/07-seguranca.md)
-   [Roadmap](docs/08-roadmap.md)
-   [Critérios de aceite](docs/09-criterios-de-aceite.md)
-   [Decisões arquiteturais](docs/decisions/README.md)
-   [Instruções para o Codex](AGENTS.md)

## Escopo inicial

O primeiro marketplace prioritário é o Mercado Livre. A primeira versão
deve trabalhar com fontes autorizadas, importação manual de mensagens e
informações públicas disponíveis. A confirmação final de um desconto
pode depender da conta, do carrinho ou do checkout do usuário; nesses
casos, o sistema deve apresentar o resultado como estimativa ou
validação pendente.

## Stack proposta

-   Frontend: Angular, Standalone Components, TypeScript Strict, Signals
    e Facade.
-   Backend/BFF: NestJS com TypeScript.
-   Persistência: PostgreSQL.
-   Cache e filas: avaliar Redis quando a necessidade de escala
    justificar.
-   IA: integração encapsulada atrás de uma interface de provedor, com
    saída estruturada e validação.

As versões das tecnologias devem ser escolhidas e registradas no início
da implementação, considerando compatibilidade e suporte vigente.
