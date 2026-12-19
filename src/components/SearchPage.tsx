import { useEffect, useMemo, useState } from 'react';
import '../store.css';
import SiteHeader from './SiteHeader';
import { searchCatalog, CatalogItem } from '../lib/catalog';
import SiteFooter from './SiteFooter';
import WhatsAppFab from './WhatsAppFab';
import AddToCartButton from './AddToCartButton';
import { useAppLocation } from '../lib/location';

const Arrow = ({ size = 14 }: { size?: number }) => (
  <svg className="arrow" width={size} height={size} viewBox="0 0 14 14" fill="none">
    <path d="M2 7h10m0 0L8 3m4 4L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CATEGORY_COLORS: Record<string, { bg: string; color: string }> = {
  'Solar Panels': { bg: 'rgba(224,106,44,0.10)', color: '#c85a20' },
  'Batteries':    { bg: 'rgba(18,18,18,0.06)', color: '#3f3f46' },
  'Inverters':    { bg: 'rgba(18,18,18,0.06)', color: '#3f3f46' },
  'Off-Grid':     { bg: 'rgba(224,106,44,0.10)', color: '#c85a20' },
  'DIY Kits':     { bg: 'rgba(18,18,18,0.06)', color: '#3f3f46' },
  'Racking':      { bg: 'rgba(18,18,18,0.06)', color: '#3f3f46' },
};

function ResultCard({ item }: { item: CatalogItem }) {
  const cat = CATEGORY_COLORS[item.category] ?? { bg: 'rgba(18,18,18,0.06)', color: '#3f3f46' };
  return (
    <article className="search-card">
      <a href={item.productUrl} className="sc-link">
        <div className="sc-img">
          <img src={item.image} alt={item.name} loading="lazy" />
        </div>
        <div className="sc-body">
          <span className="sc-cat" style={{ background: cat.bg, color: cat.color }}>{item.category}</span>
          <div className="sc-brand">{item.brand}</div>
          <div className="sc-name">{item.name}</div>
          {item.price != null
            ? <div className="sc-price">${item.price.toLocaleString(undefined, { minimumFractionDigits: Number.isInteger(item.price) ? 0 : 2, maximumFractionDigits: 2 })}</div>
            : <div className="sc-price sc-price--quote">Get a quote</div>}
        </div>
        <div className="sc-go"><Arrow /></div>
      </a>
      <AddToCartButton productId={item.id} />
    </article>
  );
}

export default function SearchPage() {
  const { search } = useAppLocation();
  // Keep the first client render identical to the prerendered /search HTML.
  const [query, setQuery] = useState('');

  useEffect(() => {
    setQuery(new URLSearchParams(search).get('q') ?? '');
  }, [search]);

  const results = useMemo(() => searchCatalog(query), [query]);

  const grouped = useMemo(() => {
    const map: Record<string, CatalogItem[]> = {};
    for (const item of results) {
      (map[item.category] ??= []).push(item);
    }
    return map;
  }, [results]);

  const handleSearch = (q: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set('q', q);
    window.history.replaceState(null, '', url.toString());
    window.location.replace(url.toString());
  };

  return (
    <div>
      <SiteHeader
        search={query}
        onSearchSubmit={() => {/* handled inline */}}
        onSearchChange={() => {}}
      />
      <main className="search-page">
        <div className="wrap">
          <p className="info-kicker">Search</p>
          <h1>Search solar products</h1>
          <form
            className="search-form"
            onSubmit={(e) => {
              e.preventDefault();
              const input = (e.currentTarget.querySelector('input[name=q]') as HTMLInputElement).value;
              handleSearch(input);
            }}
          >
            <input
              name="q"
              defaultValue={query}
              placeholder="Search products, brands, categories…"
              autoFocus
            />
            <button type="submit">Search</button>
          </form>

          {query === '' ? (
            <p className="search-hint">Enter a search term above to find products.</p>
          ) : results.length === 0 ? (
            <div className="search-empty" style={{ textAlign: 'center', padding: '60px 0' }}>
              <p style={{ fontSize: 18, fontWeight: 600, color: 'var(--ink)', marginBottom: 8 }}>No results for "{query}"</p>
              <p>Try searching for a brand (EcoFlow, EG4, Trina…) or product type (battery, inverter, panel…)</p>
            </div>
          ) : (
            <>
              <p className="search-count">
                {results.length} result{results.length !== 1 ? 's' : ''} for <strong>"{query}"</strong>
              </p>
              {Object.entries(grouped).map(([cat, items]) => (
                <section className="search-group" key={cat}>
                  <h2>
                    {cat} <span>({items.length})</span>
                  </h2>
                  <div className="search-grid">
                    {items.map((item) => <ResultCard key={item.id} item={item} />)}
                  </div>
                </section>
              ))}
            </>
          )}
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
