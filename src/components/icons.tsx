type IconName = 'orbit' | 'search' | 'bag' | 'heart' | 'user' | 'plus' | 'minus' | 'compare' | 'arrow' | 'phone' | 'lock' | 'menu' | 'close' | 'filter';

const paths: Record<IconName, React.ReactNode> = {
  orbit: <><ellipse cx="12" cy="12" rx="10" ry="5" transform="rotate(-35 12 12)"/><circle cx="12" cy="12" r="2"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></>,
  bag: <><path d="M5 8h14l2 13H3L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></>,
  heart: <path d="M20.8 9c0 4.5-8.8 9.5-8.8 9.5S3.2 13.5 3.2 9a4.4 4.4 0 0 1 8.8 0 4.4 4.4 0 0 1 8.8 0Z"/>,
  user: <><circle cx="12" cy="7" r="3.5"/><path d="M4 21v-2a8 7 0 0 1 16 0v2"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  minus: <path d="M5 12h14"/>,
  compare: <path d="M6 5v14m6-10v10m6-14v14"/>,
  arrow: <path d="m9 18 6-6-6-6"/>,
  phone: <path d="M6.3 2.8h3l1.2 4.7-2 1.3a15 15 0 0 0 6.7 6.7l1.3-2 4.7 1.2v3c0 1.3-1 2.3-2.3 2.3A16.9 16.9 0 0 1 4 5.1c0-1.3 1-2.3 2.3-2.3Z"/>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
  close: <path d="M5 5l14 14M19 5 5 19"/>,
  filter: <path d="M4 6h16M7 12h10M10 18h4"/>,
};

export function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
