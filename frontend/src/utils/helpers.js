// Import des constantes du jeu Isekai
import { classesArmes, emojisGenre } from '@/constants/isekaiGame.js';

// Convertit une valeur en texte et met sa première lettre en majuscule.
export function strUcFirst(value) {

    if (value === null || value === undefined) return "";

    const string = String(value);

    if (!string) return "";
    
    return string[0].toLocaleUpperCase() + string.slice(1);
}

// Transforme une clé technique comme "adresse_magique" en texte lisible.
export const formatKey = (key) => {

    if (key === null || key === undefined) return "";

    return strUcFirst(
        String(key).replace(/_/g, ' ').toLowerCase()
    );
};

const handlers = {

    arme: (value, formData) => {

        const listeArmes = classesArmes[formData?.classe] || [];

        return listeArmes.find(a => a.id === value)?.label || strUcFirst(value);
    },

    genre: (value) => {

        const genderKey = { 'féminin': 'feminin', 'non-binaire': 'nonbinaire' }[value] || value;

        return emojisGenre[genderKey]?.label || strUcFirst(value);
    },

    classe: (value) => strUcFirst(value),

    adresse_magique: (value) => value ?? ""
};

// Retourne le libellé adapté au type de donnée reçu.
export const getLabel = (key, value, formData) => {

    const handler = handlers[key];

    return handler ? handler(value, formData) : strUcFirst(value);
};

// Convertit une date en format local français, ou retourne une chaîne vide si elle est invalide.
export const formatDate = (value) => {

    if (!value) return "";

    if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {

        const [year, month, day] = value.split('-').map(Number);

        return new Date(year, month - 1, day).toLocaleDateString('fr-FR');
    }

    const date = new Date(value);
    
    return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString('fr-FR');
};

export function normalizeInventory(inventory, type) {

    return inventory.map(item => {

        if (type === 'user') {

            return {
                item_id: item.item_id,
                name: item.name,
                image_url: item.image_url,
                quantity: item.quantity,
                price: null,
                originalItem: item
            };
        }

        if (type === 'shop') {

            return {
                item_id: item.item_id,
                name: item.name,
                image_url: item.image_url,
                quantity: null,
                price: item.price,
                originalItem: item
            };
        }

    });
};
