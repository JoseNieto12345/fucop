import { TRUSTED_COMPANIES } from '../data/landingData'

/** Horizontal trust strip highlighting client companies. */
export function TrustedBySection() {
  return (
    <section className="trusted" aria-label="Empresas que confían en FUCOP">
      <div className="section-container trusted__inner">
        <p className="trusted__title">
          Empresas y emprendedores que confían en FUCOP
        </p>
        <div className="trusted__logos">
          {TRUSTED_COMPANIES.map((company) => (
            <span key={company}>{company}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
