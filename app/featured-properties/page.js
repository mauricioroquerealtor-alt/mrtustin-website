export default function FeaturedProperties() {
  return (
    <main style={{ background: "#f5f1e9", minHeight: "100vh" }}>
      <header style={{ background: "#171717", padding: "24px 5%" }}>
        <a href="/" style={{ color: "white", textDecoration: "none", fontSize: "18px" }}>
          ← Return to Homepage
        </a>
      </header>

      <section style={{ textAlign: "center", padding: "50px 20px", color: "#142c49" }}>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "48px" }}>
          Featured Properties
        </h1>
        <p style={{ fontSize: "20px" }}>
          Explore my current listings.
        </p>
      </section>

      <iframe
        src="https://apexidx.com/idx_lite/featured-homes/PWROQMAU_AGENT/EN_LA"
        title="Featured Properties"
        style={{ width: "100%", height: "1100px", border: "none" }}
      />

      <footer style={{ background: "#142c49", color: "white", textAlign: "center", padding: "25px" }}>
        Mr. Tustin Real Estate | Real Brokerage
      </footer>
    </main>
  );
}
