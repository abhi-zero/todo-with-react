import FooterItemCount from "./FooterItemCount/FooterItemCount";
import FooterClearCompleted from "./FooterClearCompleted/FooterClearCompleted";
import FooterNavi from "./FooterNavi/FooterNavi";
import "./Footer.css";

export default function Footer({
  value,
  onClick,
  onClickAll,
  onClickActive,
  onClickComplete,
  filter
}) {
  return (
    <div className="footer">
      <FooterItemCount value={value} />
      <FooterClearCompleted onClick={onClick} children={"Clear Completed"} />
      <FooterNavi
        filter={filter}
        onClickAll={onClickAll}
        onClickComplete={onClickComplete}
        onClickActive={onClickActive}
      />
    </div>
  );
}
