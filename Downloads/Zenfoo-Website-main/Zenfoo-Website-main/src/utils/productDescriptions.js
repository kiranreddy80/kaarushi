export const getProductDescription = (name = "", unit = "") => {
  const text = `${name} ${unit}`.toLowerCase();

  if (text.includes("serum")) return "Lightweight daily serum for brighter, healthier-looking skin.";
  if (text.includes("face wash") || text.includes("cleanser")) return "Gentle cleanser that removes dirt and keeps skin feeling fresh.";
  if (text.includes("moisturizer") || text.includes("cream") || text.includes("lotion")) return "Hydrates and nourishes skin for long-lasting softness.";
  if (text.includes("sunscreen") || text.includes("spf")) return "Broad protection formula to help shield skin from sun damage.";
  if (text.includes("toner") || text.includes("rose water")) return "Refreshing toner that helps balance and prep your skin.";
  if (text.includes("mask") || text.includes("ubtan") || text.includes("face pack")) return "Weekly treatment to deeply care for skin and improve texture.";
  if (text.includes("lip")) return "Smooth lip care formula that keeps lips soft and hydrated.";
  if (text.includes("hair oil")) return "Nourishing oil blend that supports stronger, shinier hair.";
  if (text.includes("hair mask")) return "Deep conditioning care for dry or damaged hair.";
  if (text.includes("shampoo")) return "Daily cleansing formula for clean, manageable hair.";
  if (text.includes("perfume") || text.includes("parfum")) return "Long-lasting fragrance with a premium, elegant scent profile.";
  if (text.includes("soap")) return "Rich cleansing bar for a fresh, clean bathing experience.";
  if (text.includes("brush") || text.includes("makeup")) return "Beauty essential designed for smooth and precise makeup application.";
  if (text.includes("chips") || text.includes("kurkure") || text.includes("lays")) return "Crispy, savory snack perfect for quick cravings.";
  if (text.includes("cookies") || text.includes("biscuits") || text.includes("oreo")) return "Crunchy and sweet snack for tea-time or anytime munching.";
  if (text.includes("cola") || text.includes("pepsi") || text.includes("coke")) return "Chilled fizzy drink for instant refreshment.";
  if (text.includes("juice")) return "Fruit-based drink packed with refreshing flavor.";
  if (text.includes("energy drink") || text.includes("red bull")) return "Quick energy boost drink for active days.";

  return "Quality product selected for reliable everyday use.";
};

