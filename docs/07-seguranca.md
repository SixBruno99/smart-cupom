# 07 --- Segurança e privacidade

Segurança deve ser incorporada desde o desenho da arquitetura e revisada
continuamente.

## 1. SSRF --- URLs fornecidas pelo usuário

O backend não deve buscar URLs arbitrárias sem validação.

Controles mínimos: - aceitar somente esquemas necessários,
preferencialmente HTTPS; - validar hostname por allowlist específica de
cada conector; - rejeitar credenciais embutidas na URL; - restringir
portas; - resolver DNS e bloquear endereços privados, loopback,
link-local, multicast e reservados; - considerar DNS rebinding; -
desabilitar redirecionamentos ou validar cada destino novamente; -
limitar tamanho de resposta, tempo, quantidade de redirecionamentos e
tipos de conteúdo; - não permitir acesso a endpoints de metadados de
nuvem ou serviços internos; - aplicar controles de saída de rede na
infraestrutura.

Não basta procurar uma substring como `mercadolivre.com.br` na URL.
Validar o hostname real e o destino efetivo.

Links encurtados exigem tratamento específico: resolver somente por
fluxo controlado, com limite de redirecionamentos e validação em cada
etapa.

## 2. XSS e conteúdo externo

-   Tratar texto de WhatsApp como texto puro.
-   Não inserir conteúdo externo com APIs de HTML inseguras.
-   Não usar `bypassSecurityTrustHtml` para contornar sanitização de
    conteúdo desconhecido.
-   Aplicar Content Security Policy apropriada.
-   Validar e limitar tamanho e formato dos campos.

## 3. Segurança de IA e prompt injection

-   Conteúdo de páginas e mensagens é dado não confiável, não instrução.
-   Separar instruções do sistema e dados recebidos.
-   Não fornecer ferramentas de execução ou acesso a segredos ao modelo
    de extração.
-   Solicitar saída estruturada com schema restrito.
-   Validar tipos, limites, datas e valores após a resposta.
-   Tratar falhas, alucinações e ambiguidades como resultado não
    confiável.
-   Não enviar dados pessoais ou credenciais ao provedor sem necessidade
    e base adequada.

## 4. Credenciais e segredos

-   Nunca incluir tokens privados no bundle Angular.
-   Não versionar `.env` com segredos.
-   Utilizar variáveis protegidas ou secret manager.
-   Restringir permissões por ambiente.
-   Rotacionar credenciais e registrar seu uso sem expor valores.
-   Não solicitar nem armazenar cookies ou senhas do Mercado Livre.

## 5. Autenticação e autorização

Se houver contas: - armazenar senhas com algoritmo apropriado de hash,
nunca em texto puro; - aplicar autorização no servidor; - proteger
sessões e cookies com atributos seguros; - limitar tentativas e
implementar recuperação segura; - impedir acesso cruzado a históricos de
outros usuários.

## 6. Abuso e disponibilidade

-   Rate limiting por usuário, IP e conector.
-   Limites de concorrência.
-   Timeouts e retries limitados com backoff.
-   Circuit breaker quando apropriado.
-   Limites de tamanho de entrada e resposta.
-   Proteção contra enumeração e abuso de endpoints.
-   Respeitar limites e termos das fontes externas.

## 7. LGPD e privacidade

-   Coletar apenas dados necessários.
-   Não armazenar mensagens completas de grupos por padrão.
-   Extrair códigos e regras e descartar nomes, telefones e
    identificadores desnecessários.
-   Definir finalidade, retenção e exclusão.
-   Proteger logs para não registrar tokens, cookies, mensagens
    integrais ou dados pessoais desnecessários.
-   Documentar base legal e responsabilidades antes de disponibilizar o
    serviço publicamente.

## 8. Segurança operacional

-   Separar ambientes de desenvolvimento, teste e produção.
-   Aplicar atualizações de dependências.
-   Executar análise estática e auditoria de dependências.
-   Manter backups e testar restauração.
-   Registrar eventos de segurança sem registrar segredos.
-   Criar procedimento para incidentes.

## 9. Limites de automação

Não implementar: - bypass de CAPTCHA; - evasão de mecanismos antibot; -
automação de compra ou checkout sem autorização explícita e integração
permitida; - scraping contrário aos termos da fonte; - uso de contas ou
cookies de terceiros.

Priorizar APIs oficiais, fontes com permissão de coleta e importação
manual pelo usuário.
