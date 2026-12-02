import Image from 'next/image'
import { BackToPortfolio } from '@/components/back-to-portfolio'
import type { CaseStudyContent, CaseStudyFigure } from '@/lib/case-studies'

type CaseStudyTemplateProps = {
  caseStudy: CaseStudyContent
}

type CaseStudyFigureGridProps = {
  figures: CaseStudyFigure[]
  layout?: CaseStudyContent['figureLayout']
}

function CaseStudyFigureGrid({ figures, layout }: CaseStudyFigureGridProps) {
  return (
    <div className={`case-study-figure-grid${layout ? ' case-study-research-stack' : ''}`}>
      {figures.map((figure, index) => (
        <figure
          className={`case-study-figure case-study-figure-${index + 1}${figure.fullWidth ? ' case-study-figure-wide' : ''}`}
          key={figure.number}
        >
          <div
            className="case-study-image-frame"
            style={figure.aspectRatio ? { aspectRatio: figure.aspectRatio } : undefined}
          >
            {figure.imageSrc ? (
              <Image
                className="case-study-image"
                src={figure.imageSrc}
                alt={figure.imageAlt}
                fill
                sizes={index === 0 ? '(max-width: 760px) 100vw, 90vw' : '(max-width: 760px) 100vw, 45vw'}
              />
            ) : (
              <div className="case-study-image-slot" aria-hidden="true">
                <span className="case-study-slot-number">Frame {figure.number}</span>
                <span className="case-study-slot-label">Image frame</span>
              </div>
            )}
          </div>
          {figure.caption && (
            <figcaption>
              <span>{figure.caption}</span>
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  )
}

export function CaseStudyTemplate({ caseStudy }: CaseStudyTemplateProps) {
  return (
    <main className="portfolio-shell case-study-shell">
      <div className="case-study-stage">
        <article
          className={`case-study-content${caseStudy.overviewAsLeadCaption ? ' case-study-poster-layout' : ''}`}
        >
          <header className="case-study-hero">
            <BackToPortfolio />
            <h1>{caseStudy.title}</h1>
            <div className="case-study-about-content">
              <ul className="case-study-meta" aria-label="Project details">
                {caseStudy.teammates.length > 1 ? (
                  <li aria-label={`Collaborators: ${caseStudy.teammates.slice(1).join(', ')}`}>
                    {`In collaboration with ${caseStudy.teammates.slice(1).join(', ')}`}
                  </li>
                ) : null}
                <li aria-label={`Class: ${caseStudy.course}`}>{caseStudy.course}</li>
                {caseStudy.professor ? (
                  <li aria-label={`Professor: ${caseStudy.professor}`}>
                    {caseStudy.professor}
                  </li>
                ) : null}
              </ul>
              <section className="case-study-summary" aria-label="Key insights and my role">
                <h2>Key Insights</h2>
                <div className="case-study-key-insights">
                  {(caseStudy.keyInsights ?? ['Add the first key insight.', 'Add the second key insight.']).map((insight, index) => (
                    <div className="case-study-insight-box" key={index}>
                      <p>{insight}</p>
                    </div>
                  ))}
                </div>
                <div className="case-study-role-box">
                  <strong>{caseStudy.role?.[0] ?? 'Role'}</strong>
                  <p>{caseStudy.role?.[1] ?? 'Add a one-line description of your role.'}</p>
                </div>
                {caseStudy.recognition ? (
                  <p className="case-study-recognition">{caseStudy.recognition}</p>
                ) : null}
              </section>
              {caseStudy.overviewAsLeadCaption ? null : (
                <p className="case-study-overview">{caseStudy.overview}</p>
              )}
            </div>
          </header>

          <section
            className="case-study-gallery"
            aria-label={caseStudy.overviewAsLeadCaption ? 'Project figures' : undefined}
            aria-labelledby={caseStudy.overviewAsLeadCaption ? undefined : 'case-study-gallery-title'}
          >
            {caseStudy.overviewAsLeadCaption ? null : (
              <div className="case-study-gallery-heading">
                <div className="case-study-section-heading">
                  <h2 id="case-study-gallery-title">
                    {caseStudy.galleryTitle ?? 'Selected frames'}
                  </h2>
                </div>
              </div>
            )}
            <CaseStudyFigureGrid figures={caseStudy.figures} layout={caseStudy.figureLayout} />
          </section>

          {caseStudy.archetypes?.length ? (
            <section className="case-study-gallery" aria-label="AV archetypes">
              <figure className="case-study-archetypes">
                <div className="case-study-archetype-row">
                  {caseStudy.archetypes.map((figure) => (
                    <div className="case-study-image-frame" key={figure.number} style={{ aspectRatio: figure.aspectRatio }}>
                      {figure.imageSrc ? (
                        <Image className="case-study-image" src={figure.imageSrc} alt={figure.imageAlt} fill sizes="(max-width: 760px) 85vw, 30vw" />
                      ) : null}
                    </div>
                  ))}
                </div>
                <figcaption>{caseStudy.archetypesCaption}</figcaption>
              </figure>
            </section>
          ) : null}

          {caseStudy.insights?.length ? (
            <section
              className="case-study-gallery case-study-insights"
              aria-label="Research insights"
            >
              <CaseStudyFigureGrid figures={caseStudy.insights} />
              {caseStudy.insightsCaption ? (
                <p className="case-study-shared-caption">{caseStudy.insightsCaption}</p>
              ) : null}
            </section>
          ) : null}

        </article>
      </div>

      <footer className="site-footer">
        <span>Levi Barense</span>
        <span>Finding the overlap</span>
      </footer>
    </main>
  )
}
