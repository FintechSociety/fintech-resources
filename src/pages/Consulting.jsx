import PageHead from '../components/PageHead.jsx';
import ResSection from '../components/ResSection.jsx';
import Cta from '../components/Cta.jsx';

const BOOKS = [
  {
    tag: 'book',
    title: 'Case in Point',
    desc: "Cosentino's Ivy Case System plus several dozen worked cases. Treat it as a vocabulary, not a script to recite.",
    href: 'https://www.goodreads.com/book/show/114924.Case_in_Point',
    linkText: 'View book',
  },
  {
    tag: 'book',
    title: 'Case Interview Secrets',
    desc: 'Victor Cheng on what interviewers are grading: hypothesis-led thinking rather than memorised frameworks.',
    href: 'https://www.goodreads.com/book/show/15843985-case-interview-secrets',
    linkText: 'View book',
  },
  {
    tag: 'book',
    title: 'The Pyramid Principle',
    desc: "Minto's method for structured communication: lead with the answer, then support it. The single most transferable skill here.",
    href: 'https://www.goodreads.com/book/show/33206.The_Minto_Pyramid_Principle',
    linkText: 'View book',
  },
];

const PRACTICE = [
  {
    tag: 'free',
    title: 'PrepLounge',
    desc: 'The largest pool of case partners, plus an open case library. Live practice matters more than reading a fourth book.',
    href: 'https://www.preplounge.com/',
    linkText: 'Practise',
  },
  {
    tag: 'free',
    title: 'CaseCoach',
    desc: 'Cases and interview guidance built by former McKinsey interviewers, with a usable free tier.',
    href: 'https://casecoach.com/',
    linkText: 'Practise',
  },
  {
    tag: 'free',
    title: 'McKinsey Practice Cases',
    desc: 'Published by the firm itself. Start here to calibrate what a real case actually asks of you.',
    href: 'https://www.mckinsey.com/careers/interviewing',
    linkText: 'Practise',
  },
];

const GUIDES = [
  {
    tag: 'free',
    title: 'CaseInterview.com',
    desc: "Cheng's written companion material, including frameworks, worked structures, and sample interview audio.",
    href: 'https://www.caseinterview.com/',
    linkText: 'Read',
  },
  {
    tag: 'free',
    title: 'IGotAnOffer Consulting Guides',
    desc: 'The most current written guides on each case type, market sizing, and firm-by-firm interview processes.',
    href: 'https://igotanoffer.com/blogs/mckinsey-case-interview-blog',
    linkText: 'Read',
  },
  {
    tag: 'free',
    title: 'Management Consulted',
    desc: 'Fundamentals, compensation data, and a deep bank of market-sizing questions to drill against a timer.',
    href: 'https://managementconsulted.com/',
    linkText: 'Read',
  },
];

const VIDEO = [
  {
    tag: 'video',
    title: 'Firm Learning',
    desc: 'A former McKinsey manager working through cases and frameworks. Clear, unhurried, and free of sales pitch.',
    href: 'https://www.youtube.com/@FirmLearning',
    linkText: 'Watch',
  },
  {
    tag: 'video',
    title: 'IGotAnOffer Mock Interviews',
    desc: 'Complete recorded cases with commentary. Useful for hearing how a strong candidate narrates their reasoning.',
    href: 'https://www.youtube.com/@IGotAnOffer-consulting',
    linkText: 'Watch',
  },
  {
    tag: 'tool',
    title: 'RocketBlocks',
    desc: 'Drills for structuring, chart reading, and mental maths, the mechanical skills that decay without repetition.',
    href: 'https://www.rocketblocks.me/',
    linkText: 'Open tool',
  },
];

export default function Consulting() {
  return (
    <>
      <PageHead
        eyebrow="Division 02"
        mark="m-consult"
        title="Structure the problem before solving it."
        lede="Frameworks, market sizing, and the communication habits that consulting interviews are actually assessing, with the practice material to rehearse them."
        image="images/div-consulting.jpg"
        alt="A team working together with laptops around a long meeting table"
        meta={[
          { label: 'Entries', value: '12' },
          { label: 'Level', value: 'Beginner to advanced' },
          { label: 'Assumes', value: 'No prior background' },
        ]}
      />

      <main className="wrap section-top">
        <ResSection num="01" title="Books" subtitle="The case-prep canon." items={BOOKS} />
        <ResSection num="02" title="Case Practice" subtitle="Partners and live cases." items={PRACTICE} />
        <ResSection num="03" title="Guides" subtitle="Written reference material." items={GUIDES} />
        <ResSection num="04" title="Video and Drills" subtitle="Watch, then rehearse." items={VIDEO} />
      </main>

      <Cta
        title="Most cases are finance questions in disguise."
        text="Profitability, valuation, and market entry all rest on the fundamentals. Cover them once and every case gets easier."
        to="/finance"
        btnLabel="Open Finance"
      />
    </>
  );
}
