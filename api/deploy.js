export default async function handler(req, res) {
  try {
    const payload = req.body;

    console.log("🚀 Incoming payload:", payload);

    const result = await callWixMCP("tools/list", {}, process.env.WIX_ENDPOINT);

    res.status(200).json({
      status: "ok",
      wixResponse: result
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}

// ===== MCP CALL =====
async function callWixMCP(method, params = {}, endpoint) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: crypto.randomUUID(),
      method,
      params
    })
  });

  const data = await response.json();
  return data;
}
 
