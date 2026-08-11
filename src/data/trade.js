/* Trade division resources.
   The Varsity modules are published free by Zerodha; the copies under
   public/resources/trade mirror the official PDFs at
   https://zerodha.com/varsity/ */

const V = 'resources/trade';

const sections = [
  {
    title: 'Video Course',
    subtitle: 'Watch first if reading is slow going.',
    items: [
      {
        tag: 'video',
        title: 'Zerodha Varsity Video Modules',
        desc: 'The whole Varsity syllabus taught on video, free and without signup. The fastest way into the material if a 400 page PDF feels like too much to start with.',
        href: 'https://zerodha.com/varsity/video-modules/',
        linkText: 'Watch course',
      },
    ],
  },
  {
    title: 'Varsity Modules',
    subtitle: 'Thirteen modules, in order.',
    intro:
      'Zerodha Varsity is the clearest free education on Indian markets there is, and it runs in a deliberate order. Work through Modules 1 to 3 before touching anything on derivatives. Every PDF below is the official one, mirrored here so you can read offline.',
    items: [
      {
        tag: 'pdf',
        title: 'Module 1: Introduction to Stock Markets',
        desc: 'Why anyone invests, who the regulators are, and what actually happens when you place an order. Start here with no background at all.',
        href: `${V}/varsity-01-stock-markets.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Module 2: Technical Analysis',
        desc: 'Candlesticks, patterns, indicators, and where chart reading stops being useful. Honest about its own limits, which is rare.',
        href: `${V}/varsity-02-technical-analysis.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Module 3: Fundamental Analysis',
        desc: 'Reading annual reports and financial statements, then valuing a business from them. The module that pairs with the Finance division.',
        href: `${V}/varsity-03-fundamental-analysis.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Module 4: Futures Trading',
        desc: 'Leverage, margins, and how a futures contract settles. Do not skip to options without this one.',
        href: `${V}/varsity-04-futures-trading.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Module 5: Options Theory for Professional Trading',
        desc: 'Calls, puts, and the Greeks, built up slowly. The single best free explanation of options intuition in Indian markets.',
        href: `${V}/varsity-05-options-theory.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Module 6: Option Strategies',
        desc: 'Spreads, straddles, and when each one is the right structure. Read Module 5 first or none of it will land.',
        href: `${V}/varsity-06-option-strategies.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Module 7: Markets and Taxation',
        desc: 'How trading income is actually taxed in India, including turnover, audits, and carrying losses forward.',
        href: `${V}/varsity-07-markets-and-taxation.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Module 8: Currency and Commodity Futures',
        desc: 'Moving beyond equities into currency pairs and commodities, and how those contracts differ.',
        href: `${V}/varsity-08-currency-commodity.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Module 9: Risk Management and Trading Psychology',
        desc: 'Position sizing, stop losses, and the behavioural traps that end most trading accounts. Arguably the module that matters most.',
        href: `${V}/varsity-09-risk-and-psychology.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Module 10: Trading Systems',
        desc: 'Building and testing a rules-based system rather than trading on instinct.',
        href: `${V}/varsity-10-trading-systems.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Module 11: Personal Finance',
        desc: 'Retirement maths, mutual funds, and NAV. At 426 pages the longest module here, and worth it even if you never trade.',
        href: `${V}/varsity-11-personal-finance.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Module 12: Personal Finance, Insurance',
        desc: 'Term cover, health insurance, and how to tell a policy worth buying from one that is sold to you.',
        href: `${V}/varsity-12-insurance.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Module 13: Integrated Financial Modelling',
        desc: 'Building a full three-statement model from scratch. The natural bridge from this division into Finance.',
        href: `${V}/varsity-13-financial-modelling.pdf`,
        linkText: 'Open PDF',
      },
    ],
  },
  {
    title: 'Screeners and Tools',
    subtitle: 'Where you actually look things up.',
    intro:
      'Reading about a company is one thing, finding it is another. These are the screeners and trackers to keep open in a second tab while you work through the modules.',
    items: [
      {
        tag: 'tool',
        title: 'Screener.in',
        desc: 'Stock screener and fundamental analysis for Indian equities. Filter on any ratio, then read ten years of financials on one page. The default tool for Indian markets.',
        href: 'https://www.screener.in/',
        linkText: 'Open tool',
      },
      {
        tag: 'tool',
        title: 'Market Chameleon',
        desc: 'Stock screener for US-listed equities, with unusually good options and volatility analytics alongside the usual fundamentals.',
        href: 'https://marketchameleon.com/Screeners/Stocks',
        linkText: 'Open tool',
      },
      {
        tag: 'tool',
        title: 'Trendlyne',
        desc: 'Tracks what large investors and funds are holding, and lets you run a paper portfolio. Useful for testing an idea before any money is involved.',
        href: 'https://trendlyne.com/',
        linkText: 'Open tool',
      },
      {
        tag: 'tool',
        title: 'TradingView India',
        desc: 'Free charting across Indian equities, indices, and crypto. Pair it with Module 2 so you are practising on live charts rather than screenshots.',
        href: 'https://in.tradingview.com/',
        linkText: 'Open tool',
      },
    ],
  },
  {
    title: 'Research',
    subtitle: 'Thirty years of Indian market data.',
    items: [
      {
        tag: 'pdf',
        title: 'Motilal Oswal Wealth Creation Study, 1996 to 2025',
        desc: 'Every annual edition of the study in one volume, tracking which Indian companies created wealth over thirty years and what they had in common. Long, but the closest thing to a data set on Indian equity returns.',
        href: `${V}/motilal-oswal-wealth-creation-study.pdf`,
        linkText: 'Open PDF',
      },
    ],
  },
  {
    title: 'Books',
    subtitle: 'Read after the modules, not before.',
    items: [
      {
        tag: 'book',
        title: 'How to Make Money in Stocks',
        desc: "William O'Neil's CAN SLIM method, combining fundamentals with chart timing. Prescriptive where Varsity is neutral.",
        href: 'https://www.goodreads.com/book/show/72151.How_to_Make_Money_in_Stocks',
        linkText: 'View book',
      },
      {
        tag: 'book',
        title: 'The Alchemy of Finance',
        desc: "George Soros on reflexivity: the idea that prices shape the fundamentals they are meant to reflect. Difficult, and worth the difficulty.",
        href: 'https://www.goodreads.com/book/show/369708.The_Alchemy_of_Finance',
        linkText: 'View book',
      },
      {
        tag: 'book',
        title: 'Principles: Life and Work',
        desc: 'Ray Dalio on the decision rules he built running Bridgewater. More about thinking under uncertainty than about markets.',
        href: 'https://www.goodreads.com/book/show/34536488-principles',
        linkText: 'View book',
      },
    ],
  },
];

export default sections;
