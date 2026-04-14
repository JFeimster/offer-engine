import fetch from "node-fetch";

// ==== CONFIG ====
const WIX_ENDPOINT = "https://YOUR-DOMAIN/_api/mcp";

// ==== MCP CALL ====
async function callWixMCP(method, params = {}) {
  const res = await fetch(WIX_ENDPOINT, {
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

  const data = await res.json();
  console.log("MCP:", data);
  return data;
}

// ==== EXECUTOR ====
async function deploy(payload) {
  console.log("🚀 Deploying:", payload.course.title);

  await callWixMCP("tools/list"); // test first

  // later:
  // await callWixMCP("programs.createProgram", {...})
}

// ==== MANUAL TEST (FOR NOW) ====
const payload = {
  site: { name: "Bizfin Os" },
  course: {
    title: "Business Credit Fundamentals",
    visibility: "PRIVATE",
    price: 97
  }
};

deploy(payload);
