export async function POST(request) {
  try {
    const data = await request.json();

    const address = String(data.address || "").trim();
    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim();
    const phone = String(data.phone || "").trim();
    const timeline = String(data.timeline || "").trim();

    if (!address || !name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${process.env.SUPABASE_URL}/rest/v1/seller_leads`,
      {
        method: "POST",
        headers: {
          apikey: process.env.SUPABASE_SECRET_KEY,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify({
          property_address: address,
          full_name: name,
          email: email,
          phone: phone,
          selling_timeline: timeline
        })
      }
    );

    if (!response.ok) {
      throw new Error("Unable to save inquiry");
    }

    return Response.json({ success: true });
  } catch {
    return Response.json(
      { error: "Unable to submit your request. Please try again." },
      { status: 500 }
    );
  }
}
