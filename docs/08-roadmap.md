# 08 --- Roadmap de desenvolvimento com Codex

Desenvolver em entregas pequenas. Antes de cada etapa, pedir ao Codex
para inspecionar o repositório, propor arquivos e explicar a solução.
Depois, implementar, testar e revisar.

## Etapa 1 --- Fundação e arquitetura

-   Criar repositório e convenções.
-   Configurar Angular com Standalone Components e TypeScript Strict.
-   Criar feature `coupon-validator`.
-   Criar modelos e Facade inicial.
-   Criar backend NestJS e módulos base.
-   Definir contratos HTTP.
-   Registrar decisões arquiteturais.

**Entrega:** frontend e backend executando, com arquitetura documentada.

## Etapa 2 --- Entrada e identificação do produto

-   Criar formulário de URL/descrição.
-   Validar entradas.
-   Implementar resolução segura de links suportados.
-   Integrar fonte autorizada de dados de produto.
-   Tratar erros, timeout e estados de interface.

**Entrega:** produto identificado com origem e momento da observação.

## Etapa 3 --- Ingestão e parsing de cupons

-   Criar entrada de texto colado.
-   Implementar parser determinístico inicial.
-   Criar testes com exemplos reais anonimizados.
-   Adicionar interpretação por IA atrás de uma interface.
-   Criar conector de fonte pública após análise de permissão.
-   Normalizar e deduplicar.

**Entrega:** coleção de cupons estruturados e rastreáveis.

## Etapa 4 --- Elegibilidade e cálculo

-   Implementar regras de validade e restrições.
-   Implementar cálculo percentual, fixo e frete.
-   Tratar dados desconhecidos e conflitos.
-   Implementar nível de evidência.
-   Criar testes de borda e tabelas de decisão.

**Entrega:** motor determinístico testado sem depender da IA.

## Etapa 5 --- Ranking e interface

-   Criar cards e listagem.
-   Mostrar economia, preço estimado e restrições.
-   Mostrar fonte e horário da evidência.
-   Implementar ordenação.
-   Implementar copiar código e abrir anúncio.
-   Adicionar histórico básico.

**Entrega:** MVP funcional.

## Etapa 6 --- Segurança e qualidade

-   Revisar SSRF, XSS, autenticação e autorização.
-   Implementar rate limiting.
-   Adicionar testes de integração e E2E.
-   Configurar logs e métricas.
-   Revisar dependências e segredos.
-   Testar falhas de fontes externas.

**Entrega:** MVP com controles de segurança e qualidade.

## Etapa 7 --- Evolução

-   Avaliar novas fontes e marketplaces.
-   Melhorar extração e interpretação.
-   Medir precisão por fonte.
-   Melhorar cache e filas quando necessário.
-   Evoluir feedback e histórico.
-   Reavaliar arquitetura com base em métricas reais.

**Entrega:** plataforma extensível.

## Ciclo de trabalho por tarefa

1.  Definir comportamento e critérios de aceite.
2.  Solicitar análise do Codex sem alteração de código.
3.  Revisar proposta e riscos.
4.  Aprovar implementação pequena.
5.  Executar testes e revisar diff.
6.  Pedir explicação dos conceitos usados.
7.  Atualizar documentação e registrar decisão relevante.

### Situação da etapa 2

O formulário e a validação local de descrições e URLs HTTPS do Mercado Livre estão implementados. A entrada não é enviada ao servidor e nenhum link é acessado. A identificação real ainda depende da escolha de uma fonte autorizada; por isso, a interface informa que o resultado está pendente.

### Situação da etapa 3

A importação manual e o parser determinístico inicial estão implementados no frontend. O parser reconhece códigos promocionais, deduplica códigos e tenta extrair percentual, valor mínimo e teto na mesma linha. A interpretação é heurística e não confirma validade. IA e conectores externos continuam pendentes.

### Situação da etapa 4

O motor determinístico inicial está implementado em `frontend/src/app/coupon-eligibility.ts`, com validade, valor mínimo, desconto percentual com teto e desconto fixo. Resultado sem validade, preço ou regra suficiente é `UNKNOWN`. Os cálculos são estimativas e não confirmam aplicação. Integração na tela de resultados depende de produto identificado e regras normalizadas pelo parser.

### Situação da etapa 5

A interface agora ordena os cupons extraídos pelo desconto estimado com base em um preço informado manualmente, mostrando economia e preço final estimados quando há dados suficientes. A elegibilidade continua UNKNOWN porque validade e disponibilidade não são confirmadas. Histórico, origem/timestamp, copiar código e abrir anúncio seguem pendentes de fontes e fluxo de produto completos.

### Ações locais e histórico

Os cards permitem copiar códigos e o link do anúncio só aparece após validação local da URL HTTPS do Mercado Livre, abrindo em nova aba com `noopener noreferrer`. O histórico é salvo apenas no armazenamento local do navegador, limitado a 20 entradas estruturadas, com timestamp UTC, domínio ou rótulo genérico de descrição, códigos extraídos e origem `USER_PASTED`. O texto integral colado não é salvo e o histórico pode ser apagado. Isso não comprova disponibilidade do cupom; evidências de fontes externas continuam pendentes de integração autorizada.

### Revisão posterior da etapa 5

Histórico local, cópia de código e abertura explícita do anúncio validado estão implementados. O histórico é atualizado pela pesquisa atual, sem criar um registro por alteração no texto. Permanecem pendentes evidências fornecidas por fonte autorizada, sincronização de histórico e identificação real do produto.
