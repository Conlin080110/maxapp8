export default function CardButton({ icon, title, desc, onClick }) {
  return (
    <button className="cardBtn" onClick={onClick} type="button">
      <div className="cardIcon" aria-hidden>{icon}</div>
      <div className="cardText">
        <div className="cardTitle">{title}</div>
        <div className="cardDesc">{desc}</div>
      </div>
    </button>
  );
}
