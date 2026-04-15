function corsHeaders() {
  return {
    "content-type": "application/json; charset=UTF-8",
    "cache-control": "no-store",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export async function onRequest(request) {
  if (request.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders() });
  }

  const redirectUrl = process.env.OPENCLAW_SANDBOX_PUBLIC_URL || "";

  if (!redirectUrl) {
    return new Response(
      JSON.stringify({ error: "Missing OPENCLAW_SANDBOX_PUBLIC_URL" }),
      {
        status: 500,
        headers: corsHeaders(),
      },
    );
  }

  return new Response(JSON.stringify({ redirectUrl }), {
    status: 200,
    headers: corsHeaders(),
  });
}
