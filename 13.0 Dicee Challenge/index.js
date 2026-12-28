const randomNumber1 = Math.floor(Math.random() * 6) + 1;
console.log(randomNumber1);

const image1 = document.querySelector(".img1");
image1.setAttribute("src", `images/dice${randomNumber1}.png`);
image1.setAttribute("alt", `Player 1 rolled ${randomNumber1}`);

const randomNumber2 = Math.floor(Math.random() * 6) + 1;
console.log(randomNumber2);

const image2 = document.querySelector(".img2");
image2.setAttribute("src", `images/dice${randomNumber2}.png`);
image2.setAttribute("alt", `Player 2 rolled ${randomNumber2}`);

const title = document.querySelector("h1");

if (randomNumber1 > randomNumber2) {
  title.innerHTML = "🚩 Player 1 Wins!";
} else if (randomNumber2 > randomNumber1) {
  title.innerHTML = "Player 2 Wins! 🚩";
} else {
  title.innerHTML = "Draw!";
}
