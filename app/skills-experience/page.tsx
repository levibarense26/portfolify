import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { OverlapCircles } from '@/components/overlap-circles'

export const metadata: Metadata = { title: 'Skills & Experience | Levi Barense' }

const researchSkills = [
  {
    name: 'Design research & insight creation',
    description: 'Urban observation and data visualization to understand storefront communication across four downtown Ann Arbor business areas.',
    href: '/case-studies/making-data-in-downtown-ann-arbor',
    project: 'Making Data',
  },
  {
    name: 'Qualitative interviewing & analysis',
    description: 'Interview guides, participant recruitment, and analysis informed by ten interviews with adolescents and parents.',
    href: '/case-studies/codesign-with-youth-in-av-development',
    project: 'Youth AV codesign',
  },
  {
    name: 'Stakeholder analysis',
    description: 'Interviews with five university staff members and process mapping to understand campus dining operations.',
    href: '/case-studies/dining-hall-mechanics',
    project: 'Dining Hall Mechanics',
  },
  {
    name: 'Codesign',
    description: 'Visual prompts and design activities helped participants explore possible autonomous vehicle experiences.',
    href: '/case-studies/codesign-with-youth-in-av-development',
    project: 'Youth AV codesign',
  },
]

type LeadershipExample = {
  text: string
  role?: string
  article?: { title: string; href: string }
}

const leadershipSkills: { name: string; examples: LeadershipExample[] }[] = [
  {
    name: 'Meeting & planning facilitation',
    examples: [
      {
        text: 'Plan events that engage the public through actions that demonstrate how to improve cities.',
        article: {
          title: 'Urbanism Club takes over downtown parking spots for Park(ing) Day',
          href: 'https://www.michigandaily.com/news/ann-arbor/urbanism-club-takes-over-downtown-parking-spots-for-parking-day/',
        },
      },
      { text: 'Executed 32 weekly meetings over an academic year.' },
      { text: 'Led outreach and coordination for 10 speaker events with built environment and government professionals.' },
    ],
  },
  {
    name: 'Team coordination',
    examples: [
      {
        text: 'Lead the ideation, fabrication, and distribution of 18 benches across Ann Arbor.',
        article: {
          title: 'UMich Urbanism Club builds unsanctioned benches for Ann Arbor bus stops',
          href: 'https://www.michigandaily.com/news/ann-arbor/umich-urbanism-club-builds-unsanctioned-benches-for-ann-arbor-bus-stops/',
        },
      },
      { text: 'Coordinate team collaboration with community and university partners.' },
      { text: 'Hold teammates accountable to deadlines relating to organizational goals.' },
    ],
  },
  {
    name: 'Public speaking',
    examples: [
      {
        text: 'Advocate for the needs of students at city government meetings.',
        article: {
          title: 'Ann Arbor Planning Commission discusses the land-use plan',
          href: 'https://www.michigandaily.com/news/ann-arbor/ann-arbor-city-planning-commission-hosts-meeting-to-discusse-land-use-plan/',
        },
      },
      { text: 'Represent organizations through talks and stakeholder engagement.' },
    ],
  },
  {
    name: 'Roadmapping',
    examples: [
      {
        text: 'Represent a new undergraduate program and give feedback on curricular needs.',
        article: {
          title: 'UMich to launch an Urban Technology master’s program',
          href: 'https://www.michigandaily.com/news/academics/umich-to-launch-first-one-year-urban-tech-masters-program-in-the-nation/',
        },
      },
      { text: 'Maintain organizational planning documents.' },
      { text: 'Shaped long-term fundraising and alumni engagement strategy.' },
    ],
  },
]

// Placeholder ratings on a five-box scale. Replace with your own assessments.
const tools = [
  { name: 'Figma', rating: 5 },
  { name: 'Adobe Photoshop', rating: 3 },
  { name: 'Adobe Illustrator', rating: 4 },
  { name: 'Prototyping', rating: 4 },
  { name: 'Qualtrics', rating: 4 },
  { name: 'ATLAS.ti', rating: 4 },
  { name: 'Miro', rating: 5 },
  { name: 'Felt', rating: 3 },
  { name: 'Python', detail: 'Plotly · NumPy · pandas', rating: 2 },
  { name: 'CSS/HTML', rating: 2 },
]

const experience = [
  {
    organization: 'University of Michigan Taubman College',
    roles: [{ title: 'Instructional Assistant · UT202 Technology in Context', dates: 'August 2026 – Present' }],
  },
  {
    organization: 'Inter Cooperative Council',
    roles: [{ title: 'Alumni Team Chair', dates: 'September 2025 – Present' }],
  },
  {
    organization: 'Urbanism Club at Michigan',
    roles: [
      { title: 'President', dates: 'April 2026 – Present' },
      { title: 'Program Lead', dates: 'April 2025 – April 2026' },
    ],
  },
  {
    organization: 'Fowler Camp and Retreat Center',
    roles: [{ title: 'Wilderness and Program Staff', dates: 'June – August 2025' }],
  },
]

export default function SkillsExperiencePage() {
  return (
    <main className="portfolio-shell information-page skills-page">
      <div className="page-identity">
        <OverlapCircles />
        <h1 className="portfolio-name">Levi<br />Barense</h1>
      </div>
      <div className="skills-page-layout">
        <div className="skills-page-copy">
          <div className="skills-grid">
            <section className="leadership-skills" aria-labelledby="leadership-heading">
              <h2 id="leadership-heading" className="information-intro">Facilitation &amp; Leadership</h2>
              <ul className="leadership-list">
                {leadershipSkills.map((skill) => (
                  <li key={skill.name}>
                    <h3>{skill.name}</h3>
                    <ul>
                      {skill.examples.map((example) => (
                        <li key={example.text}>
                          <span>{example.text}</span>
                          {example.role && <span className="leadership-role">{example.role}</span>}
                          {example.article && (
                            <Link className="leadership-article" href={example.article.href}>
                              {example.article.title} ↗
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </section>
            <section className="research-skills" aria-labelledby="research-heading">
              <h2 id="research-heading" className="information-intro">Research</h2>
              <div className="research-cards">
                {researchSkills.map((skill) => (
                  <section key={skill.name}>
                    <h3>{skill.name}</h3>
                    <p>{skill.description}</p>
                    <Link href={skill.href}>{skill.project} ↗</Link>
                  </section>
                ))}
              </div>
            </section>

          </div>
          <section className="work-experience" aria-labelledby="experience-heading">
            <h2 id="experience-heading" className="information-intro">Experience</h2>
            {experience.map((entry) => (
              <div className="experience-entry" key={entry.organization}>
                <h3>{entry.organization}</h3>
                {entry.roles.map((role) => (
                  <div className="experience-role" key={role.title}>
                    <span>{role.title}</span>
                    <span className="experience-dates">{role.dates}</span>
                  </div>
                ))}
              </div>
            ))}
          </section>
          <section className="work-experience" aria-labelledby="recognition-heading">
            <h2 id="recognition-heading" className="information-intro">Awards &amp; Recognition</h2>
            <div className="experience-entry">
              <h3>Inter Cooperative Council Cooperator of the Year</h3>
              <p>Nominee · 2025–2026</p>
            </div>
            <div className="experience-entry">
              <h3>UMich Admissions Instagram Takeover</h3>
              <p>Nominated to represent the Urban Technology undergraduate degree program.</p>
            </div>
            <div className="experience-entry">
              <h3>Urban Technology Leadership Trek</h3>
              <p>One of eight students selected for the inaugural trip to explore what leadership means in an emerging industry.</p>
            </div>
          </section>
        </div>
        <div className="skills-page-sidebar">
          <section className="tools-skills" aria-labelledby="tools-heading">
            <h2 id="tools-heading" className="information-intro">Tools &amp; Methods</h2>

            <ul className="skill-list">
              {tools.map((tool) => (
                <li key={tool.name}>
                  <div className="skill-label">
                    <span>{tool.name}</span>
                    {tool.detail && <small className="skill-detail">{tool.detail}</small>}
                  </div>
                  <div
                    className="skill-box-scale"
                    role="meter"
                    aria-label={tool.name}
                    aria-valuemin={0}
                    aria-valuemax={5}
                    aria-valuenow={tool.rating}
                    aria-valuetext={`Placeholder rating: ${tool.rating} out of 5`}
                  >
                    {[1, 2, 3, 4, 5].map((box) => (
                      <span key={box} className={box <= tool.rating ? 'skill-box is-filled' : 'skill-box'} aria-hidden="true" />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
            <section className="learning-skills" aria-labelledby="learning-heading">
              <h3 id="learning-heading">Things I’m working on</h3>
              <ul>
                <li><span>Rhino</span><small className="skill-detail">Grasshopper</small></li>
                <li><span>GIS</span><small className="skill-detail">ArcGIS · QGIS</small></li>
              </ul>
            </section>
          </section>
          <aside className="skills-photo-gallery" aria-label="Photos from presentations and community activities">
            <Image src="/skills/photo-2.webp" alt="Presenting a cooperative onboarding proposal beside a diagram of joining the ICC." width={1200} height={900} sizes="(max-width: 1000px) 90vw, 38vw" />
            <Image src="/skills/photo-4.webp" alt="Standing with a group outdoors beside a building." width={1200} height={880} sizes="(max-width: 1000px) 90vw, 38vw" />
            <Image src="/skills/photo-5.webp" alt="Riding public transit with a friend." width={1200} height={900} sizes="(max-width: 1000px) 90vw, 38vw" />
          </aside>

        </div>
      </div>
    </main>
  )
}
