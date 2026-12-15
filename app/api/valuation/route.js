
export async function POST(request) {
  try {
    const url = process.env.SUPABASE_URL?.trim();
    const key = process.env.SUPABASE_SECRET_KEY?.trim();

    if (!url || !key) {
      console.error("Missing Supabase environment variables");
      throw new Error("Configuration error");
    }

    const data = await request.json();

    const address = String(data.address || "").trim();
    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim();
    const phone = String(data.phone || "").trim();
    const timeline = String(data.timeline || "").trim();

    if (
      !address || !name ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      address.length > 300 ||
      name.length > 150 ||
      email.length > 254 ||
      phone.length > 40 ||
      timeline.length > 100
    ) {
      return Response.json(
        { error: "Please check all required fields." },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${url.replace(/\/+$/, "")}/rest/v1/seller_leads`,
      {
        method: "POST",
        headers: {
          apikey: key,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify({
          property_address: address,
          full_name: name,
          email,
          phone,
          selling_timeline: timeline
        })
      }
    );

    if (!response.ok) {
      const details = await response.json().catch(() => ({}));
      const code = String(details.code || "");

      console.error("Supabase request failed", {
        status: response.status,
        code: /^[A-Z0-9]{5,10}$/.test(code) ? code : "unknown"
      });

      throw new Error("Database request failed");
    }

    return Response.json({ success: true });

  } catch (error) {
    console.error("Valuation submission failed", {
      type: error instanceof TypeError ? "TypeError" : "RequestError"
    });

    return Response.json(
      { error: "Unable to submit your request. Please try again." },
      { status: 500 }
    );
  }
}
