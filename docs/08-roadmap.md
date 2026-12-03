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
