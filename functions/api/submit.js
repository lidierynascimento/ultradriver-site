const recipient = 'suporte@ultradriver.com.br';
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const respond = (status, message) => Response.json({ message }, { status, headers: { 'Cache-Control': 'no-store' } });
const personal = {
  fullName: 'Nome completo', cpf: 'CPF', birthDate: 'Nascimento', email: 'E-mail',
  phone: 'Celular', postalCode: 'CEP', state: 'UF', city: 'Cidade', district: 'Bairro',
  street: 'Rua', addressNumber: 'Número', addressExtra: 'Complemento',
  cnhNumber: 'CNH', cnhCategory: 'Categoria CNH', cnhExpiry: 'Validade CNH',
  ear: 'EAR', vehicleType: 'Tipo de veículo', plate: 'Placa', brand: 'Marca',
  model: 'Modelo', color: 'Cor', modelYear: 'Ano', ownership: 'Vínculo'
};
const clean = (value, max = 250) => typeof value === 'string' ? value.trim().slice(0, max) : '';
function base64(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(binary);
}
export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  if (!origin || origin !== new URL(request.url).origin) return respond(403, 'Origem inválida.');
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) return respond(503, 'Envio ainda não configurado.');
  const length = Number(request.headers.get('Content-Length') || 0);
  if (length > 7 * 1024 * 1024) return respond(413, 'Tamanho de envio inválido.');
  // The optional Cloudflare rate-limit binding must be configured for production.
  if (env.FORM_RATE_LIMITER) {
    const result = await env.FORM_RATE_LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
    if (!result.success) return respond(429, 'Tente novamente mais tarde.');
  }
  try {
    const reader = request.body?.getReader();
    if (!reader) return respond(400, 'Envio vazio.');
    const chunks = [];
    let size = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 7 * 1024 * 1024) {
        await reader.cancel();
        return respond(413, 'Tamanho de envio inválido.');
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    const form = await new Response(bytes, { headers: { 'Content-Type': request.headers.get('Content-Type') || '' } }).formData();
    const kind = clean(form.get('kind'));
    const attachments = [];
    let subject, replyTo, lines;
    if (kind === 'support') {
      const name = clean(form.get('name'), 120);
      const email = clean(form.get('email'), 254);
      const role = clean(form.get('role'));
      const topic = clean(form.get('subject'));
      const message = clean(form.get('message'), 1500);
      if (!name || !emailPattern.test(email) || !['Motorista', 'Passageiro'].includes(role) || !topic || !message) return respond(400, 'Confira os campos.');
      subject = 'Ultra Driver - Suporte';
      replyTo = email;
      lines = ['Perfil: ' + role, 'Nome: ' + name, 'E-mail: ' + email, 'Assunto: ' + topic, '', message];
    } else if (kind === 'partner') {
      const email = clean(form.get('email'), 254);
      if (form.get('consent') !== 'true' || !emailPattern.test(email) || !clean(form.get('fullName')) || !clean(form.get('cpf')) || !clean(form.get('phone')) || !clean(form.get('plate'))) return respond(400, 'Confira o cadastro.');
      lines = ['Cadastro de motorista para análise'];
      for (const [key, label] of Object.entries(personal)) {
        const value = clean(form.get(key));
        if (value) lines.push(label + ': ' + value);
      }
      const allowed = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'application/pdf': 'pdf' };
      for (const key of ['cnh', 'crlv', 'photo']) {
        const file = form.get(key);
        if (!file || typeof file === 'string' || !file.size) {
          if (key !== 'photo') return respond(400, 'Documentos obrigatórios ausentes.');
          continue;
        }
        if (!allowed[file.type] || file.size > 2 * 1024 * 1024 || (key === 'photo' && !file.type.startsWith('image/'))) return respond(400, 'Arquivo inválido.');
        attachments.push({ filename: key + '.' + allowed[file.type], content: base64(new Uint8Array(await file.arrayBuffer())) });
      }
      lines.push('Aceite dos termos e política: sim');
      subject = 'Ultra Driver - Cadastro de motorista';
      replyTo = email;
    } else return respond(400, 'Tipo de formulário inválido.');
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env.EMAIL_FROM, to: [recipient], reply_to: replyTo, subject, text: lines.join('\n'), ...(attachments.length ? { attachments } : {}) })
    });
    if (!response.ok) return respond(502, 'Não foi possível encaminhar o e-mail.');
    return respond(200, 'Mensagem encaminhada.');
  } catch {
    return respond(400, 'Não foi possível processar o envio.');
  }
}
