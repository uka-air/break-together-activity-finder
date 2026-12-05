// Activity data. Change one object at a time, then reload the browser.
// minutes = minimum time needed; minPeople/maxPeople = supported group sizes.
// place must be exactly "indoor" or "outdoor".
const ACTIVITIES = [
  { id: "story", name: "One-line story", minutes: 10, minPeople: 2, maxPeople: 8, place: "indoor", description: "Take turns adding one sentence to a story." },
  { id: "photo", name: "Photo colour hunt", minutes: 15, minPeople: 2, maxPeople: 10, place: "outdoor", description: "Find and photograph five colours around the garden." },
  { id: "cards", name: "Card game", minutes: 20, minPeople: 2, maxPeople: 6, place: "indoor", description: "Pick a card game everyone can explain and play." },
  { id: "walk", name: "Neighbourhood walk", minutes: 30, minPeople: 2, maxPeople: 10, place: "outdoor", description: "Walk together and spot something you have never noticed." },
  { id: "stretch", name: "Stretch break", minutes: 5, minPeople: 1, maxPeople: 5, place: "indoor", description: "Take turns suggesting a gentle stretch." },
  { id: "relay", name: "Relay challenge", minutes: 10, minPeople: 2, maxPeople: 8, place: "outdoor", description: "Make a short relay challenge in an open outdoor space." },
  { id: "draw", name: "Pass-the-drawing", minutes: 15, minPeople: 2, maxPeople: 5, place: "indoor", description: "Pass a drawing around and add one detail each." },
  { id: "hunt", name: "Garden treasure hunt", minutes: 25, minPeople: 2, maxPeople: 10, place: "outdoor", description: "Write clues and solve another pair's outdoor treasure hunt." }
];
if (typeof module !== "undefined") module.exports = { ACTIVITIES };
