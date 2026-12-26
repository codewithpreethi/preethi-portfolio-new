import { useEffect } from 'react'
import { Download } from 'lucide-react'
import certs from './data/certifications'

const BASE = import.meta.env.BASE_URL

const assetUrl = (file) => `${BASE}${file.replace(/^\//, '')}`

// Only files inside /certificates/ with these extensions can be shown.
const OK = /^\/certificates\/[\w.\- ]+\.(png|jpe?g|pdf)$/i

export const certUrl = (file) =>
  `${BASE}?cert=${encodeURIComponent(file)}`

export const getCertParam = () => {
  const f = new URLSearchParams(window.location.search).get('cert')
  return f && OK.test(f) ? f : null
}

export function CertViewer({ file }) {
  const meta = certs.find((c) => c.link === file)
  const name = file.split('/').pop()
  const title = meta ? meta.name : 'Certificate'
  const url = assetUrl(file)

  useEffect(() => {
    document.title = title + ' | Preethi V'
  }, [title])

  return (
    <div className="cv">
      <div className="bgfx" aria-hidden="true">
        <i className="orb o1" />
        <i className="orb o2" />
      </div>

      <header className="cv-bar">
        <a className="btn ghost" href={BASE}>
          ← Back to Portfolio
        </a>

        <a className="btn grad" href={url} download={name}>
          <Download size={16} />
          Download Certificate
        </a>
      </header>

      <h1 className="cv-t">{title}</h1>

      {meta && (
        <p className="cv-s">
          {meta.issuer} · {meta.date}
        </p>
      )}

      <div className="glass cv-box">
        {/\.pdf$/i.test(file) ? (
          <object
            data={url}
            type="application/pdf"
            className="cv-pdf"
            aria-label={title}
          >
            <p>
              This browser can't show the PDF here.
              <a href={url} target="_blank" rel="noreferrer">
                Open the PDF
              </a>{' '}
              or use Download Certificate.
            </p>
          </object>
        ) : (
          <img src={url} alt={title + ' certificate'} />
        )}
      </div>
    </div>
  )
}