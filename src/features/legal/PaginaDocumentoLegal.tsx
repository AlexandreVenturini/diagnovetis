import { Marca } from '../../components/common/Marca'
import { fecharDocumentoLegal, INSTITUICAO, type DocumentoLegal } from './documentosLegais'

export function PaginaDocumentoLegal({ documento }: { documento: DocumentoLegal }) {
  return (
    <main className="legal-page">
      <article className="legal-card">
        <header className="legal-header">
          <Marca />
          <div>
            <strong>{INSTITUICAO.sistema}</strong>
            <span>IFES Santa Teresa</span>
          </div>
        </header>
        <button type="button" className="text-back-button" onClick={fecharDocumentoLegal}>
          ← Voltar ao sistema
        </button>
        <h1>{documento.titulo}</h1>
        <p className="legal-date">Atualizada em {documento.atualizadoEm}</p>
        <p>{documento.introducao}</p>
        {documento.secoes.map((secao, indice) => (
          <section key={`${secao.titulo}-${indice}`}>
            {secao.titulo && <h2>{secao.titulo}</h2>}
            {secao.paragrafos?.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
            {secao.itens && (
              <ul>
                {secao.itens.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
    </main>
  )
}
