import chai from "@/assets/chai-table.webp.asset.json";
import exterior from "@/assets/cafe-exterior.webp.asset.json";
import interior from "@/assets/cafe-interior.webp.asset.json";
import pizza from "@/assets/pizza.webp.asset.json";
import bite from "@/assets/kulhad-bite.webp.asset.json";
export const photos = {
  chai: chai.url,
  exterior: exterior.url,
  interior: interior.url,
  pizza: pizza.url,
  bite: bite.url,
};
export const phone = "+917974417500";
export const whatsapp = "https://wa.me/917974417500";
export const instagram = "https://www.instagram.com/chai_n_co._india/";
export const address =
  "Station Road, Beside Sachdev Furniture, Sindhi Colony, Durg, Chhattisgarh 491001";
export const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Chai & Co. " + address)}`;
export const menuItems = [
  {
    name: "Lemon Tea",
    category: "Tea & Chai",
    description: "A bright, refreshing cup of lemon tea.",
    price: 20,
  },
  {
    name: "Hot Coffee",
    category: "Coffee",
    description: "A comforting coffee break, served hot.",
    price: 30,
  },
  {
    name: "Special Chai",
    category: "Tea & Chai",
    description: "Details and availability awaiting the café’s final menu.",
  },
  {
    name: "Masala Chai",
    category: "Tea & Chai",
    description: "Details and availability awaiting the café’s final menu.",
  },
  {
    name: "Ginger Chai",
    category: "Tea & Chai",
    description: "Details and availability awaiting the café’s final menu.",
  },
  {
    name: "Elaichi Chai",
    category: "Tea & Chai",
    description: "Details and availability awaiting the café’s final menu.",
  },
  {
    name: "Cold Coffee",
    category: "Coffee",
    description: "Details and availability awaiting the café’s final menu.",
  },
];
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Chai & Co., Durg` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Chai & Co., Durg` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
