import { INSTITUICAO, ROTAS_LEGAIS } from './documentosLegais'

export function LinksLegais() {
  return (
    <nav className="legal-links" aria-label="Documentos legais">
      <a href={ROTAS_LEGAIS.termos} target="_blank" rel="noopener noreferrer">
        Termos de Uso
      </a>
      <span aria-hidden="true">·</span>
      <a href={ROTAS_LEGAIS.privacidade} target="_blank" rel="noopener noreferrer">
        Política de Privacidade
      </a>
    </nav>
  )
}

export function RodapePainel() {
  return (
    <footer className="app-footer">
      <p>
        {INSTITUICAO.sistema} · {INSTITUICAO.nome}
      </p>
      <LinksLegais />
    </footer>
  )
}
