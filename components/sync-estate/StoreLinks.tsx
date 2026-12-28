import React from 'react';
import { Apple, Play } from 'lucide-react';
import { APP_STORE_URL, GOOGLE_PLAY_URL } from '../../lib/contact';

const STORES = [
  { icon: Apple, lead: 'Download on the', store: 'App Store', href: APP_STORE_URL },
  { icon: Play, lead: 'Get it on', store: 'Google Play', href: GOOGLE_PLAY_URL },
] as const;

/** Links to the SyncEstate app's two store listings, always side by side. */
export const StoreLinks: React.FC<{ className?: string }> = ({ className = '' }) => (
  <ul className={`grid w-full max-w-[380px] grid-cols-2 gap-3 ${className}`} aria-label="Get the SyncEstate app">
    {STORES.map((s) => (
      <li key={s.store} className="min-w-0">
        <a
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 rounded-2xl bg-black px-3.5 py-2 max-[359px]:gap-2 max-[359px]:px-2.5 text-left text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-black sm:px-4"
        >
          <s.icon aria-hidden className="h-[22px] w-[22px] flex-none" strokeWidth={2} />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="whitespace-nowrap text-[11px] opacity-75">{s.lead}</span>{' '}
            <span className="truncate text-[15px] font-medium">{s.store}</span>
          </span>
        </a>
      </li>
    ))}
  </ul>
);
