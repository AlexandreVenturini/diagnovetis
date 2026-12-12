import { describe, expect, it } from 'vitest'
import { validarCadastro, type DadosCadastro } from '../features/acesso/cadastro'
import { DOCUMENTOS_LEGAIS } from '../features/legal/documentos'
import { ROTAS_LEGAIS } from '../features/legal/documentosLegais'

const cadastro: DadosCadastro = {
  nome: 'Ana',
  email: 'ana@exemplo.com',
  senha: '123456',
  confirmacao: '123456',
  papel: 'veterinarian',
  crmvUf: 'ES',
  crmvNumero: '1234',
  matricula: '',
  aceite: true,
}

describe('Termos de uso e política de privacidade', () => {
  it('exige o aceite para criar a conta', () => {
    expect(validarCadastro(cadastro)).toBe('')
    expect(validarCadastro({ ...cadastro, aceite: false })).toContain('Termos de Uso')
  })
  it('tem uma página para cada rota pública', () => {
    expect(Object.keys(DOCUMENTOS_LEGAIS).sort()).toEqual(Object.keys(ROTAS_LEGAIS).sort())
    for (const documento of Object.values(DOCUMENTOS_LEGAIS)) {
      expect(documento.secoes.length).toBeGreaterThan(5)
      expect(documento.atualizadoEm).toMatch(/^\d{2}\/\d{2}\/\d{4}$/)
    }
  })
  it('a política cobre os temas exigidos pela LGPD', () => {
    const texto = JSON.stringify(DOCUMENTOS_LEGAIS.privacidade).toLowerCase()
    for (const tema of [
      'controlador',
      'para que os dados',
      'base legal',
      'compartilhamento',
      'cookies',
      'seus direitos',
      'encarregado',
    ])
      expect(texto, tema).toContain(tema)
  })
})
