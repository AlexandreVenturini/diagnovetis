import type { DocumentoLegal, RotaLegal } from './documentosLegais'
import { POLITICA_PRIVACIDADE } from './politicaPrivacidade'
import { TERMOS_USO } from './termosUso'

export const DOCUMENTOS_LEGAIS: Record<RotaLegal, DocumentoLegal> = {
  privacidade: POLITICA_PRIVACIDADE,
  termos: TERMOS_USO,
}
