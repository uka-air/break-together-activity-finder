// Pure rules: no page elements here. Predict, change, save, reload, then test.
function validateInputs(rawMinutes, rawPeople, place) {
  if (String(rawMinutes).trim() === "" || String(rawPeople).trim() === "") {
    return "Enter both the available time and the group size.";
  }
  const minutes = Number(rawMinutes);
  const people = Number(rawPeople);
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180) {
    return "Use a whole number of minutes from 1 to 180.";
  }
  if (!Number.isInteger(people) || people < 1 || people > 10) {
    return "Use a whole number of people from 1 to 10.";
  }
  if (!["any", "indoor", "outdoor"].includes(place)) return "Choose a place from the list.";
  return "";
}
function findActivities(activities, minutes, people, place) {
  return activities.filter(function (activity) {
    const fitsTime = activity.minutes <= minutes;
    const fitsGroup = activity.minPeople <= people && people <= activity.maxPeople;
    // TEAM MISSION: the place selector is not connected to this rule yet.
    // "any" should allow both places. Otherwise match the chosen place.
    const matchesPlace = place == "any" ? true : (place == activity.place);
    return fitsTime && fitsGroup && matchesPlace;
  });
}
if (typeof module !== "undefined") module.exports = { validateInputs, findActivities };
