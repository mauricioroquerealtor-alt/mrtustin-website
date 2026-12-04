
export default function HomeValuation() {
  const inputStyle = {
    width: "100%",
    padding: "15px",
    border: "1px solid #ccd3dc",
    borderRadius: "6px",
    fontSize: "16px",
    boxSizing: "border-box",
    marginBottom: "18px"
  };

  return (
    <main style={{
      fontFamily: "Arial, sans-serif",
      background: "#f4f6f9",
      minHeight: "100vh",
      color: "#142c49"
    }}>
      <header style={{
        background: "white",
        padding: "22px 6%"
      }}>
        <a href="/" style={{
          color: "#142c49",
          textDecoration: "none",
          fontWeight: "bold",
          fontSize: "24px"
        }}>
          Mr. Tustin Real Estate
        </a>
      </header>

      <section style={{
        backgroundImage:
          'linear-gradient(rgba(20,44,73,0.65), rgba(20,44,73,0.65)), url("/ChatGPT%20Image%20Nov%2015%2C%202026%2C%2012_21_04%20AM.png")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        padding: "85px 6%",
        textAlign: "center"
      }}>
        <h1 style={{
          fontSize: "clamp(32px, 5vw, 48px)",
          margin: "0 0 20px"
        }}>
          What's My Home Worth?
        </h1>
        <p style={{ fontSize: "20px" }}>
          Your home is one of your biggest investments.
          Let's find out what it's worth.
        </p>
      </section>

      <section style={{
        maxWidth: "580px",
        margin: "40px auto",
        padding: "30px",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
      }}>
        <h2>Get Your Free Home Valuation</h2>
        <p style={{ lineHeight: "1.7" }}>
          Receive a personalized home valuation based
          on your property's features, recent sales,
          and current market conditions.
          No cost. No obligation.
        </p>

        <form>
          <label>Property Address</label>
          <input
            name="address"
            placeholder="Enter your property address"
            style={inputStyle}
            required
          />

          <label>Full Name</label>
          <input
            name="name"
            placeholder="Your full name"
            style={inputStyle}
            required
          />

          <label>Email Address</label>
          <input
            name="email"
            type="email"
            placeholder="Your email address"
            style={inputStyle}
            required
          />

          <label>Phone Number</label>
          <input
            name="phone"
            type="tel"
            placeholder="Your phone number"
            style={inputStyle}
          />

          <label>When are you thinking about selling?</label>
          <select name="timeline" style={inputStyle}>
            <option>Just curious</option>
            <option>Within 30 days</option>
            <option>1–3 months</option>
            <option>3–6 months</option>
            <option>6 months or longer</option>
          </select>

          <button type="button" disabled style={{
            width: "100%",
            padding: "18px",
            background: "#142c49",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontSize: "18px",
            fontWeight: "bold"
          }}>
            Get My Home Valuation
          </button>
        </form>

        <p style={{
          textAlign: "center",
          fontSize: "13px",
          color: "#667085"
        }}>
          Online requests coming soon.
        </p>
      </section>

      <footer style={{
        background: "#142c49",
        color: "white",
        padding: "25px",
        textAlign: "center"
      }}>
        Mr. Tustin Real Estate | Real Brokerage
      </footer>
    </main>
  );
}
