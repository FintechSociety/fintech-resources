import PageHead from '../components/PageHead.jsx';
import ResSection from '../components/ResSection.jsx';
import Cta from '../components/Cta.jsx';

const BOOKS = [
  {
    tag: 'book',
    title: 'Heard on the Street',
    desc: "Timothy Crack's collection of real quant interview questions. The standard first pass before any trading or research interview.",
    href: 'https://www.goodreads.com/book/show/41501731-heard-on-the-street',
    linkText: 'View book',
  },
  {
    tag: 'book',
    title: 'A Practical Guide to Quantitative Finance Interviews',
    desc: 'Xinfeng Zhou\'s "green book", covering brainteasers, probability, and stochastic calculus, each worked through to a full solution.',
    href: 'https://www.goodreads.com/book/show/3696820-a-practical-guide-to-quantitative-finance-interviews',
    linkText: 'View book',
  },
  {
    tag: 'book',
    title: 'Options, Futures and Other Derivatives',
    desc: "Hull's reference text on pricing, hedging, and risk. Dense, but the vocabulary every desk assumes you already have.",
    href: 'https://www.goodreads.com/book/show/100827.Options_Futures_and_Other_Derivatives',
    linkText: 'View book',
  },
];

const COURSES = [
  {
    tag: 'free',
    title: 'MIT 18.S096: Mathematics with Applications in Finance',
    desc: 'Full lecture series on stochastic processes, portfolio theory, and modelling. Video, notes, and problem sets are all open.',
    href: 'https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/',
    linkText: 'Open course',
  },
  {
    tag: 'free',
    title: 'Khan Academy: Statistics and Probability',
    desc: 'The prerequisite almost everyone underestimates. Work through this before attempting interview question banks.',
    href: 'https://www.khanacademy.org/math/statistics-probability',
    linkText: 'Open course',
  },
  {
    tag: 'course',
    title: 'Machine Learning for Trading (Georgia Tech)',
    desc: 'Applying supervised and reinforcement learning to strategy design, with an emphasis on honest backtesting.',
    href: 'https://www.coursera.org/specializations/machine-learning-trading',
    linkText: 'Open course',
  },
];

const PRACTICE = [
  {
    tag: 'free',
    title: 'QuantStart',
    desc: 'Long-form articles on backtesting, time-series analysis, and execution, closer to practitioner writing than tutorials.',
    href: 'https://www.quantstart.com/',
    linkText: 'Visit',
  },
  {
    tag: 'free',
    title: 'Jane Street Puzzles',
    desc: 'A monthly problem published by the firm itself. Good calibration for the kind of reasoning trading interviews reward.',
    href: 'https://www.janestreet.com/puzzles/',
    linkText: 'Visit',
  },
  {
    tag: 'free',
    title: 'Project Euler',
    desc: 'Several hundred problems that sit exactly where mathematics meets implementation. Build the habit early.',
    href: 'https://projecteuler.net/',
    linkText: 'Visit',
  },
];

const TOOLS = [
  {
    tag: 'tool',
    title: 'QuantConnect',
    desc: 'Research environment and backtester with free historical data across equities, futures, and crypto.',
    href: 'https://www.quantconnect.com/',
    linkText: 'Open tool',
  },
  {
    tag: 'tool',
    title: 'pandas and NumPy',
    desc: 'The data layer underneath nearly every research desk. Learn these properly before reaching for anything heavier.',
    href: 'https://pandas.pydata.org/docs/getting_started/index.html',
    linkText: 'Documentation',
  },
  {
    tag: 'video',
    title: 'QuantPy',
    desc: 'Implementation walkthroughs covering options pricing, Monte Carlo, and portfolio optimisation, written out in Python.',
    href: 'https://www.youtube.com/@QuantPy',
    linkText: 'Watch',
  },
];

export default function Quant() {
  return (
    <>
      <PageHead
        eyebrow="Division 01"
        mark="m-quant"
        title="The mathematics behind the trade."
        lede="Probability, stochastic processes, and programming, from foundations through to backtesting a strategy and sitting a quantitative interview."
        image="images/div-quant.jpg"
        alt="A trading terminal displaying candlestick charts and an order book"
        meta={[
          { label: 'Entries', value: '12' },
          { label: 'Level', value: 'Intermediate to advanced' },
          { label: 'Assumes', value: 'Calculus, basic Python' },
        ]}
      />

      <main className="wrap section-top">
        <ResSection num="01" title="Books" subtitle="Read in this order." items={BOOKS} />
        <ResSection num="02" title="Courses" subtitle="Structured, mostly open access." items={COURSES} />
        <ResSection num="03" title="Practice" subtitle="Problems and practitioner writing." items={PRACTICE} />
        <ResSection num="04" title="Tools" subtitle="Where the work actually happens." items={TOOLS} />
      </main>

      <Cta
        title="Quant work rests on financial intuition."
        text="Knowing why an instrument is priced the way it is will take you further than another library. The Finance division covers that ground."
        to="/finance"
        btnLabel="Open Finance"
      />
    </>
  );
}
