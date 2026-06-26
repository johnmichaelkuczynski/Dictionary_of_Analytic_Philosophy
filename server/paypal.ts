import { Request, Response } from "express";

const { PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET } = process.env;

const PAYPAL_BASE_URL = "https://api-m.paypal.com";

if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) {
  console.warn("PayPal credentials not configured - payment functionality will be disabled");
}

async function getAccessToken(): Promise<string> {
  const auth = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`).toString("base64");
  const response = await fetch(`${PAYPAL_BASE_URL}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      "Authorization": `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  if (!response.ok) throw new Error(`PayPal auth failed: ${response.status}`);
  const data = await response.json() as { access_token: string };
  return data.access_token;
}

export async function getClientToken(): Promise<string | undefined> {
  if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) {
    throw new Error("PayPal not configured - payment functionality disabled");
  }
  const token = await getAccessToken();
  const response = await fetch(`${PAYPAL_BASE_URL}/v1/identity/generate-token`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  if (!response.ok) throw new Error(`Failed to get client token: ${response.status}`);
  const data = await response.json() as { client_token: string };
  return data.client_token;
}

export async function createPaypalOrder(req: Request, res: Response) {
  if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) {
    return res.status(503).json({ error: "PayPal payment system not configured" });
  }
  try {
    const { amount, currency, intent } = req.body;
    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      return res.status(400).json({ error: "Invalid amount. Amount must be a positive number." });
    }
    if (!currency) return res.status(400).json({ error: "Invalid currency. Currency is required." });
    if (!intent) return res.status(400).json({ error: "Invalid intent. Intent is required." });

    const token = await getAccessToken();
    const response = await fetch(`${PAYPAL_BASE_URL}/v2/checkout/orders`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
        "Prefer": "return=minimal",
      },
      body: JSON.stringify({
        intent,
        purchase_units: [{ amount: { currency_code: currency, value: amount } }],
      }),
    });
    const jsonResponse = await response.json();
    res.status(response.status).json(jsonResponse);
  } catch (error) {
    console.error("Failed to create order:", error);
    res.status(500).json({ error: "Failed to create order." });
  }
}

export async function capturePaypalOrder(req: Request, res: Response) {
  if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) {
    return res.status(503).json({ error: "PayPal payment system not configured" });
  }
  try {
    const { orderID } = req.params;
    const token = await getAccessToken();
    const response = await fetch(`${PAYPAL_BASE_URL}/v2/checkout/orders/${orderID}/capture`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
        "Prefer": "return=minimal",
      },
    });
    const jsonResponse = await response.json();
    res.status(response.status).json(jsonResponse);
  } catch (error) {
    console.error("Failed to capture order:", error);
    res.status(500).json({ error: "Failed to capture order." });
  }
}

export async function verifyPaypalTransaction(orderID: string): Promise<boolean> {
  if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) {
    console.error("PayPal not configured - cannot verify transaction");
    return false;
  }
  try {
    const token = await getAccessToken();
    const response = await fetch(`${PAYPAL_BASE_URL}/v2/checkout/orders/${orderID}`, {
      headers: { "Authorization": `Bearer ${token}` },
    });
    if (!response.ok) return false;
    const orderData = await response.json() as any;
    return orderData.status === "COMPLETED" &&
      orderData.purchase_units?.[0]?.payments?.captures?.[0]?.status === "COMPLETED";
  } catch (error) {
    console.error("Failed to verify PayPal transaction:", error);
    return false;
  }
}

export async function loadPaypalDefault(req: Request, res: Response) {
  if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) {
    return res.status(503).json({ error: "PayPal payment system not configured" });
  }
  try {
    const clientToken = await getClientToken();
    res.json({ clientToken });
  } catch (error) {
    console.error("Failed to load PayPal default:", error);
    res.status(500).json({ error: "Failed to load PayPal default." });
  }
}
