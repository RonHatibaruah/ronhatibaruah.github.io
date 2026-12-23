// Edit this file to update the website. Nothing else needs to change.
window.ASHIMA = {
  // Change to false only when the RERA date, flat mix and prices are confirmed.
  draft: true,

  // Shown in "Papers and progress". Leave empty until Assam RERA confirms it.
  // Example: "31 July 2027"
  completionDate: "",

  // What the prices include. Example: "GST and registration are extra. One parking space is included."
  priceNote: "Prices are approximate. Ask us for a dated price sheet showing taxes, parking and other charges.",

  // Brochure number, also listed as the WhatsApp number in the RERA filing.
  whatsapp: "919199379696",

  // Prices in lakh rupees. Areas in sq ft, from the brochure.
  types: {
    "820":  { name: "2BHK", area: 820,  carpet: 534,  balcony: 66,  price: 44.46, baths: 2, plan: "plan-820.webp" },
    "922":  { name: "2BHK", area: 922,  carpet: 621,  balcony: 59,  price: 51.32, baths: 2, plan: "plan-922.webp" },
    "1208": { name: "3BHK", area: 1208, carpet: 834,  balcony: 71,  price: 66.16, baths: 2, plan: "plan-1208.webp", planB: "plan-1208-b.webp" },
    "1464": { name: "3BHK", area: 1464, carpet: 1000, balcony: 106, price: 79,    baths: 3, plan: "plan-1464.webp", planD: "plan-1464-d.webp", carpetD: 980, balconyD: 111, bathsD: 2 },
    "2247": { name: "4BHK", area: 2247, carpet: 1575, balcony: 130, price: 145,   baths: 4, plan: "plan-2247.webp" }
  },

  // Flats on every floor, 1 to 8, from the brochure.
  blocks: {
    A: ["1208", "1208", "922", "1464", "1464", "820"],
    B: ["1208", "1208", "922", "1208", "1208", "820"],
    C: ["1208", "1208", "820", "1464", "1464", "922"],
    D: ["2247", "1464", "2247"]
  }
};
