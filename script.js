const stars = document.querySelector(".stars");
const garden = document.querySelector(".garden");
const falling = document.querySelector(".falling-petals");

// Membuat bintang
for (let i = 0; i < 90; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.innerHTML = "✦";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 75 + "%";
    star.style.fontSize = (Math.random() * 5 + 3) + "px";
    star.style.animationDelay = Math.random() * 3 + "s";

    stars.appendChild(star);
}

// Membuat bunga lily
const positions = [12, 32, 50, 70, 88];

positions.forEach((position, i) => {
    const flower = document.createElement("div");

    const height = [190, 130, 230, 155, 200][i];

    flower.className = "flower";
    flower.style.left = position + "%";
    flower.style.setProperty("--height", height + "px");
    flower.style.animationDelay = i * 0.5 + "s";

    flower.innerHTML = `
        <div class="stem">
            <div class="leaf left"
                 style="--leaf-bottom: 40px"></div>

            <div class="leaf right"
                 style="--leaf-bottom: 90px"></div>
        </div>

        <div class="lily">
            <div class="petal"></div>
            <div class="petal"></div>
            <div class="petal"></div>
            <div class="petal"></div>
            <div class="petal"></div>
            <div class="petal"></div>
            <div class="center"></div>
        </div>
    `;

    garden.appendChild(flower);
});

// Kelopak bunga berjatuhan
for (let i = 0; i < 20; i++) {
    const petal = document.createElement("span");

    petal.className = "falling";
    petal.innerHTML = "✿";
    petal.style.left = Math.random() * 100 + "%";
    petal.style.fontSize = (Math.random() * 12 + 8) + "px";
    petal.style.animationDuration = (Math.random() * 8 + 6) + "s";
    petal.style.animationDelay = Math.random() * 10 + "s";

    falling.appendChild(petal);
}
