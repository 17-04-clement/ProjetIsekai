// Imports des constantes du jeu Isekai
import { classesArmes, emojisSexe } from '@/constants/isekaiGame.js';

// Ré-export des constantes pour que les importeurs puissent y accéder via helpers.js
export { classesArmes, emojisSexe };

// Fonction pour mettre la première lettre en majuscule
export function strUcFirst(value) {
    // 1. On convertit la valeur en string (pour gérer les nombres comme l'âge)
    const string = String(value); 
    
    // 2. On vérifie si la chaîne n'est pas vide
    if (!string) return ""; 
    
    return string[0].toLocaleUpperCase() + string.slice(1);
}

// Fonction pour transformer "adresse_magique" en "Adresse magique"
export const formatKey = (key) => {
    return strUcFirst(
        key.replace(/_/g, ' ').toLowerCase()
    );
};

const handlers = {
    arme: (value, formData) => {
        const listeArmes = classesArmes[formData.classe] || [];
        return listeArmes.find(a => a.id === value)?.label || strUcFirst(value);
    },
    sexe: (value) => emojisSexe[value]?.label || strUcFirst(value),
    classe: (value) => strUcFirst(value),
    adresse_magique: (value) => value
};

export const getLabel = (key, value, formData) => {
    const handler = handlers[key];
    return handler ? handler(value, formData) : strUcFirst(value);
};

// Fonction d'affichage d'un format de Date
export const formatDate = (value) => {
    if (!value) return "";

    const date = new Date(value);
    
    return isNaN(date.getTime()) ? "" : date.toLocaleDateString('fr-FR');
};
