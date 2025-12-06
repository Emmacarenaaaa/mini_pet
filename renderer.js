class Animal {
    constructor() {
        this.faim = 50;
        this.bonheur = 70;
        this.energie = 30;
        this.proprete = 40;
    }

    dormir() {
        this.energie = Math.min(100, this.energie + 20);
        this.faim = Math.max(0, this.faim - 5); // Dormir donne faim (baisse la satiété)
    }

    seLaver() {
        this.proprete = Math.min(100, this.proprete + 20);
        this.bonheur = Math.max(0, this.bonheur - 5); // Pas toujours fun de se laver
    }

    manger() {
        if (this.faim < 100) {
            this.faim = Math.min(100, this.faim + 20);
            this.bonheur = Math.min(100, this.bonheur + 5);
        } else {
            alert("Pas faim !");
        }
    }

    jouer() {
        if (this.energie > 15) {
            this.bonheur = Math.min(100, this.bonheur + 10);
            this.energie = Math.max(0, this.energie - 15);
            this.faim = Math.max(0, this.faim - 10); // Jouer donne faim (baisse la satiété)
            this.proprete = Math.max(0, this.proprete - 10);
        } else {
            alert("Trop fatigué !");
        }
    }

    majAffichage() {
        // Faim
        document.getElementById('faimBarre').style.width = this.faim + '%';
        document.getElementById('faimLabel').textContent = `Faim: ${this.faim}`;

        // Bonheur
        document.getElementById('bonheurBarre').style.width = this.bonheur + '%';
        document.getElementById('bonheurLabel').textContent = `Bonheur: ${this.bonheur}`;

        // Energie
        document.getElementById('energieBarre').style.width = this.energie + '%';
        document.getElementById('energieLabel').textContent = `Energie: ${this.energie}`;

        // Proprete
        document.getElementById('propreteBarre').style.width = this.proprete + '%';
        document.getElementById('propreteLabel').textContent = `Propreté: ${this.proprete}`;
    }
}

const tamara = new Animal();

// Initialisation de l'affichage
tamara.majAffichage();

// Boutons
document.getElementById('mangerBtn').onclick = () => { tamara.manger(); tamara.majAffichage(); };
document.getElementById('jouerBtn').onclick = () => { tamara.jouer(); tamara.majAffichage(); };
document.getElementById('dormirBtn').onclick = () => { tamara.dormir(); tamara.majAffichage(); };
document.getElementById('laverBtn').onclick = () => { tamara.seLaver(); tamara.majAffichage(); };

// Gestion de l'écran de démarrage
const startBtn = document.getElementById('startBtn');
const nameScreen = document.getElementById('name-screen');
const gameScreen = document.getElementById('game-screen');
const gameTitle = document.getElementById('gameTitle');
const nameInput = document.getElementById('petNameInput');

startBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (name) {
        gameTitle.textContent = name + " !";
        nameScreen.style.display = 'none';
        gameScreen.style.display = 'flex';
    } else {
        alert("Choisis un nom pour ton animal !");
    }
});
