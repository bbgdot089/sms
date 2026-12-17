
exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  };

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ success: false, error: "Method not allowed" })
    };
  }

  try {
    const { api_key, mobile, message, orderid } =
      JSON.parse(event.body || "{}");

    if (!api_key || !mobile || !message) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          success: false,
          error: "API key, mobile and message required"
        })
      };
    }

    const params = new URLSearchParams({
      api_key: String(api_key),
      MobileNo: String(mobile),
      Message: String(message),
      orderid: String(orderid || `TXN${Date.now()}`)
    });

    const response = await fetch(
      `https://api.finpayultra.com/api/nondltsms?${params}`,
      { method: "GET" }
    );

    const raw = await response.text();
    let data;

    try {
      data = JSON.parse(raw);
    } catch {
      data = { raw_response: raw };
    }

    const success =
      response.ok &&
      (String(data.status).toLowerCase() === "success" ||
       String(data.status_code) === "200");

    return {
      statusCode: response.ok ? 200 : response.status,
      headers,
      body: JSON.stringify({
        success,
        provider_message: data.message || data.status,
        provider: data
      })
    };

  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: "SMS gateway request failed"
      })
    };
  }
};
