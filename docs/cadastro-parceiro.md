# Cadastro de parceiros

O modal envia um POST multipart/form-data ao endereço definido em VITE_PARTNER_REGISTRATION_URL. Configure a variável no ambiente de build do Vite. São aceitos endereços HTTPS ou caminhos relativos à origem.

O serviço deve validar novamente todos os campos e arquivos, limitar tamanho e tipos, controlar acesso e retenção, registrar o aceite e responder com status 2xx somente após receber o cadastro. Os arquivos são enviados nos campos cnh, crlv e photo (opcional). Os demais campos seguem os nomes em src/pages/PartnerRegistration/index.jsx.

Sem endpoint configurado, o formulário informa que o envio está indisponível. Os dados digitados permanecem apenas na memória da página até o envio ou fechamento.
