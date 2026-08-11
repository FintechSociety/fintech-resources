/* Quant division resources.
   Adapted from the Quant Roadmap repository built for Fintech x Ingenuity:
   https://github.com/AnkitGuin/Quant-RoadMap---Fintech-x-Ingenuity

   The roadmap splits quant hiring into three tracks, which differ more than
   people expect: Trader, Researcher, and Developer. */

const QT = 'https://github.com/AnkitGuin/Quant-RoadMap---Fintech-x-Ingenuity/blob/main/QT';

const sections = [
  /* ------------------------------------------------------------ Orientation */
  {
    title: 'Start Here',
    subtitle: 'What the job actually is.',
    intro:
      "Before picking a track, it helps to know what quants are paid to find. These two explain the industry in its own words rather than a recruiter's.",
    items: [
      {
        tag: 'video',
        title: 'Quantcepts: A Video Series on Quantitative Finance',
        desc: "WorldQuant's own playlist, starting from what an alpha is and building up. The clearest short introduction to how signals are researched and why most of them fail.",
        href: 'https://www.youtube.com/playlist?list=PLmpIWlqVqfbfaaMNMG7UmJ70n96lGLA6J',
        linkText: 'Watch series',
      },
      {
        tag: 'free',
        title: 'WorldQuant',
        desc: 'The firm behind the series above, and one of the larger quantitative managers. Worth reading for how it describes the research process and the roles it hires into.',
        href: 'https://www.worldquant.com/',
        linkText: 'Visit',
      },
    ],
  },

  /* ---------------------------------------------------------------- Trader */
  {
    title: 'Quant Trader: Practice',
    subtitle: 'Speed and intuition under pressure.',
    intro:
      'Quant traders make fast decisions under uncertainty. Compared with research roles, interviews lean far harder on mental arithmetic, probability, and reading a situation quickly. These are the sites to drill against a timer.',
    items: [
      {
        tag: 'free',
        title: 'Matiks',
        desc: 'Mental arithmetic drills for the speed and estimation rounds. The one skill you cannot fake on the day.',
        href: 'https://matiks.app/',
        linkText: 'Practise',
      },
      {
        tag: 'free',
        title: 'QuantGuide',
        desc: 'A large bank of quant interview questions covering probability, brainteasers, and market puzzles.',
        href: 'https://www.quantguide.io/',
        linkText: 'Practise',
      },
      {
        tag: 'free',
        title: 'QuantProf',
        desc: 'Lecture notes and quantitative finance material, useful when a question exposes a gap in the theory.',
        href: 'https://quantprof.org/',
        linkText: 'Visit',
      },
      {
        tag: 'free',
        title: 'Jane Street Puzzles Archive',
        desc: 'Every monthly puzzle the firm has published, with solutions. Work one a week rather than bingeing them.',
        href: 'https://www.janestreet.com/puzzles/archive/',
        linkText: 'Practise',
      },
      {
        tag: 'free',
        title: 'Project Euler Archive',
        desc: 'Several hundred problems sitting exactly where mathematics meets implementation.',
        href: 'https://projecteuler.net/archives',
        linkText: 'Practise',
      },
      {
        tag: 'free',
        title: 'Codeforces',
        desc: 'Competitive programming contests. Essential preparation for the coding rounds most desks now run.',
        href: 'https://codeforces.com/',
        linkText: 'Practise',
      },
      {
        tag: 'free',
        title: 'AtCoder',
        desc: 'High-quality algorithmic contests, generally cleaner and better explained than most alternatives.',
        href: 'https://atcoder.jp/',
        linkText: 'Practise',
      },
      {
        tag: 'free',
        title: 'CSES Problem Set',
        desc: 'A structured run through the fundamental algorithms. Good for filling gaps rather than chasing rating.',
        href: 'https://cses.fi/problemset/',
        linkText: 'Practise',
      },
      {
        tag: 'free',
        title: 'Art of Problem Solving',
        desc: 'Olympiad-level combinatorics, probability, and number theory. Harder than interviews, which is the point.',
        href: 'https://artofproblemsolving.com/',
        linkText: 'Visit',
      },
      {
        tag: 'free',
        title: 'MIT: Mathematics with Applications in Finance',
        desc: 'Open lecture series covering the mathematics the trading floor assumes you already know.',
        href: 'https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/',
        linkText: 'Open course',
      },
    ],
  },
  {
    title: 'Quant Trader: Reading',
    subtitle: 'Probability first, then interview banks.',
    intro:
      "Suggested order: build probability fundamentals with Ross, work Mosteller's problems, then move to the interview collections. Files marked PDF are hosted in the roadmap repository.",
    items: [
      {
        tag: 'pdf',
        title: 'A First Course in Probability',
        desc: 'Sheldon Ross. The foundation text for everything else on this page. Start here and do not skip the exercises.',
        href: `${QT}/a_first_course_in_probability.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Cut the Knot: Probability Riddles',
        desc: 'Alexander Bogomolny. Short riddles that punish sloppy conditioning, which is exactly what interviews test.',
        href: `${QT}/Cut%20the%20Knot%20Probability%20Riddles%20by%20Bogomolny%2C%20Alexander%20%28z-lib.org%29.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Summary of Probability',
        desc: 'A condensed reference for revision the week before an interview, not for first learning.',
        href: `${QT}/summary%20of%20probability.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Statistics',
        desc: 'Statistics notes covering the inference and estimation material that trading interviews draw on.',
        href: `${QT}/statistics.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Quant Job Interview Questions and Answers',
        desc: 'Mark Joshi. Worked solutions across probability, derivatives, and brainteasers. A core text for trading interviews.',
        href: `${QT}/%5BMark%20Joshi%5DQuant%20Job%20Interview%20Questions%20And%20Answers%20%281%29.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Heard on the Street',
        desc: 'Timothy Crack. Real questions from trading floor interviews, still the standard first pass.',
        href: `${QT}/dokumen.pub_heard-on-the-street-quantitative-questions-from-wall-street-job-interviews-revised-22nd-1991155417-9781991155412.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'A Practical Guide to Quantitative Finance Interviews',
        desc: 'Xinfeng Zhou, the "green book". Brainteasers, probability, and stochastic calculus worked to full solutions.',
        href: `${QT}/a-practical-guide-to-quantitative-finance-interviews_compressed.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'Quant Interview Prep',
        desc: 'A short compiled question set, useful as a final check that nothing obvious is missing.',
        href: `${QT}/Quant_Interview_Prep.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'pdf',
        title: 'FAQ in Quantitative Finance',
        desc: 'Paul Wilmott. Reference answers to the questions that come up repeatedly across desks.',
        href: `${QT}/FAQ%20in%20quantitative%20finance.pdf`,
        linkText: 'Open PDF',
      },
      {
        tag: 'book',
        title: 'Fifty Challenging Problems in Probability',
        desc: 'Frederick Mosteller. Fifty problems, each worth an hour. Work these after Ross and before the interview banks.',
        href: 'https://www.goodreads.com/book/show/992058.Fifty_Challenging_Problems_in_Probability_with_Solutions',
        linkText: 'View book',
      },
      {
        tag: 'topic',
        title: 'Interview Topics Checklist',
        desc: 'What trading interviews actually cover. Use it to find your gaps rather than as a reading order.',
        list: [
          'Mental math, estimation, expected value',
          'Probability, conditional probability, Bayes',
          'Combinatorics and counting',
          'Game theory and decision theory',
          'Markov chains and random walks',
          'Market making and options intuition',
          'Coding and algorithms',
        ],
        listLabel: 'Covers',
      },
    ],
  },

  /* ------------------------------------------------------------ Researcher */
  {
    title: 'Quant Researcher',
    subtitle: 'Mathematics, statistics, and scientific method.',
    intro:
      'Researchers design and test the signals that strategies trade on. The work is hypothesis-driven: mine data for edge, backtest honestly, and check the model generalises. Expect far more emphasis on mathematics and machine learning than a trading interview.',
    items: [
      {
        tag: 'topic',
        title: 'Probability and Statistics',
        desc: 'The single most important subject for research interviews.',
        links: [{ label: 'All of Statistics (Wasserman)' }, { label: 'Statistical Inference (Casella & Berger)' }],
        list: [
          'Distributions and conditional probability',
          'Bayesian inference and estimation',
          'Hypothesis testing and regression',
          'Maximum likelihood, bias and variance tradeoff',
        ],
        listLabel: 'Topics',
      },
      {
        tag: 'topic',
        title: 'Linear Algebra and Optimisation',
        desc: 'The machinery underneath every model you will fit.',
        links: [
          { label: 'Linear Algebra Done Right (Axler)' },
          { label: 'Convex Optimization (Boyd)', href: 'https://web.stanford.edu/~boyd/cvxbook/' },
        ],
        list: [
          'Vector spaces and matrix decompositions',
          'Eigenvalues and eigenvectors',
          'Gradient methods and convexity',
          'Lagrange multipliers',
        ],
        listLabel: 'Topics',
      },
      {
        tag: 'topic',
        title: 'Machine Learning',
        desc: 'Both standard texts are published free by their authors.',
        links: [
          { label: 'ISLR', href: 'https://www.statlearning.com/' },
          { label: 'ESL', href: 'https://hastie.su.domains/ElemStatLearn/' },
        ],
        list: [
          'Supervised learning and feature engineering',
          'Regularisation and cross validation',
          'Tree models and ensembles',
          'Model evaluation',
        ],
        listLabel: 'Topics',
      },
      {
        tag: 'topic',
        title: 'Time Series',
        desc: 'Financial data breaks most textbook assumptions, so learn where.',
        links: [
          { label: 'Time Series Analysis (Hamilton)' },
          { label: 'Forecasting: Principles and Practice', href: 'https://otexts.com/fpp3/' },
        ],
        list: [
          'AR, MA and ARIMA models',
          'Stationarity and forecasting',
          'Volatility modelling',
          'Feature construction on financial series',
        ],
        listLabel: 'Topics',
      },
      {
        tag: 'topic',
        title: 'Programming',
        desc: 'Python for research, C++ to interview level, SQL for getting at the data.',
        links: [
          { label: 'NumPy' }, { label: 'pandas' }, { label: 'SciPy' },
          { label: 'statsmodels' }, { label: 'scikit-learn' },
          { label: 'Polars' }, { label: 'Numba' },
        ],
        list: [
          'SQL joins, window functions, aggregations, CTEs',
          'C++ at comfortable interview level',
        ],
        listLabel: 'Also expected',
      },
      {
        tag: 'topic',
        title: 'Market Microstructure',
        desc: 'Why a signal that looks profitable on paper loses money in production.',
        links: [
          { label: 'Trading and Exchanges (Harris)' },
          { label: 'Advances in Financial ML (López de Prado)' },
        ],
        list: [
          'Order books and bid-ask spread',
          'Market impact and slippage',
          'Execution and transaction costs',
          'Signal decay',
        ],
        listLabel: 'Topics',
      },
      {
        tag: 'topic',
        title: 'Research Methodology',
        desc: 'The part that separates a real edge from a fitted one. Interviews probe this hard.',
        list: [
          'Experimental design and walk-forward validation',
          'Look-ahead bias and survivorship bias',
          'Data snooping and multiple hypothesis testing',
          'Overfitting and reproducible research',
        ],
        listLabel: 'Topics',
      },
      {
        tag: 'topic',
        title: 'Projects',
        desc: 'Build three to five you can defend in detail. Depth beats breadth here.',
        list: [
          'Alpha signal research pipeline',
          'Limit order book prediction',
          'Statistical arbitrage strategy',
          'Factor investing engine',
          'Backtesting engine and risk framework',
        ],
        listLabel: 'Ideas',
      },
    ],
  },

  /* ------------------------------------------------------------- Developer */
  {
    title: 'Quant Developer',
    subtitle: 'Systems engineering at microsecond scale.',
    intro:
      'Quant developers build the low-latency infrastructure strategies run on: market data handlers, order gateways, risk systems, and simulators. Strong computer science fundamentals matter more here than financial theory, and correctness under extreme time pressure matters most of all.',
    items: [
      {
        tag: 'topic',
        title: 'C++',
        desc: 'The language nearly every trading system is written in.',
        links: [
          { label: 'cppreference', href: 'https://en.cppreference.com/w/' },
          { label: 'isocpp', href: 'https://isocpp.org/' },
          { label: 'learncpp', href: 'https://www.learncpp.com/' },
        ],
        list: ['Effective Modern C++ by Scott Meyers', 'C++ Concurrency in Action by Anthony Williams'],
      },
      {
        tag: 'topic',
        title: 'Data Structures and Algorithms',
        desc: 'Every interview starts here, whatever the role title says.',
        links: [
          { label: 'LeetCode', href: 'https://leetcode.com/' },
          { label: 'Codeforces', href: 'https://codeforces.com/' },
          { label: 'CSES', href: 'https://cses.fi/problemset/' },
          { label: 'AtCoder DP', href: 'https://atcoder.jp/contests/dp' },
          { label: 'USACO Guide', href: 'https://usaco.guide/' },
          { label: 'CP Algorithms', href: 'https://cp-algorithms.com/' },
        ],
        list: ['Algorithm Design Manual by Steven Skiena', "Competitive Programmer's Handbook by Antti Laaksonen"],
      },
      {
        tag: 'topic',
        title: 'Operating Systems',
        desc: 'You cannot reason about latency without knowing what the kernel is doing.',
        links: [
          { label: 'OSTEP', href: 'https://pages.cs.wisc.edu/~remzi/OSTEP/' },
          { label: 'MIT 6.S081', href: 'https://pdos.csail.mit.edu/6.828/2023/schedule.html' },
          { label: 'man pages', href: 'https://man7.org/linux/man-pages/' },
        ],
        list: ['Operating Systems: Three Easy Pieces', 'Linux Kernel Development'],
      },
      {
        tag: 'topic',
        title: 'Computer Architecture',
        desc: 'Cache behaviour is usually the difference between fast and slow code.',
        links: [{ label: 'CMU 15-213', href: 'https://www.cs.cmu.edu/~213/' }],
        list: ["Computer Systems: A Programmer's Perspective", 'Computer Architecture: A Quantitative Approach'],
      },
      {
        tag: 'topic',
        title: 'Networking',
        desc: 'Market data arrives over the wire, so the wire is part of your latency budget.',
        links: [
          { label: "Beej's Guide", href: 'https://beej.us/guide/bgnet/' },
          { label: 'Stanford CS144', href: 'https://cs144.github.io/' },
          { label: 'Cloudflare Blog', href: 'https://blog.cloudflare.com/' },
        ],
        list: ['TCP/IP Illustrated Volume 1', 'High Performance Browser Networking'],
      },
      {
        tag: 'topic',
        title: 'Linux',
        desc: 'Every trading system you will touch runs on it.',
        links: [
          { label: 'Linux Journey', href: 'https://linuxjourney.com/' },
          { label: 'Brendan Gregg', href: 'https://www.brendangregg.com/' },
          { label: 'man7', href: 'https://man7.org/linux/man-pages/' },
        ],
        list: ['The Linux Programming Interface', 'UNIX Network Programming'],
      },
      {
        tag: 'topic',
        title: 'Concurrency',
        desc: 'Lock-free structures and memory ordering come up constantly.',
        links: [
          { label: 'cppreference atomics', href: 'https://en.cppreference.com/w/cpp/atomic' },
          { label: 'Herb Sutter', href: 'https://herbsutter.com/' },
        ],
        list: ['C++ Concurrency in Action', 'The Art of Multiprocessor Programming'],
      },
      {
        tag: 'topic',
        title: 'Low-Latency Programming',
        desc: 'The specialism that separates this track from ordinary backend work.',
        links: [
          { label: 'Mechanical Sympathy', href: 'https://mechanical-sympathy.blogspot.com/' },
          { label: 'LMAX Disruptor', href: 'https://lmax-exchange.github.io/disruptor/' },
        ],
        list: ['Systems Performance by Brendan Gregg', 'Optimized C++'],
      },
      {
        tag: 'topic',
        title: 'Performance Engineering',
        desc: 'Measure before optimising. Interviewers will ask how you found the bottleneck.',
        links: [
          { label: 'Compiler Explorer', href: 'https://godbolt.org/' },
          { label: 'Agner Fog', href: 'https://www.agner.org/optimize/' },
          { label: 'Brendan Gregg', href: 'https://www.brendangregg.com/' },
        ],
        list: ['Systems Performance', 'Optimizing Software in C++'],
      },
      {
        tag: 'topic',
        title: 'Design Patterns and Clean Code',
        desc: 'Production trading code is read far more often than it is written.',
        list: ['Effective C++ by Scott Meyers', 'Design Patterns by the Gang of Four'],
      },
      {
        tag: 'topic',
        title: 'Databases',
        desc: 'Tick storage and research data pipelines both live here.',
        links: [
          { label: 'CMU 15-445', href: 'https://15445.courses.cs.cmu.edu/' },
          { label: 'PostgreSQL docs', href: 'https://www.postgresql.org/docs/' },
        ],
        list: ['Database Internals', 'Designing Data-Intensive Applications'],
      },
      {
        tag: 'topic',
        title: 'Market Microstructure',
        desc: 'The domain knowledge that makes a developer useful rather than merely fast.',
        links: [
          { label: 'QuantStart', href: 'https://www.quantstart.com/' },
          { label: 'FIX Trading', href: 'https://www.fixtrading.org/' },
        ],
        list: ['Algorithmic Trading and DMA by Barry Johnson', 'Trading and Exchanges by Larry Harris'],
      },
      {
        tag: 'topic',
        title: 'System Design',
        desc: 'Expect to design a market data pipeline or an order gateway on a whiteboard.',
        links: [
          { label: 'ByteByteGo', href: 'https://bytebytego.com/' },
          { label: 'High Scalability', href: 'https://highscalability.com/' },
          { label: 'Martin Kleppmann', href: 'https://martin.kleppmann.com/' },
        ],
        list: ['Designing Data-Intensive Applications', 'System Design Interview by Alex Xu'],
      },
      {
        tag: 'topic',
        title: 'Open Source to Read',
        desc: 'Reading production low-latency code teaches more than any tutorial.',
        links: [
          { label: 'LMAX Disruptor', href: 'https://lmax-exchange.github.io/disruptor/' },
          { label: 'QuickFIX', href: 'https://quickfixengine.org/' },
          { label: 'Aeron', href: 'https://github.com/real-logic/aeron' },
          { label: 'Chronicle Queue', href: 'https://github.com/OpenHFT/Chronicle-Queue' },
          { label: 'Folly', href: 'https://github.com/facebook/folly' },
          { label: 'Abseil', href: 'https://abseil.io/' },
          { label: 'fmt', href: 'https://fmt.dev/' },
        ],
      },
      {
        tag: 'topic',
        title: 'Profiling and Debugging',
        desc: 'Know these before an interview, not during one.',
        list: [
          'perf, gprof, flamegraphs',
          'valgrind and cachegrind',
          'gdb and lldb',
          'AddressSanitizer, ThreadSanitizer, UBSan',
        ],
        listLabel: 'Tools',
      },
      {
        tag: 'video',
        title: 'YouTube Channels',
        desc: 'Conference talks and systems explainers worth following.',
        links: [
          { label: 'CppCon', href: 'https://www.youtube.com/@CppCon' },
          { label: 'Low Level', href: 'https://www.youtube.com/@LowLevelTV' },
          { label: 'Computerphile', href: 'https://www.youtube.com/@Computerphile' },
        ],
        list: ['Chandler Carruth, Herb Sutter, Timur Doumler and Andreas Fertig on CppCon'],
        listLabel: 'Speakers',
      },
      {
        tag: 'topic',
        title: 'Engineering Blogs',
        desc: 'How the firms themselves describe the problems they are solving.',
        links: [
          { label: 'Jane Street Tech', href: 'https://blog.janestreet.com/' },
          { label: 'HRT', href: 'https://www.hudsonrivertrading.com/hrtbeat/' },
          { label: 'Mechanical Sympathy', href: 'https://mechanical-sympathy.blogspot.com/' },
          { label: 'Brendan Gregg', href: 'https://www.brendangregg.com/' },
          { label: 'Cloudflare', href: 'https://blog.cloudflare.com/' },
        ],
      },
    ],
  },
];

export default sections;
