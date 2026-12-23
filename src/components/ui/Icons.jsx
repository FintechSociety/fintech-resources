/* Thin-stroke icon set. Every icon inherits currentColor and sits on a
   16px grid so it lines up with 14-15px text. */

const Svg = ({ children, size = 16, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...rest}
  >
    {children}
  </svg>
);

export const ArrowRight = (p) => (
  <Svg className="arw" {...p}><path d="M3 8h10M9 4l4 4-4 4" /></Svg>
);
export const ArrowLeft = (p) => (
  <Svg {...p}><path d="M13 8H3M7 4 3 8l4 4" /></Svg>
);
export const ArrowUpRight = (p) => (
  <Svg className="arw-ur" {...p}><path d="M5 11 11 5M6 5h5v5" /></Svg>
);
export const ArrowDown = (p) => (
  <Svg {...p}><path d="M8 3v10M4 9l4 4 4-4" /></Svg>
);
export const Close = (p) => (
  <Svg {...p}><path d="m4 4 8 8M12 4l-8 8" /></Svg>
);
export const Search = (p) => (
  <Svg {...p}><circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 3 3" /></Svg>
);
export const Menu = (p) => (
  <Svg {...p}><path d="M2.5 5.5h11M2.5 10.5h11" /></Svg>
);
export const Book = (p) => (
  <Svg {...p}><path d="M3 2.5h7.5a2 2 0 0 1 2 2v9H5a2 2 0 0 1-2-2zM3 11.5a2 2 0 0 1 2-2h7.5" /></Svg>
);
export const FileText = (p) => (
  <Svg {...p}><path d="M9.5 1.5H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V5zM9.5 1.5V5H13M5.5 8.5h5M5.5 11h3.5" /></Svg>
);
export const Check = (p) => (
  <Svg {...p}><path d="m3.5 8.5 3 3 6-7" /></Svg>
);
export const External = (p) => (
  <Svg {...p}><path d="M9 2.5h4.5V7M13.5 2.5 7.5 8.5M12 9.5v3a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3" /></Svg>
);
