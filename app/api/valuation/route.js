
export async function POST(request) {
  try {
    const url = process.env.SUPABASE_URL?.trim();
    const key = process.env.SUPABASE_SECRET_KEY?.trim();

    if (!url || !key) {
      throw new Error("Missing database configuration");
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
      console.error("Database request failed", response.status);
      throw new Error("Database request failed");
    }

    try {
      const resendKey = process.env.RESEND_API_KEY?.trim();

      if (!resendKey) {
        throw new Error("Missing Resend API key");
      }

      const notification = await fetch(
        "https://api.resend.com/emails",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            from: "Mr. Tustin Website <leads@mail.mrtustin.com>",
            to: ["mauricioroque.realtor@gmail.com"],
            reply_to: email,
            subject: "New Home Valuation Request | MrTustin.com",
            text: [
              "You have a new potential seller!",
              "",
              `Name: ${name}`,
              `Property Address: ${address}`,
              `Email: ${email}`,
              `Phone: ${phone || "Not provided"}`,
              `Selling Timeline: ${timeline || "Not provided"}`,
              "",
              "This inquiry was submitted through MrTustin.com.",
              "Reply to this email to contact the homeowner."
            ].join("\n")
          }),
          signal: AbortSignal.timeout(10000)
        }
      );

      if (!notification.ok) {
        console.error(
          "Email notification failed",
          notification.status
        );
      }

    } catch {
      console.error("Email notification unavailable. Lead saved.");
    }

    return Response.json({ success: true });

  } catch {
    console.error("Valuation submission failed");

    return Response.json(
      { error: "Unable to submit your request. Please try again." },
      { status: 500 }
    );
  }
}
