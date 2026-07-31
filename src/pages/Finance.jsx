import PageHead from '../components/PageHead.jsx';
import ResSection from '../components/ResSection.jsx';
import Cta from '../components/Cta.jsx';

const BOOKS = [
  {
    tag: 'book',
    title: 'The Psychology of Money',
    desc: 'Housel on why behaviour, not arithmetic, decides most financial outcomes. The best first book on this list.',
    href: 'https://www.goodreads.com/book/show/41881472-the-psychology-of-money',
    linkText: 'View book',
  },
  {
    tag: 'book',
    title: 'The Intelligent Investor',
    desc: "Graham's case for treating a share as a claim on a business. Dated in its examples, unchanged in its argument.",
    href: 'https://www.goodreads.com/book/show/106835.The_Intelligent_Investor',
    linkText: 'View book',
  },
  {
    tag: 'book',
    title: 'Investment Valuation',
    desc: "Damodaran's reference on valuing any asset: discounted cash flow, relative valuation, and where each one breaks.",
    href: 'https://www.goodreads.com/book/show/391488.Investment_Valuation',
    linkText: 'View book',
  },
];

const COURSES = [
  {
    tag: 'free',
    title: 'Zerodha Varsity',
    desc: 'The clearest free introduction to Indian markets, running from what a stock exchange does through to options strategies.',
    href: 'https://zerodha.com/varsity/',
    linkText: 'Open course',
  },
  {
    tag: 'free',
    title: 'Damodaran Online',
    desc: 'Complete NYU corporate finance and valuation courses. Lectures, slides, spreadsheets, and datasets, all published openly.',
    href: 'https://pages.stern.nyu.edu/~adamodar/',
    linkText: 'Open course',
  },
  {
    tag: 'course',
    title: 'Financial Markets (Yale)',
    desc: "Robert Shiller's survey of how banking, insurance, and securities markets fit together. Free to audit.",
    href: 'https://www.coursera.org/learn/financial-markets-global',
    linkText: 'Open course',
  },
];

const READING = [
  {
    tag: 'free',
    title: 'Investopedia',
    desc: 'The reference to keep open in a second tab. Reliable definitions for every term the other resources assume.',
    href: 'https://www.investopedia.com/',
    linkText: 'Visit',
  },
  {
    tag: 'free',
    title: 'Finshots',
    desc: 'One business story explained in about three minutes each weekday. The lowest-effort way to build market context.',
    href: 'https://finshots.in/',
    linkText: 'Visit',
  },
  {
    tag: 'free',
    title: 'Corporate Finance Institute',
    desc: 'Free fundamentals in accounting, Excel, and financial modelling, a reasonable bridge toward analyst work.',
    href: 'https://corporatefinanceinstitute.com/collections/',
    linkText: 'Visit',
  },
];

const VIDEO = [
  {
    tag: 'video',
    title: 'The Plain Bagel',
    desc: 'A CFA charterholder explaining investing concepts without hype. Notable for saying when something is a bad idea.',
    href: 'https://www.youtube.com/@ThePlainBagel',
    linkText: 'Watch',
  },
  {
    tag: 'video',
    title: 'Aswath Damodaran',
    desc: 'Full university lectures on valuation and corporate finance, uploaded semester by semester.',
    href: 'https://www.youtube.com/@AswathDamodaranonValuation',
    linkText: 'Watch',
  },
  {
    tag: 'tool',
    title: 'TradingView',
    desc: 'Free charting across equities, indices, and crypto. Use it to follow the companies you are reading about.',
    href: 'https://www.tradingview.com/',
    linkText: 'Open tool',
  },
];

export default function Finance() {
  return (
    <>
      <PageHead
        eyebrow="Division 03"
        mark="m-finance"
        title="How capital is priced and allocated."
        lede="Markets, corporate finance, and valuation, beginning at what a share actually represents and ending at a discounted cash flow model you have built yourself."
        image="images/div-finance.jpg"
        alt="Financial documents, a calculator, and a pen arranged on a desk"
        meta={[
          { label: 'Entries', value: '12' },
          { label: 'Level', value: 'Beginner' },
          { label: 'Assumes', value: 'No prior background' },
        ]}
      />

      <main className="wrap section-top">
        <ResSection num="01" title="Books" subtitle="Start at the top." items={BOOKS} />
        <ResSection num="02" title="Courses" subtitle="Open access, university grade." items={COURSES} />
        <ResSection num="03" title="Reading" subtitle="Reference and daily context." items={READING} />
        <ResSection num="04" title="Video and Tools" subtitle="Watch, then follow along." items={VIDEO} />
      </main>

      <Cta
        title="Fundamentals covered?"
        text="Quant applies the mathematics to price these instruments; Consulting applies the reasoning to business problems. Both build on this division."
        to="/quant"
        btnLabel="Open Quant"
      />
    </>
  );
}
