# Envio de formulários

O suporte e o cadastro de motorista encaminham dados para suporte@ultradriver.com.br pela função /api/submit do Cloudflare Pages. O cadastro inclui CNH, CRLV e foto opcional como anexos, até 2 MB por arquivo. A resposta ao e-mail pode ser enviada ao endereço informado pelo usuário.

## Configuração

1. Crie uma conta no Resend e verifique um domínio remetente em https://resend.com/domains.
2. No projeto Cloudflare Pages, em Settings > Variables and Secrets, configure RESEND_API_KEY como segredo com a chave de envio do Resend.
3. Configure EMAIL_FROM com um remetente do domínio verificado, por exemplo Ultra Driver <site@ultradriver.com.br> se esse domínio estiver verificado.
4. Faça um novo deployment. Use build npm run build e diretório dist. As Functions devem ser implantadas a partir da pasta functions na raiz do projeto, usando a integração Git do Pages ou Wrangler.
5. Teste os dois formulários no domínio publicado com dados de teste. Consulte os registros do Resend se o envio falhar.

Nunca coloque a chave em variáveis VITE_ ou no Git. O servidor valida origem e tamanho dos arquivos. Configure proteção contra abuso no Cloudflare antes de divulgação pública. A função aceita opcionalmente um binding de rate limiting chamado FORM_RATE_LIMITER. Configure também limites de requisições no WAF conforme o plano.

## Privacidade

CNH e CRLV contêm dados pessoais. Restrinja o acesso à caixa de entrada, revise a política de privacidade para informar o encaminhamento e estabeleça prazo de retenção e exclusão. Considere armazenamento privado para documentos quando o volume crescer.

Em desenvolvimento, o Vite sozinho não executa Pages Functions. Use o emulador do Cloudflare Pages com variáveis locais fora do Git para testar o envio.
