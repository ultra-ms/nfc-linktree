const gifts = {
  "265": {
    note: "An Mama",
    audio: "./audio/mama.wav",
  },
  "384": {
    note: "An Papa",
    audio: "./audio/papa.wav",
  },
  "729": {
    note: "An Euch",
    audio: "./audio/paar.wav",
  },
};

const params = new URLSearchParams(window.location.search);
const gift = gifts[params.get("id") || ""];

if (gift) {
  document.title = gift.note;
  document.getElementById("note").textContent = gift.note;
  document.getElementById("audio").src = gift.audio;
  document.getElementById("gift").hidden = false;
}
