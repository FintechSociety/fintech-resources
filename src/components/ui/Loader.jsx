/* The society mark with a gold ring sweeping round it. Everything moves by
   transform/opacity only, so it keeps spinning even while the main thread is
   busy (the bookshelf builds its covers synchronously). */
export default function Loader({ label = 'Loading', tone = 'dark', className = '' }) {
  return (
    <div className={`loader loader-${tone} ${className}`} role="status" aria-live="polite">
      <div className="loader-mark">
        <svg className="loader-ring" viewBox="0 0 120 120" aria-hidden="true">
          <circle className="loader-track" cx="60" cy="60" r="56" />
          <circle className="loader-arc" cx="60" cy="60" r="56" />
        </svg>
        <img src="images/logo-256.png" alt="" width="88" height="88" />
      </div>
      <p className="loader-label">{label}</p>
    </div>
  );
}
