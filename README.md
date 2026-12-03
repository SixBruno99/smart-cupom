# SmartCupom

**Inteligência na descoberta. Precisão na economia.**

## Executar localmente

Requisitos: Node.js 24.14 ou compatível e npm.

O BFF carrega variáveis locais do arquivo `.env` na raiz (opcional). Use `.env.example` como referência e mantenha credenciais reais apenas no `.env` ou no gerenciador de segredos do serviço de deploy.

Abra dois terminais na raiz do repositório:

```powershell
Set-Location frontend
npm.cmd start -- --host 127.0.0.1
```

A interface ficará disponível em <http://localhost:4200>.

No segundo terminal:

```powershell
Set-Location backend
npm.cmd run start:dev
```

O BFF ficará disponível em <http://localhost:3000>; o endpoint inicial de saúde é <http://localhost:3000/health>.

As dependências devem ser instaladas uma vez em cada pasta, se ainda não houver `node_modules`:

```powershell
Set-Location frontend
npm.cmd install

Set-Location ..\backend
npm.cmd install
```

## Publicação na Netlify

O `netlify.toml` na raiz configura a Netlify para instalar as dependências
e rodar `npm run build` em `frontend/`, publicando `dist/frontend/browser`
relativo a essa pasta. É nesse diretório que o Angular gera o `index.html`
servido em `/`. O BFF NestJS não faz parte desse deploy.

Após publicar, abra `/` no endereço do deploy e confirme que a tela do
SmartCupom carrega sem retornar HTTP 404.

## Estado atual

O repositório contém a fundação executável do frontend Angular e do BFF NestJS. A tela atual apresenta o propósito e os princípios do produto; pesquisa de produtos, importação de cupons e cálculo de elegibilidade ainda não foram implementados.

Consulte a [documentação do produto](docs/01-visao-do-produto.md), a [arquitetura](docs/04-arquitetura.md) e o [roadmap](docs/08-roadmap.md).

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
