export default function HomeValuation() {
  return (
    <main style={{
      maxWidth: "800px",
      margin: "60px auto",
      padding: "30px",
      textAlign: "center",
      color: "#14243b"
    }}>
      <h1 style={{ fontSize: "42px" }}>
        What's My Home Worth?
      </h1>

      <p style={{ fontSize: "20px" }}>
        Find out what your home could sell for
        in today's real estate market.
      </p>

      <p>
        Get a personalized home valuation from
        Mr. Tustin Real Estate.
        No cost. No obligation.
      </p>

      <input
        type="text"
        placeholder="Enter your property address"
        style={{
          width: "100%",
          padding: "16px",
          marginTop: "25px",
          border: "1px solid #ccc",
          borderRadius: "8px"
        }}
      />
    </main>
  );
}
