import { useEffect, useId, useState } from 'react';

export function Navbar({ brand, brandHref, items, activeHref, label = 'Main navigation' }) {
  const [open, setOpen] = useState(false);
  const linksId = useId();

  return (
    <nav className="sample-nav" aria-label={label}>
      <a className="sample-brand" href={brandHref}>{brand}</a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls={linksId}
        onClick={() => setOpen(current => !current)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <ul id={linksId} className={open ? 'sample-links is-open' : 'sample-links'}>
        {items.map(({ href, text }) => (
          <li key={href}>
            <a href={href} aria-current={href === activeHref ? 'location' : undefined} onClick={() => setOpen(false)}>
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const sites = [
  {
    brand: 'Fieldnotes',
    description: 'Practical observations from the trail.',
    items: [
      { href: '#field-journal', text: 'Journal', description: 'Recent notes on day hikes and overnight routes.' },
      { href: '#field-routes', text: 'Routes', description: 'Browse loop trails, ridge walks, and river paths.' },
      { href: '#field-gear', text: 'Gear', description: 'A short packing list for a weekend out.' },
    ],
  },
  {
    brand: 'Atlas Studio',
    description: 'Independent design and research.',
    items: [
      { href: '#atlas-work', text: 'Work', description: 'Selected projects in print and on the web.' },
      { href: '#atlas-team', text: 'Team', description: 'Meet the designers and researchers behind the studio.' },
      { href: '#atlas-contact', text: 'Contact', description: 'Tell us a little about the project you have in mind.' },
    ],
  },
];

export default function NavbarDemo() {
  const [siteIndex, setSiteIndex] = useState(() => Number(window.location.hash.startsWith('#atlas-')));
  const site = sites[siteIndex];
  const [section, setSection] = useState(window.location.hash);
  const currentItem = site.items.find(item => item.href === section);

  useEffect(() => {
    function syncSection() {
      const hash = window.location.hash;
      setSection(hash);
      const selectedSite = sites.findIndex(entry => entry.items.some(item => item.href === hash));
      if (selectedSite !== -1) setSiteIndex(selectedSite);
    }

    window.addEventListener('hashchange', syncSection);
    return () => window.removeEventListener('hashchange', syncSection);
  }, []);

  return (
    <>
      <div className="controls" aria-label="Choose a navbar configuration">
        {sites.map((entry, index) => (
          <button className="choice" key={entry.brand} type="button" aria-pressed={index === siteIndex} onClick={() => setSiteIndex(index)}>
            {entry.brand}
          </button>
        ))}
      </div>
      <div className="frame">
        <Navbar key={site.brand} brand={site.brand} brandHref={site.items[0].href} items={site.items} activeHref={currentItem?.href} label={site.brand} />
        <div className="sample-page" id={currentItem?.href.slice(1) || site.items[0].href.slice(1)}>
          <h2>{currentItem?.text || site.brand}</h2>
          <p>{currentItem?.description || site.description}</p>
        </div>
      </div>
    </>
  );
}
