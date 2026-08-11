/* Finance division resources.
   The boot camp PDFs under public/resources were produced by the Finance &
   Economics Club, IIT Guwahati. */

const sections = [
  {
    title: 'Boot Camp',
    subtitle: 'A self-paced start, twelve days end to end.',
    items: [
      {
        tag: 'pdf',
        title: 'Fundamental Analysis Boot Camp, Book 1',
        desc: 'The opening half of a twelve-day self-paced course on fundamental analysis, built by the Finance and Economics Club at IIT Guwahati.',
        href: 'resources/fundamental-analysis-bootcamp-1.pdf',
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Fundamental Analysis Boot Camp, Book 2',
        desc: 'The second half, moving from the basics into the advanced material. Work through Book 1 first.',
        href: 'resources/fundamental-analysis-bootcamp-2.pdf',
        linkText: 'Open PDF',
      },
    ],
  },
  {
    title: 'NISM Certification Workbooks',
    subtitle: 'The official SEBI-recognised syllabus.',
    intro:
      'NISM certifications are the standard credential for working in Indian securities markets, and several roles legally require one. These are the official workbooks published by the National Institute of Securities Markets. Start with Series XII if you have no background.',
    items: [
      {
        tag: 'pdf',
        title: 'Series XII: Securities Markets Foundation',
        desc: 'The entry point. Covers what the markets are, who the participants are, and how a trade actually settles. Begin here.',
        href: 'resources/nism-xii-securities-markets-foundation.pdf',
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Series VIII: Equity Derivatives',
        desc: 'Futures and options on equities: pricing, strategies, clearing, and the regulatory framework. The most widely taken of these.',
        href: 'resources/nism-viii-equity-derivatives.pdf',
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Series I: Currency Derivatives',
        desc: 'Exchange-traded currency futures and options, including how exchange rates are quoted and hedged.',
        href: 'resources/nism-i-currency-derivatives.pdf',
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Series IV: Interest Rate Derivatives',
        desc: 'Bond mathematics and interest rate futures. The most quantitative workbook in this set.',
        href: 'resources/nism-iv-interest-rate-derivatives.pdf',
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Series IX: Merchant Banking',
        desc: 'Issue management, IPOs, buybacks, and takeovers. Read this if investment banking is the target.',
        href: 'resources/nism-ix-merchant-banking.pdf',
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Series XIX-C: Alternative Investment Fund Managers',
        desc: 'AIF structures, strategies, valuation, and regulation. The longest workbook here at close to six hundred pages.',
        href: 'resources/nism-xix-c-aif-managers.pdf',
        linkText: 'Open PDF',
      },
    ],
  },
  {
    title: 'Modelling and Banking',
    subtitle: 'Practitioner reference material.',
    items: [
      {
        tag: 'pdf',
        title: 'Financial Modeling Handbook',
        desc: 'Financial Modeling World Cup. Statement anatomy, Excel functions, ratios, valuation methods, and modelling tips in ninety pages.',
        href: 'resources/financial-modeling-handbook.pdf',
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'J.P. Morgan M&A Reference Manual',
        desc: 'The bank\'s internal "M&A bible", written as a training guide for newcomers and a technical reference for practitioners.',
        href: 'resources/jpmorgan-ma-reference-manual.pdf',
        linkText: 'Open PDF',
      },
    ],
  },
  {
    title: 'Books',
    subtitle: 'Start at the top.',
    items: [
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
      {
        tag: 'book',
        title: 'Corporate Finance',
        desc: 'Berk and DeMarzo, the standard university text. Heavy going alone, but the reference your course will assume you own.',
        href: 'https://www.goodreads.com/book/show/149409072-corporate-finance-by-berk-jonathan-demarzo-peter-prentice-hall-2013',
        linkText: 'View book',
      },
      {
        tag: 'book',
        title: 'Investment Banking',
        desc: 'Rosenbaum and Pearl on valuation, leveraged buyouts, and M&A. The desk reference for anyone targeting banking.',
        href: 'https://www.goodreads.com/book/show/6455493-investment-banking',
        linkText: 'View book',
      },
      {
        tag: 'book',
        title: 'One Up On Wall Street',
        desc: 'Peter Lynch on finding investments in what you already understand. Readable in a weekend and hard to argue with.',
        href: 'https://www.goodreads.com/book/show/762462.One_Up_On_Wall_Street',
        linkText: 'View book',
      },
      {
        tag: 'free',
        title: 'Principles for Navigating Big Debt Crises',
        desc: 'Ray Dalio on how debt cycles play out, with case studies of the crises themselves. Published free by the author.',
        href: 'https://www.principles.com/big-debt-crises/',
        linkText: 'Download free',
      },
      {
        tag: 'book',
        title: 'Principles of Commodity Economics and Finance',
        desc: 'Daniel P. Ahn on how commodity markets price and hedge. Narrow, but the only text most people need on the subject.',
        href: 'https://www.goodreads.com/book/show/39644155-principles-of-commodity-economics-and-finance',
        linkText: 'View book',
      },
    ],
  },
  {
    title: 'Courses',
    subtitle: 'Open access, university grade.',
    items: [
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
    ],
  },
  {
    title: 'Reading',
    subtitle: 'Reference and daily context.',
    items: [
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
    ],
  },
  {
    title: 'Video and Tools',
    subtitle: 'Watch, then follow along.',
    items: [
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
        title: 'Damodaran Data Sets',
        desc: 'The valuation inputs behind the lectures: betas, risk premiums, and industry multiples, updated every January and free to download.',
        href: 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/data.html',
        linkText: 'Open data',
      },
    ],
  },
];

export default sections;
