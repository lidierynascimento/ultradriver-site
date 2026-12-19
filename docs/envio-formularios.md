# Envio de formulários

O suporte e o cadastro de motorista encaminham dados para suporte@ultradriver.com.br pela rota /api/submit do Cloudflare Pages Functions. O cadastro inclui CNH, CRLV e foto opcional como anexos, até 2 MB por arquivo.

## Configuração

1. No Pages, conecte o repositório com a branch de produção main. Configure o comando de build npm run build e o diretório de saída dist. A pasta functions deve permanecer na raiz do repositório.
2. Em Settings > Variables and Secrets do projeto Pages, configure RESEND_API_KEY como segredo com a chave de envio do Resend.
3. Configure EMAIL_FROM como Ultra Driver <site@mail.ultradriver.com.br> após verificar mail.ultradriver.com.br no Resend.
4. Faça um novo deployment e teste os formulários no domínio publicado. Consulte os registros do Resend se o envio falhar.

Nunca coloque a chave em variáveis VITE_ ou no Git. O servidor valida origem e tamanho dos arquivos. Configure proteção contra abuso no Cloudflare antes de divulgação pública.

## Privacidade

CNH e CRLV contêm dados pessoais. Restrinja o acesso à caixa de entrada, revise a política de privacidade e estabeleça prazo de retenção e exclusão.

Em desenvolvimento, o Vite sozinho não executa Pages Functions. Use npx wrangler pages dev dist após o build, com segredos locais fora do Git.
