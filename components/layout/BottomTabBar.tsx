'use client';

import { NAV_ITEMS } from '@/lib/constants';

export const BottomTabBar = ({
  currentPage, navigateTo
}: {
  currentPage: string;
  navigateTo: (p: string) => void;
}) => (
  <nav
    className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex"
    style={{
      background: 'var(--card)',
      borderTop: '1px solid var(--border)',
      paddingBottom: 'env(safe-area-inset-bottom)',
    }}
  >
    {NAV_ITEMS.map(item => {
      const Icon = item.icon;
      const active = currentPage === item.id;
      return (
        <button
          key={item.id}
          onClick={() => navigateTo(item.id)}
          className="flex-1 flex flex-col items-center justify-center transition-colors"
          style={{
            color: active ? 'var(--primary)' : 'var(--text-secondary)',
            background: 'none',
            border: 'none',
            borderTop: active ? '2px solid var(--primary)' : '2px solid transparent',
            cursor: 'pointer',
            fontFamily: 'var(--font-body)',
            paddingTop: 10,
            paddingBottom: 8,
            minHeight: 56,
          }}
        >
          <Icon size={22} style={{ marginBottom: 3 }} />
          <span style={{ fontSize: 9, fontWeight: active ? 600 : 400, letterSpacing: '0.02em' }}>
            {item.shortLabel}
          </span>
        </button>
      );
    })}
  </nav>
);
