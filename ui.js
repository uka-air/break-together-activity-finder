const form = document.querySelector("#activity-form");
const status = document.querySelector("#status");
const error = document.querySelector("#error");
const results = document.querySelector("#results");
const selected = document.querySelector("#selected");
let timeRemaining = 0;

function getSelectedActivities() {
  return Array.from(selected.children).map(function (card) {
    const id = card.dataset.activityId;
    return ACTIVITIES.find(function (activity) {
      return activity.id === id;
    });
  }).filter(function (activity) {
    return Boolean(activity);
  });
}

function getSelectedActivitiesCount() {
  return getSelectedActivities().length;
}

function updateStatus(activitiesFound) {
  const activityLabel = activitiesFound.length === 1 ? " activity found" : " activities found";
  const minuteLabel = timeRemaining === 1 ? " minute left" : " minutes left";
  status.textContent = activitiesFound.length + activityLabel + " · " + timeRemaining + minuteLabel;
}

function createActivityCard(activity, count, isSelected) {
  const card = document.createElement("article");
  card.dataset.activityId = activity.id;

  const skipButton = document.createElement("span");
  skipButton.className = "skip";
  skipButton.textContent = "Skip";
  skipButton.setAttribute("role", "button");
  skipButton.setAttribute("tabindex", "0");

  const placeTag = document.createElement("span");
  placeTag.className = "tag";
  placeTag.textContent = activity.place === "indoor" ? "Indoors" : "Outdoors";

  const countTag = document.createElement("span");
  countTag.className = "tag activity-count";
  countTag.id = "activity-count";
  countTag.textContent = count + "x";

  const title = document.createElement("h3");
  title.id = "activity-title";
  title.textContent = activity.name;

  const description = document.createElement("p");
  description.textContent = activity.description;

  const detail = document.createElement("p");
  detail.className = "meta";
  detail.textContent = activity.minutes + " min · " + activity.minPeople + "–" + activity.maxPeople + " people";

  card.append(skipButton, placeTag, countTag, title, description, detail);

  if (!isSelected) {
    const addButton = document.createElement("button");
    addButton.textContent = "Add to selected";
    addButton.addEventListener("click", function () {
      if (timeRemaining < activity.minutes) return;

      const existingCard = Array.from(selected.children).find(function (selectedCard) {
        return selectedCard.dataset.activityId === activity.id;
      });

      if (existingCard) {
        const countTag = existingCard.querySelector(".activity-count");
        const currentCount = parseInt(countTag.textContent, 10);
        countTag.textContent = (currentCount + 1) + "x";
      } else {
        const selectedCard = createActivityCard(activity, 1, true);
        selected.append(selectedCard);
      }

      timeRemaining = timeRemaining - activity.minutes;
      searchActivities();
    });
    card.append(addButton);
  }

  const removeSelectedActivity = function () {
    if (!isSelected) return;

    const countTag = card.querySelector(".activity-count");
    const currentCount = parseInt(countTag.textContent, 10);
    if (currentCount > 1) {
      countTag.textContent = (currentCount - 1) + "x";
      timeRemaining = timeRemaining + activity.minutes;
    } else {
      card.remove();
      timeRemaining = timeRemaining + activity.minutes;
    }
    searchActivities();
  };

  if (isSelected) {
    skipButton.addEventListener("click", removeSelectedActivity);
    skipButton.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        removeSelectedActivity();
      }
    });
  } else {
    skipButton.remove();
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

function searchActivities(event) {
  if (event && typeof event.preventDefault === "function") {
    event.preventDefault();
  }

  const people = form.elements.people.value;
  const place = form.elements.place.value;
  const problem = validateInputs(timeRemaining, people, place);
  error.textContent = problem;

  if (problem) {
    status.textContent = "";
    results.replaceChildren();
    return;
  }

  const matches = findActivities(ACTIVITIES, Number(timeRemaining), Number(people), place);
  updateStatus(matches);
  renderActivities(matches);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  timeRemaining = Number(form.elements.minutes.value);
  selected.replaceChildren();
  searchActivities();
});
