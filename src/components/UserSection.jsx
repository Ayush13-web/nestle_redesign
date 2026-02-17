import Card from "./Card";

function UserSection() {
  return (
    <section className="user-section">
      <h2>Choose Your Journey</h2>
      <p className="section-subtitle">
        Personalized experiences tailored to your needs.
      </p>

      <div className="card-container">
        <Card
          icon="👨‍👩‍👧"
          title="Parents"
          description="Expert child nutrition advice & meal planning."
        />
        <Card
          icon="📊"
          title="Investors"
          description="Annual reports, financial data & insights."
        />
        <Card
          icon="🚀"
          title="Careers"
          description="Build your future with a global brand."
        />
      </div>
    </section>
  );
}

export default UserSection;

