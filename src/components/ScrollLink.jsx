import { useNavigate, useLocation } from 'react-router-dom';

/* In-page jump link.
   A plain <a href="#divisions"> cannot be used here: HashRouter treats the URL
   hash as its route, so an anchor href overwrites the current route and the
   app renders a blank page. This scrolls directly instead, and hops back to
   the home page first when the target section lives there. */
export default function ScrollLink({ id, className, children }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const go = (e) => {
    e.preventDefault();
    const scroll = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (pathname !== '/') {
      navigate('/');
      requestAnimationFrame(() => requestAnimationFrame(scroll));
    } else {
      scroll();
    }
  };

  return (
    <button type="button" className={className} onClick={go}>
      {children}
    </button>
  );
}
