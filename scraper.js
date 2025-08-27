// scraper.js
const axios = require("axios");
const cheerio = require("cheerio");
const admin = require("firebase-admin");

// Load Firestore credentials
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

const TARGET_URL = "https://theresanaiforthat.com/";

async function scrapeAndSave() {
  try {
    console.log("🤖 Starting scraper... Visiting website...");
    const { data } = await axios.get(TARGET_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      },
    });

    const $ = cheerio.load(data);
    console.log("✅ Website loaded, extracting AI tools...");

    const tools = [];

    $("ul.tasks li").each((i, el) => {
      const name = $(el).attr("data-name")?.trim();
      const category = $(el).attr("data-task")?.trim();
      const url = $(el).attr("data-url")?.trim();
      const release = $(el).attr("data-release")?.trim() || null;

      // Logo
      let logo = $(el).find("img").attr("src");
      if (logo && logo.startsWith("/")) {
        logo = `https://theresanaiforthat.com${logo}`;
      }

      // Description (if exists inside <p>)
      const description = $(el).find("p").text().trim() || null;

      if (name && url) {
        tools.push({
          name,
          category,
          url,
          release,
          logo,
          description,
          scrapedAt: new Date().toISOString(), // extra field: when scraped
        });
      }
    });

    if (tools.length === 0) {
      console.log("⚠️ No tools found. Check if the site structure changed.");
      return;
    }

    console.log(`✅ Found ${tools.length} tools! Saving them to Firestore...`);

    for (const tool of tools) {
      const docId = tool.name.replace(/[^\w\s]/gi, "_"); // safe Firestore ID
      const docRef = db.collection("tools").doc(docId);
      await docRef.set(tool, { merge: true });
    }

    console.log("🎉 Done! All tools saved in Firestore.");
  } catch (error) {
    console.error("❌ Scraper error:", error.message);
  }
}

scrapeAndSave();
