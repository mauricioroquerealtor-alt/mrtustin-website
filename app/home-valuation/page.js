
"use client";

import { useState } from "react";

export default function HomeValuation() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "loading") return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus("loading");
    setError("");

    try {
      const response = await fetch("/api/valuation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Please try again.");
      }

      form.reset();
      setStatus("success");
    } catch (err) {
      setError(err.message || "Unable to submit your request.");
      setStatus("error");
    }
  }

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
        {status === "success" ? (
          <div role="status" style={{
            textAlign: "center",
            padding: "30px 0"
          }}>
            <h2>Thank You!</h2>
            <p style={{ lineHeight: "1.7" }}>
              Your home valuation request has been received.
              I look forward to connecting with you and helping
              you understand what your home is worth.
            </p>
            <p>— Mauricio Roque</p>
            <a href="/" style={{
              display: "inline-block",
              background: "#142c49",
              color: "white",
              padding: "15px 25px",
              borderRadius: "6px",
              textDecoration: "none"
            }}>
              Return to Homepage
            </a>
          </div>
        ) : (
          <>
            <h2>Get Your Free Home Valuation</h2>
            <p style={{ lineHeight: "1.7" }}>
              Receive a personalized home valuation based
              on your property's features, recent sales,
              and current market conditions.
              No cost. No obligation.
            </p>

            <form onSubmit={handleSubmit}>
              <label htmlFor="address">Property Address</label>
              <input
                id="address"
                name="address"
                placeholder="Enter your property address"
                style={inputStyle}
                maxLength={300}
                required
              />

              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                placeholder="Your full name"
                style={inputStyle}
                maxLength={150}
                required
              />

              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Your email address"
                style={inputStyle}
                maxLength={254}
                required
              />

              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Your phone number"
                style={inputStyle}
                maxLength={40}
              />

              <label htmlFor="timeline">
                When are you thinking about selling?
              </label>
              <select
                id="timeline"
                name="timeline"
                style={inputStyle}
              >
                <option>Just curious</option>
                <option>Within 30 days</option>
                <option>1–3 months</option>
                <option>3–6 months</option>
                <option>6 months or longer</option>
              </select>

              {error && (
                <p role="alert" style={{ color: "#b42318" }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                style={{
                  width: "100%",
                  padding: "18px",
                  background: "#142c49",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "18px",
                  fontWeight: "bold",
                  cursor: status === "loading" ? "wait" : "pointer",
                  opacity: status === "loading" ? 0.7 : 1
                }}
              >
                {status === "loading"
                  ? "Submitting..."
                  : "Get My Home Valuation"}
              </button>
            </form>

            <p style={{
              textAlign: "center",
              fontSize: "13px",
              color: "#667085"
            }}>
              By submitting this form, you agree to be
              contacted regarding your home valuation request.
              No cost. No obligation.
            </p>
          </>
        )}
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
