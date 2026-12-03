const cardBackData = {
  image: "imgs/card_back.png",
  alt: "Ornate Elemental Nebula Card Back"
};

// 2. Array of card objects (only the fronts change)
const cards = [
  {
    type: "Creature",
    frontImage: "imgs/creature.png",
    alt: "Emeraldscale Behemoth Creature Card",
    featured: false
  },
  {
    type: "Instant",
    frontImage: "imgs/instant.png",
    alt: "Instant Card",
    featured: false
  },
  {
    type: "Sorcery",
    frontImage: "imgs/sorcery.png",
    alt: "Sorcery Card",
    featured: false
  },
  {
    type: "Enchantment",
    frontImage: "imgs/enchantment.png",
    alt: "Enchantment Card",
    featured: true
  },
  {
    type: "Artifact",
    frontImage: "imgs/artifact.png",
    alt: "Artifact Card",
    featured: false
  },
  {
    type: "Planeswalker",
    frontImage: "imgs/planeswalker.png",
    alt: "Planeswalker Card",
    featured: false
  }
];

const sidebar = document.getElementById("sidebar");
const card = document.getElementById("mtg-card");
const cardInner = document.getElementById("flip-card-inner");

const cardFrontdiv = document.createElement("div");
cardFrontdiv.classList.add("flip-card-front");

const frontIMG = document.createElement("img");
frontIMG.src = cards[0].frontImage;
frontIMG.alt = cards[0].alt;

cardFrontdiv.appendChild(frontIMG);
cardInner.appendChild(cardFrontdiv);

const cardBackdiv = document.createElement("div");
cardBackdiv.classList.add("flip-card-back");

const cardBackIMG = document.createElement("img");
cardBackIMG.src = cardBackData.image;
cardBackIMG.alt = cardBackData.alt;

cardBackdiv.appendChild(cardBackIMG);
cardInner.appendChild(cardBackdiv);

card.addEventListener("click", () => {
    card.classList.toggle("is-flipped");
});

cards.forEach((item, index) => {
    const button = document.createElement("button");
    button.textContent = item.type;
    button.classList.add("type-btn");

    if (item.featured) {
        button.classList.add("featured");
    }

    if (index === 0) {
        button.classList.add("active")
    }

    button.addEventListener("click", () => {
        document.querySelectorAll(".type-btn").forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        if (card.classList.contains("is-flipped")) {
          card.classList.remove("is-flipped");
          setTimeout(() => {
            frontIMG.src = item.frontImage;
            frontIMG.alt = item.alt;
          }, 250);

        } else{
            frontIMG.src = item.frontImage;
            frontIMG.alt = item.alt
        }
    });

    sidebar.appendChild(button);
});