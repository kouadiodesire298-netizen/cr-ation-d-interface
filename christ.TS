interface jeu{
    nomDuJeu:string;
    nombreDeBilles:number;
    nombredebillesparpersonne:number;
}

interface bille{
    couleurBille:string;
    formeBille:string;
}

interface joueur{
    nomJoueur:string;
    nombreDeBilles:number;
}

interface statistiquesdunePartie{
    nombreDeJoueur:number;
    nombreDeBilleParPersonne:number;
    nombreDeBilleAmiSer:number;
    nombreDeBilleGagneParJoueur:number;
    nombreDeBilleGagneParUnJoueur:number;
}