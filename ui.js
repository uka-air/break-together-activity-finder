const form = document.querySelector("#activity-form");
const status = document.querySelector("#status");
const error = document.querySelector("#error");
const results = document.querySelector("#results");
function renderActivities(items) {
  results.replaceChildren();
  if (!items.length) {
    const message = document.createElement("p");
    message.className = "empty";
    message.textContent = "No activities fit yet. Try more time, a different group size or another place.";
    results.append(message);
    return;
  }
  items.forEach(function (activity) {
    const card = document.createElement("article");
    const skipButton = document.createElement("span"); skipButton.className = "skip";
    skipButton.textContent = "Skip";
    skipButton.addEventListener("click", function () {
      card.remove();
      status.textContent = results.children.length + (results.children.length === 1 ? " activity left" : " activities left");
    });
    const placeTag = document.createElement("span"); placeTag.className = "tag";
    placeTag.textContent = activity.place === "indoor" ? "Indoors" : "Outdoors";
    const countTag = document.createElement("span"); countTag.className = "tag";
    countTag.textContent = Math.floor(form.elements.minutes.value / activity.minutes) + "x";
    const title = document.createElement("h3"); title.textContent = activity.name;
    const description = document.createElement("p"); description.textContent = activity.description;
    const detail = document.createElement("p"); detail.className = "meta";
    detail.textContent = activity.minutes + " min · " + activity.minPeople + "–" + activity.maxPeople + " people";
    card.append(skipButton, placeTag, countTag, title, description, detail); results.append(card);
  });
}
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const minutes = form.elements.minutes.value;
  const people = form.elements.people.value;
  const place = form.elements.place.value;
  const problem = validateInputs(minutes, people, place);
  error.textContent = problem;
  if (problem) { status.textContent = ""; results.replaceChildren(); return; }
  const matches = findActivities(ACTIVITIES, Number(minutes), Number(people), place);
  status.textContent = matches.length + (matches.length === 1 ? " activity found" : " activities found");
  renderActivities(matches);
});
