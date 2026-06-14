import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATABASE_ID = "37aaafbe-9d29-80c5-b652-e8a4d5649fb2";
const NOTION_TOKEN = process.env.NOTION_TOKEN;

// Local fallback data to use if Notion token is not configured
const fallbackData = [
  {
    title: "Sveriges dataportal",
    url: "https://www.dataportal.se/en/",
    desc: "Sweden's national open data portal, providing datasets on public services, environmental data, and trade registries.",
    category: "Open Data Portal",
    pillar: "sustainability"
  },
  {
    title: "south sweden portal",
    url: "https://investinskane.com/en",
    desc: "Trade and investment promotion agency for Southern Sweden, facilitating regional green-tech partnerships.",
    category: "Investment Hub",
    pillar: "sustainability"
  },
  {
    title: "sweden job site",
    url: "https://arbetsformedlingen.se/other-languages/english-engelska",
    desc: "Sweden's public employment service offering job search databases and resources for international engineering talents.",
    category: "Talent Mobility",
    pillar: "people",
    extraText: "Platsbanken: https://arbetsformedlingen.se/platsbanken/",
    extraText1: "International Jobs: https://arbetsformedlingen.se/for-arbetssokande/sa-hittar-du-jobbet/hitta-jobbet-utomlands"
  },
  {
    title: "EURES (EUROPEAN Employment Services)",
    url: "https://europa.eu/eures/portal/jv-se/jv-details/MTAwMDEtMTAwMzE1MTc1NS1TIDE?jvDisplayLanguage=de&lang=sv",
    desc: "Cooperation network designed to facilitate the free movement of workers within the EU-India corridor.",
    category: "Job Matching",
    pillar: "people"
  },
  {
    title: "sweden abroad site",
    url: "https://www.swedenabroad.se/en/",
    desc: "Official Swedish consular services website providing visa guides, work permits, and residency application pipelines.",
    category: "Consular Services",
    pillar: "people"
  }
];

function determinePillar(title, url, text) {
  const content = `${title} ${url} ${text}`.toLowerCase();
  
  if (content.includes("job") || content.includes("employment") || content.includes("abroad") || content.includes("eures") || content.includes("visa") || content.includes("career") || content.includes("mobility") || content.includes("vdi")) {
    return "people";
  }
  if (content.includes("sustainability") || content.includes("green") || content.includes("climate") || content.includes("steel") || content.includes("wind") || content.includes("solar") || content.includes("dataportal") || content.includes("skane")) {
    return "sustainability";
  }
  if (content.includes("tech") || content.includes("ai") || content.includes("6g") || content.includes("quantum") || content.includes("digital") || content.includes("software") || content.includes("vinnova")) {
    return "tech";
  }
  if (content.includes("security") || content.includes("defense") || content.includes("cyber") || content.includes("maritime") || content.includes("enisa")) {
    return "security";
  }
  if (content.includes("global") || content.includes("trade") || content.includes("fta") || content.includes("macro") || content.includes("tariffs") || content.includes("customs") || content.includes("invest")) {
    return "global";
  }
  
  // Default to global if uncategorized
  return "global";
}

async function syncNotion() {
  const outputPath = path.join(__dirname, "../src/content/notionData.json");

  // If no token, write the fallback and warn the developer
  if (!NOTION_TOKEN) {
    console.warn("⚠️  NOTION_TOKEN environment variable not set. Using local fallback database content.");
    fs.writeFileSync(outputPath, JSON.stringify(fallbackData, null, 2));
    console.log(`✅ Fallback content written to: ${outputPath}`);
    return;
  }

  console.log(`🔄 Querying Notion database ${DATABASE_ID}...`);
  try {
    const response = await fetch(`https://api.notion.com/v1/databases/${DATABASE_ID}/query`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${NOTION_TOKEN}`,
        "Notion-Version": "2022-06-28",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({})
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Notion API returned status ${response.status}: ${errText}`);
    }

    const data = await response.json();
    const items = data.results.map(page => {
      const props = page.properties || {};
      
      const title = props["Imp Sites"]?.title?.[0]?.plain_text || 
                    props["Name"]?.title?.[0]?.plain_text || 
                    "Untitled Resource";
                    
      const url = props["URL"]?.url || "";
      
      const text = props["Text"]?.rich_text?.[0]?.plain_text || "";
      const text1 = props["Text 1"]?.rich_text?.[0]?.plain_text || "";
      
      const pillar = determinePillar(title, url, text);
      
      // Determine a friendly category
      let category = "Official Tool";
      if (title.toLowerCase().includes("job") || title.toLowerCase().includes("employment")) {
        category = "Talent Mobility";
      } else if (title.toLowerCase().includes("dataportal") || title.toLowerCase().includes("data")) {
        category = "Open Data Portal";
      } else if (title.toLowerCase().includes("abroad") || title.toLowerCase().includes("consular")) {
        category = "Consular Services";
      } else if (title.toLowerCase().includes("invest")) {
        category = "Investment Hub";
      }

      return {
        title,
        url,
        desc: text || `Official feed/tool synced from Notion for the EU-India Connect portal.`,
        category,
        pillar,
        extraText: text,
        extraText1: text1
      };
    });

    // Remove empty items
    const filteredItems = items.filter(item => item.title && item.title !== "Untitled Resource");

    fs.writeFileSync(outputPath, JSON.stringify(filteredItems, null, 2));
    console.log(`✅ Synced ${filteredItems.length} items from Notion database to: ${outputPath}`);
  } catch (error) {
    console.error("❌ Error syncing from Notion:", error);
    console.log("⚠️ Falling back to local database content...");
    fs.writeFileSync(outputPath, JSON.stringify(fallbackData, null, 2));
  }
}

syncNotion();
