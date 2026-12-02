import { Construction } from "lucide-react"

export type CaseStudyFigure = {
  number: string
  imageAlt: string
  caption?: string
  imageSrc?: string
  aspectRatio?: string
  fullWidth?: boolean
}

export type CaseStudyContent = {
  title: string
  category: string
  teammates: string[]
  course: string
  professor?: string
  keyInsights?: [string, string]
  role?: [title: string, description: string]
  recognition?: string
  figureLayout?: 'research-stack'
  overview: string
  shortDescription?: string
  projectType?: string
  galleryTitle?: string
  galleryNote?: string
  overviewAsLeadCaption?: boolean
  figures: CaseStudyFigure[]
  archetypes?: CaseStudyFigure[]
  archetypesCaption?: string
  insightsCaption?: string
  insights?: CaseStudyFigure[]
}

const annArborImages = '/case-studies/making-data-in-downtown-ann-arbor'
const annArborOverview =
  'This project asked us to observe and make data around a particular urban object. We were asked to identify, count, and classify different types of the object to understand how they interface with their overarching urban system. My chosen system was communication and I chose to observe the storefronts of different businesses around downtown Ann Arbor. I started off by collecting data on all businesses in the four business areas in Ann Arbor: Kerrytown, Main street, State street, and South university. I collected 311 data points representing 166 businesses. I eventually divided the businesses into categories of slow, fast, and cafe, which is both slow and fast, and compared the cafes based off the area of downtown they were in.'

export const caseStudies: Record<string, CaseStudyContent> = {
  'making-data-in-downtown-ann-arbor': {
    title: 'Making Data in Downtown Ann Arbor',
    category: 'Design Research',
    teammates: ['Levi Barense'],
    course: 'UT 230',
    role: ["Independent Project", "I decided the scope of research, executed data collection, found insights in data, and visualized insights."],
    keyInsights: ["When creating a dataset it is important to consider the greater context of the dataset. I had to refocus my research after an initial round of data collection without clear goals.", "Colors are key. It is important for colors to be cohesive across variables, and they can be used to bring certain points out in the display of data."],
    professor: 'Wonyoung So',
    overview: annArborOverview,
    galleryTitle: 'Final Poster',
    overviewAsLeadCaption: true,
    shortDescription:
      'An urban observation and data visualization project about storefront communication across four downtown Ann Arbor business areas.',
    figures: [
      {
        number: '01',
        imageSrc: `${annArborImages}/final-poster.png`,
        imageAlt: 'Final poster mapping Ann Arbor storefronts and comparing cafe marketing ratings across four business areas.',
        caption: annArborOverview,
        aspectRatio: '1366 / 2112',
      },
      {
        number: '02',
        imageSrc: `${annArborImages}/first-draft.png`,
        imageAlt: 'First poster draft with bar charts, four neighborhood maps, and examples of restaurant storefronts.',
        caption: 'My first draft was an uninspired display of visuals. My classmates critiqued that there was too much text, that the text and colors were ununiform, and that there was no clear throughline. I came away understanding I needed to make sure that I was making a clear storyline that was supported by clear visuals, short captions, and impactful colors.',
        aspectRatio: '1366 / 2112',
      },
      {
        number: '03',
        imageSrc: `${annArborImages}/second-draft.png`,
        imageAlt: 'Second poster draft with one map of the four business areas, connecting arrows, and green doughnut charts.',
        caption: 'My second iteration used a better connected map to help the viewer see the spatial configuration of the four business areas. Using lines and bubbles I attempted to create a cohesive flow through the poster. I was given feedback saying that the colors felt disconnected and that after the line graph, the visual become cluttered and unclear. For my final submission I changed the colors so that they were cohesive with the map, added labels, and added an example of what high marketing looks like to ground the research and the visual.',
        aspectRatio: '1366 / 2112',
      },
      {
        number: '04',
        imageSrc: `${annArborImages}/data-snapshot.png`,
        imageAlt: 'Spreadsheet showing storefront observations coded by neighborhood, business pace, signage, and marketing rating.',
        caption: 'Snapshot of data that shows the coding of each business and the criteria that each cafe was examined upon.',
        aspectRatio: '2773 / 960',
      },
      {
        number: '05',
        imageSrc: `${annArborImages}/pin-up.png`,
        imageAlt: 'Second draft pinned to a wall with process posters documenting earlier charts, data collection, and color revisions.',
        caption: 'Pin-up with additional process posters for the second draft',
        aspectRatio: '1366 / 1070',
      },
    ],
  },
  'project-title-coming-soon': {
    title: 'Project title coming soon',
    keyInsights: ['Add the first key insight.', 'Add the second key insight.'],
    role: ["Role", "Add a one-line description of your role."],
    category: 'Project category',
    teammates: ['Levi Barense', 'Teammate name'],
    course: 'Class name',
    professor: 'Professor name',
    overview:
      'Write a short overview of the project here. Name the challenge, who it affects, and how the team approached it in two or three sentences.',
    figures: [
      {
        number: '01',
        imageAlt: 'Add descriptive alt text for the project image.',
        caption: 'Add a caption explaining what this image shows and why it matters.',
      },
      {
        number: '02',
        imageAlt: 'Add descriptive alt text for the project image.',
        caption: 'Describe the research, map, or process shown in this frame.',
      },
      {
        number: '03',
        imageAlt: 'Add descriptive alt text for the project image.',
        caption: 'Explain the outcome or insight represented by this visual.',
      },
    ],
  },
  'rebar-construction-communication': {
    title: 'Rebar',
    category: 'Business + Tech Innovation',
    teammates: ['Levi Barense','Swasti Hiremani', 'Jonah Riddle', 'Quinn Mittlestat', 'Kyra Kendall'],
    keyInsights: [
      "Construction companies have little incentive to produce desirable outcomes for neighbors. Our group pivoted from selling to contractors to developers to circumvent their varied incentives.",  "Transparency is key in construction. Residents understand delays but can’t understand them if there is no communication on delays and their causes.",],
    role: ["Business Analyst", "Led the business strategy, researched market conditions, and mapped the solution."],
      course: 'Business+Tech Innovation Jam',
    overview:
      'This team project was completed for a Business+Tech Innovation Jam through the Ross School of Business. Competitors are first asked to identify a real problem that entrepreneurship could contribute to solving. Inspired by one of our teammate’s struggles with nearby construction noise, we aimed to create a platform which would enable contractors to inform residents that are affected by construction side effects.',
    shortDescription:
      'A mock startup developed to fill a gap in communication between contractors and nearby residents in the current construction system. Our team identified a problem, ideated upon solutions, and created wireframes for a potential product intervention.',
    galleryTitle: 'Project Details',
    galleryNote:
      'A mock startup concept that connects contractors and nearby residents through timely project updates and feedback.',
    figures: [
      {
        number: '00',
        imageSrc: '/case-studies/rebar-construction-communication/title.png',
        imageAlt: 'Rebar title slide with the tagline “Laying the foundation for people-oriented construction communication.”',
        aspectRatio: '2496 / 1406',
      },
      {
        number: '01',
        imageSrc: '/case-studies/rebar-construction-communication/developer-pain-points.png',
        imageAlt:
          'Slide titled Developer Pain Points listing manual resident updates, difficult feedback, and trust challenges for small construction firms.',
        caption:
          'Our process began with evaluating the current conditions of the market and identifying the different stakeholders and their priorities.',
        aspectRatio: '16 / 9',
      },
      {
        number: '02',
        imageSrc:
          'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OgIz33KSJkRY7AuWpdMORiF5uYNVrm.png',
        imageAlt:
          'Solution slide outlining reduced wasted time, reduced costs, and increased trust and transparency.',
        caption:
          'We mapped potential solutions and ideated potential products that could be designed to alleviate the burdens which construction can create.',
        aspectRatio: '16 / 9',
      },
      {
        number: '03',
        imageSrc:
          'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-GSNzxPPRAHWOY18tt8qzvIbpuCnuSM.png',
        imageAlt:
          'Problem mapping diagram connecting resident clarity, developer feedback, and construction timeline visibility.',
        caption:
          'Problem mapping helped our team understand the intersections of the different stakeholders’ opinions and struggles.',
        aspectRatio: '16 / 9',
      },
      {
        number: '04',
        imageSrc:
          'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-y6Bhbuh2ImTRmHGzvWhqHmpK59dvVj.png',
        imageAlt:
          'Alternate product demo view of Rebar with project cards, construction notices, and a resident feedback callout.',
        caption:
          'The Rebar concept brings project notices and updates into one place, making it easier for residents to stay informed and share feedback.',
        aspectRatio: '16 / 9',
      },
      {
        number: '05',
        imageSrc: '/case-studies/rebar-construction-communication/calendar-and-map.png',
        imageAlt:
          'Rebar product demo showing project filters, a construction calendar, and nearby projects on a map.',
        caption:
          'Our team settled on an app that serves as a hub for nearby construction projects. Contractors could alert neighbors of service notices and timeline changes. Residents would be able to give feedback and updates about each project.',
        aspectRatio: '16 / 9',
      },
      {
        number: '06',
        imageSrc:
          'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-5frkenhkiQbqtfpMFh7KtjfuHKu5kQ.png',
        imageAlt:
          'Rebar closing slide describing communication between developers and residents and a more streamlined, informed construction process.',
        caption:
          'We imagined developers requiring contractors to use Rebar to help build trust and transparency with nearby residents.',
        aspectRatio: '16 / 9',
      },
    ],
  },
  'codesign-with-youth-in-av-development': {
    recognition: "Selected for publication and presentation at the 2026 Industrial Designer Society of America's International Design Conference in Pasadena, CA.",
    figureLayout: 'research-stack',
    title: 'Codesign with Youth in AV Development',
    category: 'Design research',
    keyInsights: ["Codesign enabled interviews allowed for interviewees to reveal ideas that wouldn’t have been seen in a traditional interview." , "In research of novel concepts and future casting, it is important to create  a  baseline of understanding for the varied experience of interviewees."],
    role: ["Design Leader", "Led the design of interviews, facilitated ideation of insights and design concepts, synchronized disparate  ideas, and led the writing of a research paper."],
    teammates: ['Levi Barense', 'Amy Boeving', 'Swasti Hiremani', 'Jonah Riddle'],
    course: 'UT 210 Listening: Design Ethnography',
      professor: 'Dr. Sheng Hung Lee',
    overview:
      'In one of two research-based studios that served as introductions to the design component of the Urban Technology degree, our team worked with General Motors to explore how people might use autonomous vehicles (AVs) in the future. We used grounded theory and design ethnography methods to develop findings with our participants. During the semester, our team submitted an abstract to IDSA’s International Design Conference, and our submission was accepted. Once we finished our research, we wrote a research paper that developed insights into design research, codesign, and the social implications of AVs,',
    shortDescription:
      'Tasked with exploring ‘the Future Autonomous Experience’ with the support of GM, our team used design ethnography and codesign to explore how autonomous vehicles might affect how adolescents develop their independence.',
    projectType: 'interviewing, design research, and codesign',
    galleryTitle: 'Project Details',
    galleryNote: 'Interview materials, recruitment, and rapid iteration shaped our research with adolescents and their families.',
    figures: [
      {
        number: '00',
        imageSrc: '/case-studies/codesign-with-youth-in-av-development/title.png',
        imageAlt: 'Parent–Child Perspectives on Autonomous Mobility title slide, subtitled “The Nuances of Navigating Independence and Personal Safety.”',
        aspectRatio: '3840 / 2150',
      },
      {
        number: '01',
        imageSrc:
          'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nnhs0dMy63GrfvCmLbSjvO302upZ6W.png',
        imageAlt:
          'Interview visual-assist materials introducing autonomous vehicles through exterior and interior examples and a dashboard design exercise.',
        caption:
          'Following the first round of interviews, we realized that AVs were an unfamiliar topic for participants. To establish a baseline understanding, we created materials to start a conversation about AVs.',
        aspectRatio: '16 / 9',
      },
      {
        number: '02',
        imageSrc:
          'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-cg0AsdDjUBmR3JueLrG4xVRTq6cWVD.png',
        imageAlt:
          'Interview synthesis slide with a parent participant quote and takeaways about location tracking and adolescent independence.',
        caption:
          'We conducted 10 interviews at a rapid pace, iterating and refining our process after each interview.',
        aspectRatio: '16 / 9',
      },
      {
        number: '03',
        fullWidth: true,
        imageSrc:
          'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-tiQ8qfOX16Sg918mOpcPEulziQkzwG.png',
        imageAlt:
          'Recruitment flow showing an initial interest email and screening survey with parents, consent, and a request to interview their children.',
        caption:
          'We first recruited parents as initial participants, then gained consent to interview their children.',
        aspectRatio: '16 / 9',
      },
      {
        number: '04',
        imageSrc:
          'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Y6pV3ZU1M5oYN5uepVwbkT3YOV5WkH.png',
        imageAlt:
          'Interview guide for the Future Autonomous Experience study, with an introduction and conversation prompts for adolescents.',
        caption:
          'Interview guides helped us have interesting conversations while still gathering information relevant to the research.',
        aspectRatio: '0.81 / 1',
      },
      {
        number: '05',
        imageSrc:
          'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ilA1mpaRQKVT34hfcGcyb8OZ3vDYpi.png',
        imageAlt:
          'Research diagram connecting questions about adolescent autonomy and family dynamics through autonomous vehicle capabilities.',
        caption: 'Our research explored how autonomous vehicle capabilities might support adolescent independence while shaping family dynamics.',
        aspectRatio: '16 / 9',
      },
    ],
    archetypesCaption: 'Created archetypes to help understand different perspectives and use cases for AVs.',
    archetypes: [
      { number: '01', imageSrc: '/case-studies/codesign-with-youth-in-av-development/concerned-parent.webp', imageAlt: 'Concerned Parent archetype connecting safety, awareness, and parental oversight with proposed AV controls.', aspectRatio: '3832 / 2160' },
      { number: '02', imageSrc: '/case-studies/codesign-with-youth-in-av-development/autonomous-native.webp', imageAlt: 'Autonomous Native archetype exploring everyday utility, human control, and connected AV systems.', aspectRatio: '1169 / 657' },
      { number: '03', imageSrc: '/case-studies/codesign-with-youth-in-av-development/freedom-rider.webp', imageAlt: 'Freedom Rider archetype highlighting driving identity, control, and autonomy through AV interface sketches.', aspectRatio: '1169 / 657' },
    ],
    insightsCaption: 'Created insights that revealed interviewee desires and synthesized different interview takeaways into cohesive arguments for design decisions.',
    insights: [
      {
        number: '01',
        imageSrc: '/case-studies/codesign-with-youth-in-av-development/location-monitoring-insight.webp',
        imageAlt: 'Insight slide explaining how location monitoring in autonomous vehicles can support familial trust, with participant quotes and a code-synthesis diagram.',
        aspectRatio: '1707 / 960',
      },
      {
        number: '02',
        imageSrc: '/case-studies/codesign-with-youth-in-av-development/driving-patterns-insight.webp',
        imageAlt: 'Insight slide linking customized AV driving patterns, lived experience, and trust, with an interview quote and code-synthesis diagram.',
        aspectRatio: '1710 / 960',
      },
    ],
  },
  'dining-hall-mechanics': {
    title: 'Dining Hall Mechanics',
    category: 'Strategic Design',
    professor: 'Ron Bronson',
    role: ["Independent project", "Conducted secondary research, conducted interviews of dining staff, researching individuals to tailor each question set to the system"],
    keyInsights: ['The problems that regular restaurants encounter scale and M-Dining has to anticipate and deal with the shocks.',  'People are integral to a large machine that large and different motivations are clear up and down the system.'],
    teammates: ['Levi Barense'],
    course: 'UT 402 · Public Mechanics',
    overview:
      'I interviewed five University of Michigan staff members to understand how campus dining operates at an institutional scale. I traced the roles and decisions involved in feeding the university, from supplier contracts and demand forecasting to food preparation and post-cost analysis.',
    galleryTitle: 'Project Details',
    galleryNote: 'Research questions, staff interviews, and a process map of the university’s food system.',
    figures: [
      {
        number: '00',
        imageSrc: '/case-studies/dining-hall-mechanics/title.png',
        imageAlt: 'How Does the University of Michigan Feed? A Report on the Mechanics of Food at an Institutional Scale.',
        aspectRatio: '1716 / 960',
      },
      {
        number: '01',
        imageSrc: '/case-studies/dining-hall-mechanics/key-questions.png',
        imageAlt: 'Research questions about how dining halls compare with restaurants, how dining staff coordinate, and how suppliers fit into sustainability goals.',
        caption: 'Before I began interviewing people who worked for and around MDining, I outlined key questions that would guide my conversations.',
        aspectRatio: '1686 / 946',
      },
      {
        number: '02',
        imageSrc: '/case-studies/dining-hall-mechanics/food-system.png',
        imageAlt: 'The UN Food and Agriculture Organization definition of a food system, highlighting six stages from production to disposal.',
        caption: 'I outlined the bounds of my investigation into what a campus food system looks like by looking at the UN FAO’s definition.',
        aspectRatio: '1714 / 960',
      },
      {
        number: '03',
        imageSrc: '/case-studies/dining-hall-mechanics/keith-soster.png',
        imageAlt: 'Interview slide for Keith Soster on the scale of MDining and its sustainability priorities.',
        caption: 'My first interview was with Keith Soster, who manages student projects with MDining and is a self proclaimed “sustainability geek.” He introduced me to other people who worked with the University along the supply chain from procurement to ordering of products and post cost analysis once they are cooked.',
        aspectRatio: '1715 / 960',
      },
      {
        number: '04',
        imageSrc: '/case-studies/dining-hall-mechanics/evan-sanford.png',
        imageAlt: 'Interview slide for Evan Sanford on menu planning, food waste, and forecasting large food orders.',
        caption: 'Evan was the person who was closest to food production that I talked to. He described challenges with purchasing food and managing production with sustainable methods.',
        aspectRatio: '1676 / 940',
      },
      {
        number: '05',
        imageSrc: '/case-studies/dining-hall-mechanics/gabe-benitez.png',
        imageAlt: 'Interview slide for Gabe Benitez on evaluating suppliers and creating vendor contracts.',
        caption: 'Gabe manages the creation of contracts with vendors and suppliers for foodservice businesses across the institution including Michigan Medicine, which is a lot larger than just MDining.',
        aspectRatio: '1674 / 938',
      },
      {
        number: '06',
        imageSrc: '/case-studies/dining-hall-mechanics/interviewees.png',
        imageAlt: 'Portraits and roles of the five university staff members interviewed for the project.',
        caption: 'I talked to three people who worked for MDining, Keith, Evan, and Eliza, and two people who worked for the larger university.',
        aspectRatio: '1656 / 930',
      },
      {
        number: '07',
        imageSrc: '/case-studies/dining-hall-mechanics/process-map.png',
        imageAlt: 'Process timeline covering contract procurement, consumption forecasting, supplier delivery, food preparation, inventory and ordering, and post-cost analysis.',
        caption: 'By the end of my interview project, I was able to map out the process and the individual actors in that.',
        aspectRatio: '1684 / 948',
      },
    ],
  },
}
