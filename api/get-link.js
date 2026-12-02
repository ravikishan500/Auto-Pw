export default async function handler(req, res) {
  const { url } = req.query;
  const apiKey = "906ef9f1452cb8a991b222b873f8f739cd2db8cf";

  if (!url) {
    return res.status(400).json({ status: "error", message: "URL missing" });
  }

  try {
    const apiUrl = `https://arolinks.com{apiKey}&url=${encodeURIComponent(url)}`;
    const response = await fetch(apiUrl);
    const data = await response.json();
    
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ status: "error", message: "Server fetch failed" });
  }
}
