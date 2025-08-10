export default function FooterNavi({
  onClickAll,
  onClickActive,
  onClickComplete,
  filter
}) {
  return (
    <div className="footer-nav">
      <button id="all" className={filter === 'all' ? 'cta active' : 'cta'} onClick={onClickAll}>
        All
      </button>
      <button id="active" className={filter === 'active' ? 'cta active' : 'cta'} onClick={onClickActive}>
        Active
      </button>
      <button id="complete" className={filter === 'complete' ? 'cta active' : 'cta'} onClick={onClickComplete}>
        Completed
      </button>
    </div>
  );
}
