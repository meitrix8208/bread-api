import { Hono } from "hono";
import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";
import { AppType } from "../src/types";
const breadsData = [
  {
    name: "Baguette",
    country: "France",
    year_created: 1920,
    description:
    "A long, thin loaf of French bread with a crispy crust and soft, airy interior. The baguette is a symbol of French culture and culinary tradition.",
    characteristics: JSON.stringify([
      "Crispy golden crust",
      "Soft, airy interior with large holes",
      "Long and thin shape (60-70cm)",
      "Light and slightly chewy texture",
    ]),
    ingredients: JSON.stringify(["Wheat flour", "Water", "Salt", "Yeast"]),
    image_url: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73",
  },
  {
    name: "Ciabatta",
    country: "Italy",
    year_created: 1982,
    description:
    "Italian white bread with a crispy crust and open, porous texture. Created as a response to French baguettes, ciabatta has become popular worldwide.",
    characteristics: JSON.stringify([
      "Flat, elongated shape",
      "Very open crumb structure",
      "Crispy, floury crust",
      "Chewy texture",
    ]),
    ingredients: JSON.stringify([
      "Wheat flour",
      "Water",
      "Olive oil",
      "Salt",
      "Yeast",
    ]),
    image_url: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df",
  },
  {
    name: "Croissant",
    country: "France",
    year_created: 1683,
    description:
    "A buttery, flaky, viennoiserie pastry named for its crescent shape. Despite its French association, it has Austrian origins.",
    characteristics: JSON.stringify([
      "Crescent moon shape",
      "Multiple flaky layers",
      "Golden, buttery exterior",
      "Light and airy texture",
    ]),
    ingredients: JSON.stringify([
      "Wheat flour",
      "Butter",
      "Milk",
      "Sugar",
      "Salt",
      "Yeast",
    ]),
    image_url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a",
  },
  {
    name: "Sourdough",
    country: "Egypt",
    year_created: -3700,
    description:
    "One of the oldest forms of grain fermentation, sourdough uses naturally occurring lactobacilli and yeast for leavening. Has a distinctive tangy flavor.",
    characteristics: JSON.stringify([
      "Tangy, complex flavor",
      "Chewy crust",
      "Dense, moist crumb",
      "Long fermentation process",
    ]),
    ingredients: JSON.stringify([
      "Wheat flour",
      "Water",
      "Salt",
      "Sourdough starter (wild yeast)",
    ]),
    image_url: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04",
  },
  {
    name: "Naan",
    country: "India",
    year_created: 1300,
    description:
    "Leavened flatbread baked in a tandoor oven. A staple of Indian cuisine, especially popular in North India and Pakistan.",
    characteristics: JSON.stringify([
      "Soft, pillowy texture",
      "Charred spots from tandoor",
      "Teardrop or oval shape",
      "Brushed with butter or ghee",
    ]),
    ingredients: JSON.stringify([
      "Wheat flour",
      "Yogurt",
      "Milk",
      "Ghee or butter",
      "Salt",
      "Yeast or baking powder",
    ]),
    image_url: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
  },
  {
    name: "Pita",
    country: "Middle East",
    year_created: -2500,
    description:
    "Round flatbread that forms a pocket when baked at high temperature. Essential to Middle Eastern cuisine and used for wraps and dips.",
    characteristics: JSON.stringify([
      "Round, flat shape",
      "Hollow pocket inside",
      "Soft, chewy texture",
      "Versatile for stuffing",
    ]),
    ingredients: JSON.stringify([
      "Wheat flour",
      "Water",
      "Yeast",
      "Salt",
      "Olive oil",
    ]),
    image_url: "https://images.unsplash.com/photo-1600628421055-4d30de868b8f",
  },
  {
    name: "Focaccia",
    country: "Italy",
    year_created: -500,
    description:
    "Flat Italian bread similar to pizza dough, typically topped with olive oil, herbs, and sometimes vegetables. Originated in Liguria.",
    characteristics: JSON.stringify([
      "Dimpled surface",
      "Olive oil-rich",
      "Soft, airy interior",
      "Topped with herbs and salt",
    ]),
    ingredients: JSON.stringify([
      "Wheat flour",
      "Water",
      "Olive oil",
      "Salt",
      "Yeast",
      "Rosemary",
    ]),
    image_url: "https://images.unsplash.com/photo-1600803907087-f56d462fd26b",
  },
  {
    name: "Challah",
    country: "Israel",
    year_created: 1400,
    description:
    "Braided Jewish bread traditionally eaten on Sabbath and holidays. Rich and slightly sweet, it has a beautiful golden color from egg wash.",
    characteristics: JSON.stringify([
      "Braided shape",
      "Rich, eggy flavor",
      "Soft, fluffy texture",
      "Golden, shiny crust",
    ]),
    ingredients: JSON.stringify([
      "Wheat flour",
      "Eggs",
      "Water",
      "Sugar",
      "Oil",
      "Salt",
      "Yeast",
    ]),
    image_url: "https://images.unsplash.com/photo-1595587637401-17d40883c5f3",
  },
  {
    name: "Brioche",
    country: "France",
    year_created: 1404,
    description:
    "Highly enriched French bread with high butter and egg content. Rich, tender, and slightly sweet, often used for breakfast or desserts.",
    characteristics: JSON.stringify([
      "Rich, buttery flavor",
      "Tender, cake-like crumb",
      "Golden yellow color",
      "Slightly sweet",
    ]),
    ingredients: JSON.stringify([
      "Wheat flour",
      "Butter",
      "Eggs",
      "Sugar",
      "Milk",
      "Salt",
      "Yeast",
    ]),
    image_url: "https://images.unsplash.com/photo-1620921568790-c1cf8984624c",
  },
  {
    name: "Pretzel",
    country: "Germany",
    year_created: 610,
    description:
    "Twisted knot bread with a distinctive brown, glossy crust from lye treatment. Traditional German snack with a unique salty, slightly alkaline flavor.",
    characteristics: JSON.stringify([
      "Twisted knot shape",
      "Dark brown, shiny crust",
      "Chewy texture",
      "Topped with coarse salt",
    ]),
    ingredients: JSON.stringify([
      "Wheat flour",
      "Water",
      "Yeast",
      "Salt",
      "Baking soda or lye",
      "Butter",
    ]),
    image_url: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35",
  },
  {
    name: "Pan de Bono",
    country: "Colombia",
    year_created: 1850,
    description:
    "Colombian cheese bread made with cassava starch and fresh cheese. Crispy outside, soft and cheesy inside, traditionally enjoyed for breakfast.",
    characteristics: JSON.stringify([
      "Round, bun-like shape",
      "Crispy exterior",
      "Soft, cheesy interior",
      "Gluten-free",
    ]),
    ingredients: JSON.stringify([
      "Cassava starch (yuca)",
      "Fresh cheese (queso blanco)",
      "Eggs",
      "Butter",
    ]),
    image_url: "https://images.unsplash.com/photo-1590411887511-4b8352f8b53c",
  },
  {
    name: "Tortilla",
    country: "Mexico",
    year_created: -500,
    description:
    "Thin, flat unleavened bread made from corn or wheat. Fundamental to Mexican cuisine, used for tacos, quesadillas, and many other dishes.",
    characteristics: JSON.stringify([
      "Thin, round flatbread",
      "Soft and pliable",
      "Slightly toasted surface",
      "Essential for Mexican dishes",
    ]),
    ingredients: JSON.stringify([
      "Corn masa or wheat flour",
      "Water",
      "Salt",
      "Lime (for corn tortillas)",
    ]),
    image_url: "https://images.unsplash.com/photo-1593967858576-3f527b4a2f86",
  },
  {
    name: "Pumpernickel",
    country: "Germany",
    year_created: 1450,
    description:
    "Dense, dark German rye bread with a slightly sweet, earthy flavor. Baked at low temperature for very long periods (up to 24 hours).",
    characteristics: JSON.stringify([
      "Very dark brown color",
      "Dense, moist texture",
      "Slightly sweet flavor",
      "Long shelf life",
    ]),
    ingredients: JSON.stringify([
      "Coarse rye flour",
      "Rye meal",
      "Water",
      "Salt",
      "Sourdough starter",
      "Molasses or dark syrup",
    ]),
    image_url: "https://images.unsplash.com/photo-1509440159596-0249088772ff",
  },
  {
    name: "Bagel",
    country: "Poland",
    year_created: 1610,
    description:
    "Ring-shaped bread roll with a dense, chewy interior and shiny crust. Boiled before baking, giving it unique texture. Popular worldwide, especially in New York.",
    characteristics: JSON.stringify([
      "Ring shape with hole",
      "Dense, chewy texture",
      "Shiny, slightly crispy crust",
      "Often topped with seeds",
    ]),
    ingredients: JSON.stringify([
      "Wheat flour",
      "Water",
      "Yeast",
      "Sugar",
      "Salt",
      "Malt syrup",
    ]),
    image_url: "https://images.unsplash.com/photo-1551106652-a5bcf4b29ab6",
  },
  {
    name: "Injera",
    country: "Ethiopia",
    year_created: -100,
    description:
    "Spongy, sourdough flatbread with a distinctive tangy flavor. Made from teff flour and serves as both plate and utensil in Ethiopian cuisine.",
    characteristics: JSON.stringify([
      "Large, round flatbread",
      "Spongy texture with holes",
      "Sour, tangy flavor",
      "Serves as edible plate",
    ]),
    ingredients: JSON.stringify([
      "Teff flour",
      "Water",
      "Salt",
      "Sourdough starter",
    ]),
    image_url: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26",
  },
  {
    name: "Roti",
    country: "India",
    year_created: -2500,
    description:
    "Unleavened whole wheat flatbread, staple food in Indian subcontinent. Simple, healthy, and versatile, eaten with various curries and dishes.",
    characteristics: JSON.stringify([
      "Round, flat shape",
      "Soft and pliable",
      "Whole wheat flavor",
      "Cooked on griddle",
    ]),
    ingredients: JSON.stringify([
      "Whole wheat flour (atta)",
      "Water",
      "Salt",
      "Ghee or oil",
    ]),
    image_url: "https://images.unsplash.com/photo-1585937421612-70a008356fbe",
  },
  {
    name: "Cornbread",
    country: "United States",
    year_created: 1700,
    description:
    "Quick bread made with cornmeal, popular in Southern United States. Slightly sweet, crumbly texture, often served with chili or barbecue.",
    characteristics: JSON.stringify([
      "Golden yellow color",
      "Crumbly, moist texture",
      "Slightly sweet flavor",
      "Dense but tender",
    ]),
    ingredients: JSON.stringify([
      "Cornmeal",
      "Wheat flour",
      "Eggs",
      "Milk or buttermilk",
      "Baking powder",
      "Sugar",
      "Butter",
    ]),
    image_url: "https://images.unsplash.com/photo-1553787762-3e8c978f4e56",
  },
  {
    name: "Pan de Muerto",
    country: "Mexico",
    year_created: 1500,
    description:
    "Traditional Mexican sweet bread for Day of the Dead celebrations. Decorated with bone-shaped pieces and flavored with orange blossom.",
    characteristics: JSON.stringify([
      "Round shape with bone decorations",
      "Sweet, rich flavor",
      "Soft, brioche-like texture",
      "Orange blossom scent",
    ]),
    ingredients: JSON.stringify([
      "Wheat flour",
      "Eggs",
      "Butter",
      "Sugar",
      "Orange zest",
      "Orange blossom water",
      "Yeast",
    ]),
    image_url: "https://images.unsplash.com/photo-1603569283847-aa295f0d016a",
  },
  {
    name: "Damper",
    country: "Australia",
    year_created: 1800,
    description:
    "Traditional Australian soda bread cooked in campfire coals. Originally made by stockmen and drovers, now a symbol of Australian bush culture.",
    characteristics: JSON.stringify([
      "Round, rustic shape",
      "Dense, hearty texture",
      "Crusty exterior",
      "Simple, wheat flavor",
    ]),
    ingredients: JSON.stringify(["Self-rising flour", "Water", "Salt", "Milk"]),
    image_url: "https://images.unsplash.com/photo-1509440159596-0249088772ff",
  },
  {
    name: "Arepa",
    country: "Venezuela",
    year_created: -3000,
    description:
    "Pre-Columbian flatbread made from ground corn dough. Popular in Venezuela and Colombia, can be grilled, baked, or fried, and filled with various ingredients.",
    characteristics: JSON.stringify([
      "Round, thick flatbread",
      "Crispy exterior",
      "Soft, moist interior",
      "Can be split and filled",
    ]),
    ingredients: JSON.stringify([
      "Pre-cooked corn flour (masarepa)",
      "Water",
      "Salt",
      "Butter or oil",
    ]),
    image_url: "https://images.unsplash.com/photo-1628191011227-6f0d25500d6b",
  },
];



