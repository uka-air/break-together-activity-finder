const form = document.querySelector("#activity-form");
const status = document.querySelector("#status");
const error = document.querySelector("#error");
const results = document.querySelector("#results");
const selected = document.querySelector("#selected");
let timeRemaining = 0;

function updateStatus(activitiesFoundCount) {
  const activityLabel = activitiesFoundCount === 1 ? " activity found" : " activities found";
  const minuteLabel = timeRemaining === 1 ? " minute left" : " minutes left";
  status.textContent = activitiesFoundCount + activityLabel + " · " + timeRemaining + minuteLabel;
}

function createActivityCard(activity, count, isSelected) {
  const card = document.createElement("article");
  card.dataset.activityId = activity.id;

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "dismiss";
  removeButton.textContent = "×";
  removeButton.setAttribute(
    "aria-label",
    isSelected ? "Remove one " + activity.name + " from selected" : "Remove " + activity.name
  );

  const placeTag = document.createElement("span");
  placeTag.className = "tag";
  placeTag.textContent = activity.place === "indoor" ? "Indoors" : "Outdoors";

  const countTag = document.createElement("span");
  countTag.className = "tag activity-count";
  countTag.textContent = count + "x";

  const title = document.createElement("h3");
  title.textContent = activity.name;

  const description = document.createElement("p");
  description.textContent = activity.description;

  const detail = document.createElement("p");
  detail.className = "meta";
  detail.textContent = activity.minutes + " min · " + activity.minPeople + "–" + activity.maxPeople + " people";

  removeButton.addEventListener("click", function () {
    if (!isSelected) {
      card.remove();
      updateStatus(results.querySelectorAll("article").length);
      return;
    }

    const currentCount = parseInt(countTag.textContent, 10);
    if (currentCount > 1) {
      countTag.textContent = (currentCount - 1) + "x";
    } else {
      card.remove();
    }
    timeRemaining = timeRemaining + activity.minutes;
    searchActivities();
  });

  card.append(removeButton, placeTag, countTag, title, description, detail);

  if (!isSelected) {
    const addButton = document.createElement("button");
    addButton.textContent = "Add to selected";
    addButton.addEventListener("click", function () {
      if (timeRemaining < activity.minutes) return;

      const existingCard = Array.from(selected.children).find(function (selectedCard) {
        return selectedCard.dataset.activityId === activity.id;
      });

      if (existingCard) {
        const existingCountTag = existingCard.querySelector(".activity-count");
        const currentCount = parseInt(existingCountTag.textContent, 10);
        existingCountTag.textContent = (currentCount + 1) + "x";
      } else {
        selected.append(createActivityCard(activity, 1, true));
      }

      timeRemaining = timeRemaining - activity.minutes;
      searchActivities();
    });
    card.append(addButton);
  }

  return card;
}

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
    const possibleCount = Math.floor(timeRemaining / activity.minutes);
    results.append(createActivityCard(activity, possibleCount, false));
  });
}

function searchActivities() {
  const people = form.elements.people.value;
  const place = form.elements.place.value;
  const problem = validateInputs(form.elements.minutes.value, people, place);
  error.textContent = problem;

  if (problem) {
    status.textContent = "";
    results.replaceChildren();
    return;
  }

  const matches = findActivities(ACTIVITIES, timeRemaining, Number(people), place);
  updateStatus(matches.length);
  renderActivities(matches);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  timeRemaining = Number(form.elements.minutes.value);
  selected.replaceChildren();
  searchActivities();
});
