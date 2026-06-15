const WA_NUMBER = '5592984474314'

export function waLink(text) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
}

export function waOpen(text) {
  window.open(waLink(text), '_blank', 'noopener,noreferrer')
}

export const WA_TEXTS = {
  agendarVisita: () =>
    `Olá, Mr. Ted! 👓\n\nGostaria de agendar uma visita à ótica.\n\nPoderia me informar a disponibilidade?`,

  contato: ({ name, phone, service, message }) =>
    `Olá, Mr. Ted! 👓\n\nMeu nome é *${name}*${phone ? ` — telefone: ${phone}` : ''}.\n\n` +
    `*Interesse:* ${service}\n` +
    (message ? `*Mensagem:* ${message}\n` : '') +
    `\nAguardo o retorno. Obrigado!`,

  faceAnalysis: ({ shape, emoji, frames }) =>
    `Olá, Mr. Ted! 👓\n\nFiz a análise do meu rosto no site e o resultado foi:\n\n` +
    `${emoji} *Formato: ${shape}*\n\n` +
    `As armações sugeridas para mim foram:\n` +
    frames.map((f) => `• ${f}`).join('\n') +
    `\n\nGostaria de ver opções disponíveis para o meu formato de rosto. Pode me ajudar?`,

  cart: (items) => {
    const list = items.map((i) => `• ${i.name} (${i.brand}) — R$ ${i.price}`).join('\n')
    return (
      `Olá, Mr. Ted! 👓\n\nTenho interesse nos seguintes óculos:\n\n` +
      list +
      `\n\n*Total estimado: R$ ${items.reduce((s, i) => s + i.price, 0)}*\n\n` +
      `Poderia me passar mais informações e disponibilidade?`
    )
  },
}
