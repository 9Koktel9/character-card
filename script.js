const stats = document.getElementById("stats");
const items = document.getElementById("items");
const statsButton = document.getElementById("stats-btn");
const itemsButton = document.getElementById("items-btn");

statsButton.onclick = function () {
  stats.hidden = false;
  items.hidden = true;
  statsButton.classList.add("active");
  itemsButton.classList.remove("active");
};

itemsButton.onclick = function () {
  stats.hidden = true;
  items.hidden = false;
  statsButton.classList.remove("active");
  itemsButton.classList.add("active");
};

const theme = document.getElementById("theme");
const names = { warrior: "Громила", mage: "Магистр", rogue: "Тень" };

theme.onchange = function () {
  document.getElementById("card").className = theme.value;
  document.getElementById("name").textContent = names[theme.value];
};

let xp = 0;

document.getElementById("complete").onclick = function () {
  xp += 10;
  document.getElementById("xp").textContent = xp;
};

const quest = document.getElementById("quest");

document.getElementById("notify").onclick = function () {
  quest.showModal();
};

document.getElementById("close").onclick = function () {
  quest.close();
};
