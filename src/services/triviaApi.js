const categoryMap = {
  any: "",
  music: "music",
  sport_and_leisure: "sport_and_leisure",
  film_and_tv: "film_and_tv",
  arts_and_literature: "arts_and_literature",
  history: "history",
  society_and_culture: "society_and_culture",
  science: "science",
  geography: "geography",
  food_and_drink: "food_and_drink",
  general_knowledge: "general_knowledge",
};

export async function fetchTriviaQuestions(amount = 5, category = "any") {
  let url = `https://the-trivia-api.com/v2/questions?limit=${amount}`;

  if (category !== "any" && categoryMap[category]) {
    url += `&categories=${categoryMap[category]}`;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch trivia questions");
  }

  const data = await response.json();
  return data;
}