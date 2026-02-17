function Card({ icon, title, description }) {
  return (
    <div className="card">
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <button className="card-btn">Learn More →</button>
    </div>
  );
}

export default Card;
