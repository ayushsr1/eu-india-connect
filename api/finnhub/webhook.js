export default async function finnhubWebhookHandler(req, res) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Acknowledge immediately so Finnhub does not retry or disable the webhook.
  res.status(204).end();

  const receivedSecret = req.headers["x-finnhub-secret"];
  const expectedSecret = process.env.FINNHUB_WEBHOOK_SECRET || process.env.FINNHUB_API_KEY;

  if (!expectedSecret) {
    console.error("Finnhub webhook secret is not configured");
    return;
  }

  if (receivedSecret !== expectedSecret) {
    console.warn("Finnhub webhook received an invalid secret");
    return;
  }

  try {
    console.info("Finnhub webhook event received", {
      event: req.body,
      receivedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Finnhub webhook processing failed:", error);
  }
}