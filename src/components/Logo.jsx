import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <Link className="logo" to="/">
      {/* alt is empty on purpose: the wordmark beside it already names the society */}
      <img className="logo-mark" src="images/logo.png" alt="" width="34" height="34" />
      <span className="logo-word">FinTech Society</span>
    </Link>
  );
}
