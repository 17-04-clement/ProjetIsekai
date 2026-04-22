// Définition des classes et de leurs armes associées
export const classesArmes = {
    guerrier: [
        { id: "epee", label: "Épée", icon : "⚔️" },
        { id: "hache", label: "Hache", icon : "🪓" },
        { id: "masse", label: "Masse", icon : "🔨" }
    ],
    tank: [
        { id: "bouclier", label: "Bouclier", icon : "🛡️" },
        { id: "masse", label: "Masse", icon : "🔨" },
        { id: "hache", label: "Hache", icon : "🪓" }
    ],
    archer: [
        { id: "arc", label: "Arc", icon : "🏹" },
        { id: "arbalete", label: "Arbalète", icon : "🎯" },
        { id: "javelot", label: "Javelot", icon : "🪃" }
    ],
    mage: [
        { id: "baton", label: "Bâton magique", icon : "✨" },
        { id: "sceptre", label: "Sceptre mystique", icon : "⚕️" },
        { id: "orbe", label: "Orbe de pouvoir", icon : "🔮" }
    ],
    voleur: [
        { id: "dague", label: "Dague", icon : "🗡️" },
        { id: "fouet", label: "Fouet", icon : "🪶" },
        { id: "couteau-lancer", label: "Couteau de lancer", icon : "🥷" }
    ],
    invocateur: [
        { id: "grimoire", label: "Grimoire", icon : "📖" },
        { id: "totem", label: "Totem", icon : "📚" },
        { id: "amulette", label: "Amulette de pouvoir", icon : "💎" }
    ],
    soigneur: [
        { id: "baton-soin", label: "Bâton de soin", icon : "💖" },
        { id: "talisman", label: "Talisman", icon : "🧿" },
        { id: "orbe-vie", label: "Orbe de vie", icon : "💠" }
    ],
    nain: [
        { id: "marteau-guerre", label: "Marteau de guerre", icon : "⚒️" },
        { id: "hache-deux-mains", label: "Hache à deux mains", icon : "🪓🪓" },
        { id: "piochon-enchante", label: "Piochon enchanté", icon : "⛏️" }
    ],
    fermier: [
        { id: "fourche-enchantee", label: "Fourche enchantée", icon : "🍴" },
        { id: "faux-magique", label: "Faux magique", icon : "🌾" },
        { id: "houlette-mystique", label: "Houlette mystique", icon : "🪄" }
    ]
};

export const emojisSexe = {
    masculin: [
        {id: "masculin", label: "Masculin", icon : "♂️"}
    ],
    feminin: [
        {id: "féminin", label: "Féminin", icon : "♀️"}
    ],
    nonbinaire: [
        {id: "non-binaire", label: "Non-binaire", icon : "⚧️"}
    ]
};

// Fonction pour mettre la première lettre en majuscule
export function strUcFirst(value) {
    // 1. On convertit la valeur en string (pour gérer les nombres comme l'âge)
    const string = String(value); 
    
    // 2. On vérifie si la chaîne n'est pas vide
    if (!string) return ""; 
    
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// Fonction pour transformer "adresse_magique" en "Adresse magique"
export const formatKey = (key) => {
    const cleanKey = key.replace(/_/g, ' '); // Remplace tous les _ par des espaces
    return strUcFirst(cleanKey);
};

export const getLabel = (key, value, formData) => {
    // 1. Gestion des ARMES (dépend de la classe)
    if (key === 'arme') {
        const classeSelectionnee = formData.classe;
        // On récupère la liste des armes pour cette classe spécifique
        const listeArmes = classesArmes[classeSelectionnee] || [];
        const armeTrouvee = listeArmes.find(a => a.id === value);
        return armeTrouvee ? armeTrouvee.label : strUcFirst(value);
    }

    // 2. Gestion du SEXE
    if (key === 'sexe') {
        const genre = emojisSexe[value];
        // On retourne le label du premier élément du tableau trouvé
        return (genre && genre[0]) ? genre[0].label : strUcFirst(value);
    }

    // 3. Gestion de la CLASSE
    if (key === 'classe') {
        // Les classes sont les clés de l'objet classesArmes
        return strUcFirst(value);
    }

    // 4. L'adresse magique ne doit pas être modifiée
    if (key === 'adresse_magique') {
        return value;
    }

    // Par défaut pour les autres champs (nom, prénom, age, histoire...)
    return strUcFirst(value);
};