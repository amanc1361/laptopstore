export default function Loading() {
  return <div className="wrap loading-page" role="status" aria-label="در حال بارگذاری"><div className="skeleton skeleton-title"/><div className="skeleton skeleton-hero"/><div className="grid">{Array.from({ length: 4 }, (_, index) => <div className="skeleton skeleton-card" key={index}/>)}</div></div>;
}
