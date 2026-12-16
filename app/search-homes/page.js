export default function SearchHomes() {
  return (
    <main style={{ background: "#f5f1e9", minHeight: "100vh" }}>
      <header style={{
        background: "#171717",
        padding: "24px 5%",
        color: "#ffffff"
      }}>
        <a href="/" style={{
          color: "#ffffff",
          textDecoration: "none",
          fontSize: "18px"
        }}>
          ← Return to Homepage
        </a>
      </header>

      <section style={{
        textAlign: "center",
        padding: "45px 20px",
        color: "#142c49"
      }}>
        <h1 style={{
          fontFamily: "Georgia, serif",
          fontSize: "clamp(36px, 5vw, 56px)",
          margin: "0 0 16px"
        }}>
          Find Your Next Home
        </h1>
        <p style={{ fontSize: "20px" }}>
          Explore available homes directly from the MLS.
        </p>
      </section>

      <iframe
        src="https://apexidx.com/idx_lite/advancedsearch/EN_LA"
        title="CRMLS Property Search"
        style={{
          width: "100%",
          height: "1100px",
          border: "none",
          background: "#ffffff"
        }}
      />

      <footer style={{
        background: "#142c49",
        color: "#ffffff",
        textAlign: "center",
        padding: "25px"
      }}>
        Mr. Tustin Real Estate | Real Brokerage
      </footer>
    </main>
  );
}
