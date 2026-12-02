import type { Metadata } from 'next'
import Image from 'next/image'
import { OverlapCircles } from '@/components/overlap-circles'

export const metadata: Metadata = { title: 'About | Levi Barense' }

export default function AboutPage() {
  return (
    <main className="portfolio-shell information-page about-page">
      <div className="page-identity">
        <OverlapCircles />
        <h1 className="portfolio-name">Levi<br />Barense</h1>
      </div>
      <div className="about-page-layout">
        <div className="about-page-copy">
          <p className="information-intro">Finding the overlap between different systemic problems.</p>
          <p>I am a <strong>Junior</strong> at the <strong>University of Michigan</strong> Studying <strong>urban technology</strong>, with a minor in <strong>Community Action &amp; Social Change</strong>, intending to pursue an accelerated <strong>Masters in Social Work</strong> Degree. With keen interests in the social implications of technology in cities, communities, and change movement, my studies have focused in digital and technology studies. I am passionate about increasing equitable access to the outdoors, food, and public services. In my career, <strong>I hope to contribute to the redesign of broken systems and services, removing access barriers and creating cohesive systems to improve equity.</strong></p>
          <p>I have the curiosity and passion for understanding and solving problems. My work examines systems and how people interact with them. My interests in cities, the outdoors, design, and the food system intersect in how humans experience cites.</p>
          <div className="about-sections">
            <section aria-labelledby="systems-thinking-heading">
              <h2 id="systems-thinking-heading">Systems-Thinking</h2>
              <p>Raised by an architect, I grew up observing the different built, social, and digital systems that played a part in our lives. These curiosities grew into the desire to understand, decode, and ultimately design complex systems.</p>
            </section>
            <section aria-labelledby="community-organizing-heading">
              <h2 id="community-organizing-heading">Community Organizing</h2>
              <p>One person can only make so much impact. Leading others to ideate through solutions for a problem in our own community and then actually</p>
            </section>
            <section aria-labelledby="design-facilitation-heading">
              <h2 id="design-facilitation-heading">Design Thinking and Facilitation</h2>
              <p>Facilitation is designing an experience in conversations for different stakeholders. I enjoy helping others work with design to achieve their project goals.</p>
            </section>
    
          </div>
        </div>
        <aside className="skills-photo-gallery" aria-label="Photos from presentations, travel, and community activities">
          <Image src="/skills/photo-6.webp" alt="Speaking to a group beside an Urbanism Club presentation about advocacy and education." width={1200} height={800} sizes="(max-width: 1000px) 90vw, 38vw" />
          <div className="skills-portrait-row">
            <Image src="/skills/photo-1.webp" alt="Looking toward the Golden Gate Bridge from a coastal overlook." width={1200} height={1600} sizes="(max-width: 1000px) 43vw, 18vw" />
            <Image src="/skills/photo-3.webp" alt="A selfie with a friend in the stands at Michigan Stadium." width={1200} height={1600} sizes="(max-width: 1000px) 43vw, 18vw" />
          </div>
        </aside>
      </div>
    </main>
  )
}
