const messages = [
  "Are you sure?",
  "Really sure??",
  "Are you positive?",
  "POOP please...",
  "Just think about it darling",
  "Think of Khalid's face poop",
  "I'M DEVESTATED POOP",
  "HEY PRESS THAT YES BUTTON RIGHT NOWW",
  "you better not have made it this far",
  "PRESS YES PLEASEEEE"
];

let messageIndex = 0;

function handleNoClick() {
  const noButton = document.querySelector(".no-button");
  const yesButton = document.querySelector(".yes-button");

  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
  yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
  window.location.href = "yes_page.html";
}
