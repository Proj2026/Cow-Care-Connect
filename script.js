let points = 0;

// GPS
navigator.geolocation.getCurrentPosition(
  function(pos) {
    document.getElementById("lat").innerText =
      pos.coords.latitude.toFixed(5);
    document.getElementById("lon").innerText =
      pos.coords.longitude.toFixed(5);
  }
);

function submitReport() {
  points += 10;
  document.getElementById("points").innerText =
    "Eco Points: " + points;

  document.getElementById("message").innerText =
    "Great job! You earned 10 Eco Points 🌱🐄";
}

