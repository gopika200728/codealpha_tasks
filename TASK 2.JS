const form = document.getElementById("fitnessForm");
const activityList = document.getElementById("activityList");
const totalStepsEl = document.getElementById("totalSteps");
const totalCaloriesEl = document.getElementById("totalCalories");

let activities = JSON.parse(localStorage.getItem("activities")) || [];

function updateDashboard() {
    let totalSteps = 0;
    let totalCalories = 0;

    activities.forEach(activity => {
        totalSteps += activity.steps;
        totalCalories += activity.calories;
    });

    totalStepsEl.textContent = totalSteps;
    totalCaloriesEl.textContent = totalCalories;
}

function displayActivities() {
    activityList.innerHTML = "";
    activities.forEach(activity => {
        const li = document.createElement("li");
        li.textContent = `${activity.workout} | Steps: ${activity.steps} | Calories: ${activity.calories}`;
        activityList.appendChild(li);
    });
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const steps = Number(document.getElementById("steps").value);
    const workout = document.getElementById("workout").value;
    const calories = Number(document.getElementById("calories").value);

    const activity = { steps, workout, calories };
    activities.push(activity);

    localStorage.setItem("activities", JSON.stringify(activities));

    displayActivities();
    updateDashboard();
    form.reset();
});

displayActivities();
updateDashboard();
