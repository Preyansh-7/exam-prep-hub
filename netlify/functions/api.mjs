import { getStore } from "@netlify/blobs";
import { INITIAL_DATA } from "./seed_data.mjs";

const STORE_NAME = "exam-hub-store";
const CATALOG_KEY = "catalog_v1";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}

function checkAdmin(req) {
  const expected = process.env.ADMIN_KEY || "admin1234";
  return (req.headers.get("x-admin-key") || "") === expected;
}

async function getCatalog(store) {
  let data = await store.get(CATALOG_KEY, { type: "json" });
  if (!data || !Array.isArray(data.exams)) {
    data = structuredClone(INITIAL_DATA);
    await store.setJSON(CATALOG_KEY, data);
  }
  return data;
}

export default async (req) => {
  const url = new URL(req.url);
  const action = url.searchParams.get("action") || "";
  const store = getStore(STORE_NAME);

  if (req.method === "GET" && action === "get_catalog") {
    const data = await getCatalog(store);
    return json(data);
  }

  if (req.method === "GET" && action === "admin_verify") {
    if (!checkAdmin(req)) return json({ error: "Unauthorized" }, 401);
    const data = await getCatalog(store);
    return json({ ok: true, data });
  }

  if (req.method === "POST" && action === "save_catalog") {
    if (!checkAdmin(req)) return json({ error: "Unauthorized" }, 401);
    let body = null;
    try {
      body = await req.json();
    } catch {
      return json({ error: "Invalid JSON" }, 400);
    }
    if (!body || !Array.isArray(body.exams)) {
      return json({ error: "Invalid catalog format" }, 400);
    }
    await store.setJSON(CATALOG_KEY, body);
    return json({ ok: true });
  }

  if (req.method === "POST" && action === "reset_seed") {
    if (!checkAdmin(req)) return json({ error: "Unauthorized" }, 401);
    const fresh = structuredClone(INITIAL_DATA);
    await store.setJSON(CATALOG_KEY, fresh);
    return json({ ok: true, data: fresh });
  }

  return json({ error: "Unknown action" }, 404);
};
