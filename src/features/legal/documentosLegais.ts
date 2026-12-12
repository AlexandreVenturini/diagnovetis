import { useSyncExternalStore } from 'react'

export type Secao = { titulo: string; paragrafos?: string[]; itens?: string[] }

export type DocumentoLegal = { titulo: string; atualizadoEm: string; introducao: string; secoes: Secao[] }

export const INSTITUICAO = {
  sistema: 'DiagnoVetis',
  nome: 'Instituto Federal do Espírito Santo (Ifes), Campus Santa Teresa',
  setor: 'Hospital Veterinário / curso de Medicina Veterinária',
  contatoSistema: '[e-mail do responsável pelo sistema: definir com o Ifes]',
  contatoEncarregado: '[contato do encarregado de dados do Ifes: definir com o Ifes]',
}

export const ROTAS_LEGAIS = { privacidade: '#/privacidade', termos: '#/termos' } as const

export type RotaLegal = keyof typeof ROTAS_LEGAIS

function rotaAtual(): RotaLegal | null {
  const encontrada = Object.entries(ROTAS_LEGAIS).find(([, hash]) => window.location.hash === hash)
  return encontrada ? (encontrada[0] as RotaLegal) : null
}

function observar(aoMudar: () => void) {
  window.addEventListener('hashchange', aoMudar)
  return () => window.removeEventListener('hashchange', aoMudar)
}

export function useRotaLegal() {
  return useSyncExternalStore(observar, rotaAtual, () => null)
}

export function fecharDocumentoLegal() {
  window.history.replaceState(null, '', window.location.pathname + window.location.search)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}
