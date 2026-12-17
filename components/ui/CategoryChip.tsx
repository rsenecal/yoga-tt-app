'use client';

export const CategoryChip = ({
  label, active, onClick
}: { label: string; active: boolean; onClick: () => void }) => (
  <button
    onClick={onClick}
    className="px-4 py-1.5 rounded-full text-sm transition-all"
    style={{
      background:   active ? 'var(--primary)' : 'transparent',
      color:        active ? '#fff' : 'var(--text-secondary)',
      border:       `1px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
      fontFamily:   'var(--font-body)',
    }}
  >
    {label}
  </button>
);
