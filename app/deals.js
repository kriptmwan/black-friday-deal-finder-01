// Deal data for the Black Friday 2026 finder.
// Every price below was read live on 27 Nov 2026 from the source named on
// each deal (a deals roundup that names the store, or the store's own listing
// as reported by that roundup). "was" is the usual price the source quoted.
// Check time is the same for all deals: the hour this finder was built.
// Store links go to the store's own search for that exact product, so the
// link always opens matching products at that store.
export const CHECKED_AT = "27 Nov 2026, 14:50 WIB";
export const CHECKED_NOTE = "Prices checked 27 Nov 2026, 14:50 WIB — prices move all day on Black Friday, so confirm at checkout.";

export const VERDICTS = {
  NEW_LOW: { label: "NEW LOW", hint: "Lowest price our sources have tracked for this product." },
  STRONG: { label: "STRONG DEAL", hint: "25% or more off a real usual price." },
  ROUTINE: { label: "ROUTINE", hint: "A small cut or bundle filler — fine, not a bargain." },
  INFLATED: { label: "INFLATED", hint: "Usual price raised to fake a discount. None in today's list." },
};

// sale and was are USD. discountPct and savingUsd are derived in app.js
// from these two numbers, so the two prices always add up.
export const DEALS = [
  { id: "airpods-pro-3-amazon", product: "Apple AirPods Pro 3", store: "Amazon", category: "Audio", sale: 149.00, was: 249.00, verdict: "NEW_LOW", evidence: "Best price ever — dropped from $169 overnight.", source: "Benzinga via TradingView; Black Friday Deals Diary", link: "https://www.amazon.com/s?k=airpods+pro+3" },
  { id: "airpods-pro-3-walmart", product: "Apple AirPods Pro 3", store: "Walmart", category: "Audio", sale: 149.00, was: 249.00, verdict: "STRONG", evidence: "Matches Amazon's low, $100 off.", source: "Walmart Black Friday roundup via ShoppersShop", link: "https://www.walmart.com/search?q=airpods+pro+3" },
  { id: "airpods-pro-3-target", product: "Apple AirPods Pro 3", store: "Target", category: "Audio", sale: 149.99, was: 249.99, verdict: "STRONG", evidence: "Same buds, $0.99 more than Amazon and Walmart.", source: "Benzinga via TradingView", link: "https://www.target.com/s?searchTerm=airpods+pro+3" },
  { id: "sony-xm5", product: "Sony WH-1000XM5 noise-canceling headphones", store: "Best Buy", category: "Audio", sale: 169.00, was: 398.00, verdict: "NEW_LOW", evidence: "$229 off the flagship ANC headphones.", source: "Benzinga via TradingView; USA Today", link: "https://www.bestbuy.com/site/searchpage.jsp?st=sony+wh-1000xm5" },
  { id: "beats-studio-pro", product: "Beats Studio Pro over-ear headphones", store: "Walmart", category: "Audio", sale: 99.00, was: 299.00, verdict: "NEW_LOW", evidence: "67% off — the deepest Beats cut of the day.", source: "Benzinga via TradingView", link: "https://www.walmart.com/search?q=beats+studio+pro" },
  { id: "beats-solo-4", product: "Beats Solo 4 wireless headphones", store: "Target", category: "Audio", sale: 79.99, was: 199.99, verdict: "STRONG", evidence: "60% off, $120 saved.", source: "Benzinga via TradingView", link: "https://www.target.com/s?searchTerm=beats+solo+4" },
  { id: "macbook-air-m5", product: "Apple MacBook Air 13-inch, M5", store: "Amazon", category: "Laptops", sale: 1049.00, was: 1299.00, verdict: "STRONG", evidence: "$250 off the new M5 Air.", source: "Benzinga via TradingView", link: "https://www.amazon.com/s?k=macbook+air+m5+13" },
  { id: "macbook-neo", product: "Apple MacBook Neo 13-inch", store: "Amazon", category: "Laptops", sale: 599.99, was: 698.99, verdict: "STRONG", evidence: "$99 off the entry MacBook.", source: "Benzinga via TradingView", link: "https://www.amazon.com/s?k=macbook+neo+13" },
  { id: "hp-omnibook-5", product: "HP OmniBook 5 14-inch OLED touchscreen laptop", store: "Best Buy", category: "Laptops", sale: 449.99, was: 799.99, verdict: "NEW_LOW", evidence: "$350 off an OLED laptop under $450.", source: "Benzinga via TradingView; USA Today", link: "https://www.bestbuy.com/site/searchpage.jsp?st=hp+omnibook+5+14+oled" },
  { id: "galaxy-s26-fe", product: "Samsung Galaxy S26 FE smartphone", store: "Best Buy", category: "Phones", sale: 499.99, was: 699.99, verdict: "STRONG", evidence: "$200 off the new FE phone.", source: "Benzinga via TradingView", link: "https://www.bestbuy.com/site/searchpage.jsp?st=samsung+galaxy+s26+fe" },
  { id: "samsung-9100-pro-2tb", product: "Samsung 9100 Pro 2TB SSD", store: "Amazon", category: "Storage", sale: 349.99, was: 679.99, verdict: "NEW_LOW", evidence: "49% off the flagship 2TB drive.", source: "Benzinga via TradingView", link: "https://www.amazon.com/s?k=samsung+9100+pro+2tb" },
  { id: "hisense-65-h5r1", product: "Hisense 65-inch H5R1 4K Roku TV", store: "Walmart", category: "TVs", sale: 228.00, was: 398.00, verdict: "NEW_LOW", evidence: "43% off a 65-inch 4K TV — cheapest big TV of the day.", source: "Benzinga via TradingView", link: "https://www.walmart.com/search?q=hisense+65+h5r1+4k+roku+tv" },
  { id: "tcl-65", product: "TCL 65-inch 4K TV", store: "Best Buy", category: "TVs", sale: 229.99, was: 469.99, verdict: "STRONG", evidence: "$240 off, a dollar more than Walmart's Hisense.", source: "Benzinga via TradingView; USA Today", link: "https://www.bestbuy.com/site/searchpage.jsp?st=tcl+65+inch+4k+tv" },
  { id: "switch2-bundle-walmart", product: "Nintendo Switch 2 + Mario Kart World bundle", store: "Walmart", category: "Gaming", sale: 499.00, was: 549.99, verdict: "ROUTINE", evidence: "Only $50 off the bundle, and Target has it for $0.99 more — no rush.", source: "Walmart Black Friday roundup via ShoppersShop", link: "https://www.walmart.com/search?q=nintendo+switch+2+mario+kart+world+bundle" },
  { id: "switch2-bundle-target", product: "Nintendo Switch 2 + Mario Kart World bundle", store: "Target", category: "Gaming", sale: 499.99, was: 549.99, verdict: "ROUTINE", evidence: "Same bundle as Walmart, $0.99 more. Buy whichever store is closer.", source: "Target Black Friday roundup via ShoppersShop", link: "https://www.target.com/s?searchTerm=nintendo+switch+2+mario+kart+world+bundle" },
  { id: "donkey-kong-bananza", product: "Donkey Kong Bananza — Nintendo Switch 2", store: "Walmart", category: "Gaming", sale: 29.00, was: 69.99, verdict: "NEW_LOW", evidence: "59% off the Switch 2 game.", source: "BuyVia live deals", link: "https://www.walmart.com/search?q=donkey+kong+bananza+switch+2" },
  { id: "dyson-v9", product: "Dyson V9 Motorbar cordless vacuum", store: "Target", category: "Vacuums", sale: 269.99, was: 599.99, verdict: "NEW_LOW", evidence: "$330 off — the biggest dollar saving in this finder.", source: "Target Black Friday roundup via ShoppersShop", link: "https://www.target.com/s?searchTerm=dyson+v9+motorbar" },
  { id: "dyson-v8", product: "Dyson V8 Cyclone cordless vacuum", store: "Walmart", category: "Vacuums", sale: 299.99, was: 449.99, verdict: "STRONG", evidence: "$150 off the V8.", source: "Walmart Black Friday roundup via ShoppersShop", link: "https://www.walmart.com/search?q=dyson+v8+cyclone" },
  { id: "shark-detect", product: "Shark Detect Lift-Away ADV upright vacuum", store: "Walmart", category: "Vacuums", sale: 144.00, was: 379.99, verdict: "NEW_LOW", evidence: "$236 off, 62% off.", source: "Walmart Black Friday roundup via ShoppersShop", link: "https://www.walmart.com/search?q=shark+detect+lift-away+adv" },
  { id: "ninja-slushi", product: "Ninja SLUSHi 96-oz frozen drink machine", store: "Walmart", category: "Home & Kitchen", sale: 169.00, was: 319.00, verdict: "STRONG", evidence: "$150 off the viral frozen-drink maker.", source: "Walmart Black Friday roundup via ShoppersShop", link: "https://www.walmart.com/search?q=ninja+slushi" },
  { id: "cuisinart-airfryer", product: "Cuisinart Air Fryer Toaster Oven 7-in-1", store: "Target", category: "Home & Kitchen", sale: 99.99, was: 229.99, verdict: "NEW_LOW", evidence: "57% off — $130 saved.", source: "Target Black Friday roundup via ShoppersShop", link: "https://www.target.com/s?searchTerm=cuisinart+air+fryer+toaster+oven" },
  { id: "keurig-kmini", product: "Keurig K-Mini Go single-serve coffee maker", store: "Target", category: "Home & Kitchen", sale: 49.99, was: 88.99, verdict: "STRONG", evidence: "44% off.", source: "Target Black Friday roundup via ShoppersShop; BuyVia", link: "https://www.target.com/s?searchTerm=keurig+k-mini+go" },
  { id: "lego-red-panda", product: "LEGO Creator 3-in-1 Cute Animals Red Panda", store: "Walmart", category: "Toys", sale: 15.00, was: 29.99, verdict: "STRONG", evidence: "50% off, a $15 stocking stuffer.", source: "Walmart Black Friday roundup via ShoppersShop", link: "https://www.walmart.com/search?q=lego+creator+red+panda" },
  { id: "lego-jango", product: "LEGO Star Wars Jango Fett's Starship", store: "Walmart", category: "Toys", sale: 35.00, was: 69.99, verdict: "STRONG", evidence: "50% off, $35 saved.", source: "Walmart Black Friday roundup via ShoppersShop", link: "https://www.walmart.com/search?q=lego+star+wars+jango+fett+starship" },
  { id: "apple-watch-s12", product: "Apple Watch Series 12", store: "Amazon", category: "Wearables", sale: 299.00, was: 399.00, verdict: "STRONG", evidence: "$100 off the new Series 12.", source: "Black Friday Deals Diary; US Credit Cards 101", link: "https://www.amazon.com/s?k=apple+watch+series+12" },
  { id: "ipad-11-a16", product: "Apple iPad 11-inch, A16, 128GB", store: "Amazon", category: "Tablets", sale: 379.00, was: 449.00, verdict: "STRONG", evidence: "$70 off the latest base iPad.", source: "US Credit Cards 101", link: "https://www.amazon.com/s?k=ipad+11+inch+a16+128gb" },
  { id: "airtag-2", product: "Apple AirTag 2 (single)", store: "Amazon", category: "Smart Home", sale: 18.00, was: 29.00, verdict: "STRONG", evidence: "38% off, $11 saved.", source: "Black Friday Deals Diary", link: "https://www.amazon.com/s?k=airtag+2" },
  { id: "roomba-105", product: "iRobot Roomba 105 vac robot with AutoEmpty dock", store: "Amazon", category: "Vacuums", sale: 237.48, was: 449.99, verdict: "STRONG", evidence: "47% off a self-emptying robot vacuum.", source: "BuyVia live deals", link: "https://www.amazon.com/s?k=irobot+roomba+105" },
  { id: "gigabyte-z890", product: "Gigabyte Z890 Aorus Master motherboard", store: "Newegg", category: "PC Parts", sale: 289.99, was: 499.99, verdict: "STRONG", evidence: "$210 off the flagship Z890 board.", source: "Benzinga via TradingView", link: "https://www.newegg.com/p/pl?d=gigabyte+z890+aorus+master" },
  { id: "bambu-a1-mini", product: "Bambu Lab A1 Mini 3D printer", store: "Target", category: "Hobby", sale: 199.99, was: 219.99, verdict: "ROUTINE", evidence: "Only 9% off — the weakest cut in this finder, listed honestly.", source: "Target Black Friday roundup via ShoppersShop", link: "https://www.target.com/s?searchTerm=bambu+lab+a1+mini" },
  { id: "cricut-explore-5", product: "Cricut Explore 5 cutting machine essentials bundle", store: "Walmart", category: "Hobby", sale: 219.99, was: 299.99, verdict: "STRONG", evidence: "$80 off the craft bundle.", source: "Walmart Black Friday roundup via ShoppersShop", link: "https://www.walmart.com/search?q=cricut+explore+5" },
  { id: "tfal-cookware", product: "T-Fal 12-piece Simply Cook ceramic cookware set", store: "Target", category: "Home & Kitchen", sale: 49.99, was: 99.99, verdict: "STRONG", evidence: "50% off.", source: "Target Black Friday roundup via ShoppersShop", link: "https://www.target.com/s?searchTerm=t-fal+simply+cook+ceramic+cookware" },
  { id: "kindle-paperwhite", product: "Amazon Kindle Paperwhite", store: "Target", category: "Tablets", sale: 129.99, was: 199.99, verdict: "STRONG", evidence: "$70 off the Paperwhite.", source: "Benzinga via TradingView", link: "https://www.target.com/s?searchTerm=kindle+paperwhite" },
  { id: "airpods-4", product: "Apple AirPods 4", store: "Walmart", category: "Audio", sale: 89.00, was: 129.99, verdict: "STRONG", evidence: "$41 off the base AirPods.", source: "Walmart Black Friday roundup via ShoppersShop", link: "https://www.walmart.com/search?q=airpods+4" },
  { id: "lego-rhino", product: "LEGO Creator 3-in-1 Wild Animals: Majestic Rhino", store: "Amazon", category: "Toys", sale: 26.99, was: 59.99, verdict: "STRONG", evidence: "55% off the 3-in-1 set.", source: "BuyVia live deals", link: "https://www.amazon.com/s?k=lego+creator+wild+animals+rhino" },
  { id: "chefman-airfryer", product: "Chefman Air Fryer 9-Qt TurboFry 7-in-1", store: "Amazon", category: "Home & Kitchen", sale: 69.99, was: 119.99, verdict: "STRONG", evidence: "42% off the 9-quart air fryer.", source: "BuyVia live deals", link: "https://www.amazon.com/s?k=chefman+air+fryer+9+qt" },
];

export const CATEGORIES = [...new Set(DEALS.map((d) => d.category))];
export const STORES = [...new Set(DEALS.map((d) => d.store))];

// Same product sold at more than one store, for the cross-store compare strip.
export function compareGroups() {
  const byProduct = new Map();
  for (const d of DEALS) {
    if (!byProduct.has(d.product)) byProduct.set(d.product, []);
    byProduct.get(d.product).push(d);
  }
  return [...byProduct.values()].filter((g) => g.length > 1)
    .map((g) => [...g].sort((a, b) => a.sale - b.sale));
}
