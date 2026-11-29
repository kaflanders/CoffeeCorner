function joinClub() {

  let name = document.getElementById("name").value;

  document.getElementById("message").textContent =
    "Welcome to Coffee Corner, " + name + "!";
}
function darkMode() {
  document.body.classList.toggle("dark");
}
const facts = [
  "Coffee is a fruit.",
  "Brazil produces the most coffee.",
  "Espresso has less caffeine per serving than drip coffee."
];

function coffeeFact() {

  const random =
    Math.floor(Math.random() * facts.length);

  document.getElementById("fact").textContent =
    facts[random];
}
