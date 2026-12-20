//Simulateur de combat

/*async permet de dire que la fonction est asynchrone
et peut utiliser await pour pauser certaines actions*/
async function lancerCombat() {
  let hero = {
    nom: "Sonic",
    PV: 100,
    attaquer: 5,
    precision: 0.7,
    chanceCritique: 0.3,
  };

  let adversaire = {
    nom: "Dr. Eggman",
    PV: 85,
    attaquer: 10,
    precision: 0.4,
    chanceCritique: 0.6,
  };

  //coupCritique = 1 par défaut
  function attaque(combattant1, combattant2, coupCritique = 1) {
    combattant2.PV -= combattant1.attaquer * coupCritique;
  }

  function precision() {
    return Math.random();
  }

  let tour = 1;
  const suiviCombat = document.getElementById("suivi"); //Le texte au centre du combat
  const sonic = document.querySelector(".image_sonic");
  const eggman = document.querySelector(".image_eggman");
  const vie_sonic = document.querySelector(".vieSonic");
  const vie_eggman = document.querySelector(".vieEggman");
  const boutonStart = document.querySelector(".lancer");
  boutonStart.classList.add("remove"); //Pour ne pas lancer plein de combats en même temps
  while (hero.PV > 0 && adversaire.PV > 0) {
    suiviCombat.innerHTML = `Tour n°${tour} : ${hero.nom} = ${hero.PV} contre ${adversaire.nom} = ${adversaire.PV}`;
    vie_sonic.innerHTML = `Vie : ${hero.PV}`;
    vie_eggman.innerHTML = `Vie : ${adversaire.PV}`;

    await sleep(1500); //Pauses de 1500ms => 1.5s
    suiviCombat.innerHTML = `${hero.nom} attaque !`;
    sonic.classList.add("attaqueSonic");

    if (hero.precision > precision()) {
      if (hero.chanceCritique > precision()) {
        attaque(hero, adversaire, 2);
        suiviCombat.innerHTML = `Coup critique !`;
        await sleep(1500);
        //Modification des classes pour les animations
        sonic.classList.remove("attaqueSonic");
        eggman.classList.add("degatsEggman");
        suiviCombat.innerHTML = `Il touche ${adversaire.nom} et lui inflige ${hero.attaquer * 2} dégats`;
        vie_eggman.innerHTML = `Vie : ${adversaire.PV}`;
        await sleep(1500);
        eggman.classList.remove("degatsEggman");
      } else {
        //Sinon il attaque normalement
        attaque(hero, adversaire);
        await sleep(1500);
        sonic.classList.remove("attaqueSonic");
        eggman.classList.add("degatsEggman");
        suiviCombat.innerHTML = `Il touche ${adversaire.nom} et lui inflige ${hero.attaquer} dégats`;
        vie_eggman.innerHTML = `Vie : ${adversaire.PV}`;
        await sleep(1500);
        eggman.classList.remove("degatsEggman");
      }

      if (adversaire.PV <= 0) {
        suiviCombat.innerHTML = `${hero.nom} est le vainqueur du combat, avec ${hero.PV} PV restants !`;
        break;
      }
      //Vice-versa
    } else {
      await sleep(1500);
      sonic.classList.remove("attaqueSonic");
      eggman.classList.add("esquiveEggman");
      suiviCombat.innerHTML = `${adversaire.nom} esquive !`;
      await sleep(1500);
      eggman.classList.remove("esquiveEggman");
    }

    suiviCombat.innerHTML = `${adversaire.nom} attaque !`;
    eggman.classList.add("attaqueEggman");

    if (adversaire.precision > precision()) {
      if (adversaire.chanceCritique > precision()) {
        attaque(adversaire, hero, 2);
        suiviCombat.innerHTML = `Coup critique !`;
        await sleep(1500);
        eggman.classList.remove("attaqueEggman");
        sonic.classList.add("degatsSonic");
        suiviCombat.innerHTML = `Il touche ${hero.nom} et lui inflige ${adversaire.attaquer * 2} dégats`;
        vie_sonic.innerHTML = `Vie : ${hero.PV}`;
        await sleep(1500);
        sonic.classList.remove("degatsSonic");
      } else {
        attaque(adversaire, hero);
        await sleep(1500);
        eggman.classList.remove("attaqueEggman");
        sonic.classList.add("degatsSonic");
        suiviCombat.innerHTML = `Il touche ${hero.nom} et lui inflige ${adversaire.attaquer} dégats`;
        vie_sonic.innerHTML = `Vie : ${hero.PV}`;
        await sleep(1500);
        sonic.classList.remove("degatsSonic");
      }

      if (hero.PV <= 0) {
        suiviCombat.innerHTML = `${adversaire.nom} est le vainqueur du combat, avec ${adversaire.PV} PV restants !`;
        break;
      }
    } else {
      await sleep(1500);
      eggman.classList.remove("attaqueEggman");
      sonic.classList.add("esquiveSonic");
      suiviCombat.innerHTML = `${hero.nom} esquive !`;
      await sleep(1500);
      sonic.classList.remove("esquiveSonic");
    }
    tour++; //Compteur de tour pour l'affichage
  }
  //Réafficher le bouton pour rejouer
  boutonStart.innerHTML = "Rejouer ?";
  boutonStart.classList.remove("remove");
}

/*Permet de faire une pause dans le programme
--> recherche sur Stack Overflow*/
async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

//Dark / light mode
const alterneTheme = document.getElementById("theme");
const alterneImage = document.getElementsByClassName("lune");
const alterneMenu = document.getElementsByClassName("hamburger");

function changerTheme(dark) {
  /*Ajoute, si true, ou retire, si false, la classe dark
  selon le booléen dark*/
  document.body.classList.toggle("dark", dark);
  /*Alterne les images du menu et du jour / nuit selon l'état
  actuel de dark*/
  if (dark) {
    alterneImage[0].src = "Images/ring-spin.gif";
    alterneMenu[0].src = "Images/Hamburger_icon_inverted.png";
  } else {
    alterneImage[0].src = "Images/lune.webp";
    alterneMenu[0].src = "Images/Hamburger_icon.svg.webp";
  }
}

alterneTheme.addEventListener("click", function () {
  /*On regarde si le body des pages contient déjà la classe dark.
  Si oui, la valeur dark vaut false, sinon elle vaut true car
  elle sera ensuite en paramètre de changerTheme pour alterner
  l'utilisation de la classe dans le body*/
  const dark = !document.body.classList.contains("dark");
  changerTheme(dark);
});

//Menu
const menu_button = document.getElementById("menu_button");
const menu = document.getElementsByClassName("menu");
const header = document.getElementsByClassName("top");
/*Cliquer le bouton du menu permet d'ajouter les classes
d'animations pour le menu et les boutons*/
menu_button.addEventListener("click", function () {
  menu[0].classList.toggle("open");
  header[0].classList.toggle("decaler");
});
