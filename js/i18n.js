export const i18n = {
  siteTitle: "SHENZHEN EATS",
  siteSubtitle: "A Second-Gen Immigrant's Collection",
  subtitleDetail: "Primarily focus on Nanshan & Futian",
  intro: "As a second-generation immigrant to Shenzhen, especially familiar with Futian and Nanshan, this guide highlights these two districts. Guangdong cuisine is strikingly diverse, ranging from upscale dining and trending spots to street-side staples and farm-to-table finds. Consider this collection a starting point for exploring Shenzhen's food scene.",
  disclaimer: "A gentle note: this collection mainly features popular, commercial chain spots and does not represent the full scope of Shenzhen's food scene. Some of the most authentic local flavors can be found in old streets, night stalls, and urban villages—sometimes they aren't marked on maps or have reviews. Sometimes the best surprises come from walking in randomly.",
  footer: "Made with love in Shenzhen",

  searchPlaceholder: "Search restaurants or keywords...",
  all: "All",
  noResults: "No restaurants match your search.",
  tryDifferent: "Try a different keyword or adjust your filters.",
  showClosed: "Show closed",
  hideClosed: "Hide closed",

  coffeeIntro: "City-wide dense coffee culture: specialty pour-over, creamy milk coffee and creative fruit blends. Quick energy or lazy afternoon pause.",
  cantoneseIntro: "Local soul food from three distinct regional traditions in Guangdong: classic light Cantonese dim sum & soups; savory marinated Chaoshan meats; hearty home-style Hakka stews—easy to taste the differences.",
  oldlocalIntro: "No fancy decor. Consistent cheap authentic flavors loved by locals, not tourist traps.",
  fusionIntro: "Shenzhen's immigrant culture spawned fusion hits. It now boasts a growing variety of creative fusion dishes, highly popular among young people.",
  westernIntro: "Genuine foreign kitchens with classic recipes and ingredients. Regulars are foreign residents—taste real homemade plates.",
  cocktailIntro: "A curated trail for exploring classic recipes and molecular mixology to taste the city's top craftsmanship.",
  vibeIntro: "Curated spots for vibe chasers—nightclubs, jazz bars, live houses. From hip-hop/K-pop to smooth jazz and underground techno, there's a perfect match for every mood."
};

export function t(key) {
  return i18n[key] || key;
}
