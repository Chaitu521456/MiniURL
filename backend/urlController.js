const Url = require("./Url");
const { encode } = require("./base58");

exports.shortenUrl = async (req, res) => {
  let { originalUrl } = req.body;

  try {
    if (!originalUrl) {
      return res.status(400).json({ error: "URL is required" });
    }

    if (
      !originalUrl.startsWith("http://") &&
      !originalUrl.startsWith("https://")
    ) {
      originalUrl = "https://" + originalUrl;
    }

    try {
      new URL(originalUrl);
    } catch {
      return res.status(400).json({ error: "Invalid URL format" });
    }

    const existing = await Url.findOne({ originalUrl });

    if (existing) {
      return res.json({
        shortUrl: `${process.env.BASE_URL}/${existing.shortCode}`,
      });
    }

    const id = Date.now();
    const shortCode = encode(id);
    const SIX_MONTHS = 180 * 24 * 60 * 60 * 1000;
    const expiryDate = new Date(Date.now() + SIX_MONTHS);

    const newUrl = new Url({
      shortCode,
      originalUrl,
      expiryDate,
    });

    await newUrl.save();
    res.json({
      shortUrl: `${process.env.BASE_URL}/${shortCode}`,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.redirectUrl = async (req, res) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.code });

    if (!url) {
      return res.status(404).send("Link not found");
    }

    if (new Date() > url.expiryDate) {
      return res.status(410).send("Link expired");
    }

    url.clicks++;
    await url.save();

    res.redirect(url.originalUrl);

  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};
