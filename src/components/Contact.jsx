import { Fragment } from 'react';
import IsoArt from './IsoArt.jsx';
import { CONTACT } from '../data/contact.js';

/* Contact, drawn like a blueprint: a blue ground, rows of star marks, the
   isometric illustration, and the society's three channels set as large
   ruled rows. No form: email, Instagram and LinkedIn are the whole ask. */

const ICONS = {
  email: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="M3 6.5 12 13l9-6.5" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="0.9" className="dot" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V17M8 7.2v.1M11.5 17v-6.5M11.5 13.2c0-1.6 1-2.7 2.5-2.7s2.5 1 2.5 2.7V17" />
    </svg>
  ),
};

export default function Contact({ id = 'contact' }) {
  return (
    <section className="contact" id={id} aria-labelledby={`${id}-title`}>
      <div className="contact-stars top" aria-hidden="true" />
      <div className="contact-stars bottom" aria-hidden="true" />

      <div className="wrap contact-inner">
        <div className="contact-copy">
          <h2 id={`${id}-title`} className="contact-title" data-text="Contact">Contact</h2>
          <p className="contact-lede">
            Suggest a resource, report a broken link, or ask how to join the society.
          </p>

          <ul className="contact-list">
            {CONTACT.map((c) => (
              <li key={c.key}>
                <a
                  href={c.href}
                  {...(c.key === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  <span className="contact-icon">{ICONS[c.key]}</span>
                  <span className="contact-label">{c.label}</span>
                  {/* A long address may wrap, but only before its @. */}
                  <span className="contact-value">
                    {c.value.split(/(?=@)/).map((part, i) => (
                      <Fragment key={part}>{i > 0 && <wbr />}{part}</Fragment>
                    ))}
                  </span>
                  <span className="contact-go" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="contact-art">
          <IsoArt />
        </div>
      </div>
    </section>
  );
}
