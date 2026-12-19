//Simulateur de combat

let hero = {
  nom: "Sonic",
  PV: 100,
  attaquer: 5,
  precision: 0.7,
};

let adversaire = {
  nom: "Dr. Eggman",
  PV: 86,
  attaquer: 10,
  precision: 0.4,
};

function attaque(combattant1, combattant2) {
  combattant2.PV -= combattant1.attaquer;
}

function precision() {
  return Math.random();
}

let tour = 1;
while (hero.PV > 0 && adversaire.PV > 0) {
  if (hero.precision > precision()) {
    attaque(hero, adversaire);
  }
  if (adversaire.precision > precision()) {
    attaque(adversaire, hero);
  }
  console.log(
    `Tour n°${tour} : ${hero.nom} = ${hero.PV} contre ${adversaire.nom} = ${adversaire.PV}`,
  );
  tour++;
}

if (hero.PV <= 0 && adversaire.PV <= 0) {
  console.log(`Match nul : ils se sont portés d'un coup fatal commun.`);
} else if (hero.PV <= 0) {
  console.log(
    `${adversaire.nom} est le vainqueur du combat, avec ${adversaire.PV} PV restants !`,
  );
} else if (adversaire.PV <= 0) {
  console.log(
    `${hero.nom} est le vainqueur du combat, avec ${hero.PV} PV restants !`,
  );
}

const alterneTheme = document.getElementById("theme");
const alterneImage = document.getElementsByClassName("lune");
const alterneMenu = document.getElementsByClassName("hamburger");

//Dark / light mode
function changerTheme(dark) {
  document.body.classList.toggle("dark", dark);
  if (dark) {
    alterneImage[0].src = "Images/ring-spin.gif";
    alterneMenu[0].src = "Images/Hamburger_icon_inverted.png";
  } else {
    alterneImage[0].src = "Images/lune.webp";
    alterneMenu[0].src = "Images/Hamburger_icon.svg.webp";
  }
}

alterneTheme.addEventListener("click", function () {
  const dark = !document.body.classList.contains("dark");
  changerTheme(dark);
});

//Menu
const menu_button = document.getElementById("menu_button");
const menu = document.getElementsByClassName("menu");
const header = document.getElementsByClassName("top");
menu_button.addEventListener("click", function () {
  menu[0].classList.toggle("open");
  header[0].classList.toggle("decaler");
});
