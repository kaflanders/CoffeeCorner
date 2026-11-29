function joinClub() {

  let name = document.getElementById("name").value;

  document.getElementById("message").textContent =
    "Welcome to Coffee Corner, " + name + "!";
}
function darkMode() {
  document.body.classList.toggle("dark");
}
