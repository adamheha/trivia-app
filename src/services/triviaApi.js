export async function fetchTriviaQuestions(amount = 5) {
  const url = `https://the-trivia-api.com/v2/questions?limit=${amount}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch trivia questions");
  }

  const data = await response.json();
  return data;
}