const waterInput = document.getElementById("waterIntake");
const durationInput = document.getElementById("exerciseDuration");
const sugarInput = document.getElementById("bloodSugar");
const mealInput = document.getElementById("mealTime");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

let data = JSON.parse(localStorage.getItem("healthDiary")) || [];
let editingIndex = -1; // -1 means "adding new", otherwise we're editing that row

function save() {
  localStorage.setItem("healthDiary", JSON.stringify(data));
}

function showData() {
  list.innerHTML = "";
  for (let i = 0; i < data.length; i++) {
    list.innerHTML += `
      <div class="card">
        <div class="card-body">
          <div class="card-meal">${data[i].meal} · ${data[i].date}</div>
          <div>Water Intake: ${data[i].water} ml</div>
          <div>Exercise Duration: ${data[i].duration} min</div>
          <div>Blood Sugar: ${data[i].sugar} mg/dl</div>
        </div>
        <div class="actions">
          <button class="edit" onclick="editEntry(${i})">&#9998;</button>
          <button class="delete" onclick="deleteEntry(${i})">&times;</button>
        </div>
      </div>
    `;
  }
}

addBtn.addEventListener("click", function () {
  if (editingIndex === -1) {
    // adding a brand new entry — stamp it with the current time
    const now = new Date();
    data.push({
      meal: mealInput.value,
      water: waterInput.value,
      duration: durationInput.value,
      sugar: sugarInput.value,
      date: now.toLocaleString(),
    });
  } else {
    // editing — update the values but keep the original date
    data[editingIndex].meal = mealInput.value;
    data[editingIndex].water = waterInput.value;
    data[editingIndex].duration = durationInput.value;
    data[editingIndex].sugar = sugarInput.value;

    editingIndex = -1;
    addBtn.textContent = "Submit"; // change the button label back
  }

  save();
  showData();

  waterInput.value = "";
  durationInput.value = "";
  sugarInput.value = "";
});

// remove one entry by its position
function deleteEntry(index) {
  data.splice(index, 1);
  save();
  showData();
}

// load an entry back into the form so you can change it
function editEntry(index) {
  const item = data[index];
  mealInput.value = item.meal;
  waterInput.value = item.water;
  durationInput.value = item.duration;
  sugarInput.value = item.sugar;

  editingIndex = index;
  addBtn.textContent = "Update"; // hint that Submit will now save changes
}

showData();