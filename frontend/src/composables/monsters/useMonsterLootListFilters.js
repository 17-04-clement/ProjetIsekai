// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { computed, ref } from 'vue';

// Déclaration de constantes.
const sortableFields = ['name', 'drop_chance', 'quantity_min', 'quantity_max'];
const numericFields = new Set(['drop_chance', 'quantity_min', 'quantity_max']);

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useMonsterLootListFilters(loots) {

    const recherche = ref('');
    const triPar = ref('');
    const ordreTri = ref('asc');

    function toggleSort(field) {

        if (!sortableFields.includes(field)) return;

        if (triPar.value === field) {
            ordreTri.value = ordreTri.value === 'asc' ? 'desc' : 'asc';
            return;
        }

        triPar.value = field;
        ordreTri.value = 'asc';
    };

    function resetFilters() {
        recherche.value = '';
        triPar.value = '';
        ordreTri.value = 'asc';
    };

    function sortIndicator(field) {
        if (triPar.value !== field) return '▲/▼';
        return ordreTri.value === 'asc' ? '▲' : '▼';
    };

    const filteredLoots = computed(() => {
        
        const search = recherche.value.trim().toLocaleLowerCase('fr');

        const matchingLoots = (loots.value || []).filter((loot) =>
            !search || [
                loot.name,
                loot.drop_chance
            ].some((value) => String(value ?? '').toLocaleLowerCase('fr').includes(search))
        );

        if (!triPar.value) return matchingLoots;

        const direction = ordreTri.value === 'desc' ? -1 : 1;

        return matchingLoots.sort((firstLoot, secondLoot) => {

            const firstValue = firstLoot[triPar.value];
            const secondValue = secondLoot[triPar.value];

            if (numericFields.has(triPar.value)) {
                return (Number(firstValue) - Number(secondValue)) * direction;
            }

            return String(firstValue ?? '').localeCompare(
                String(secondValue ?? ''),
                'fr',
                { sensitivity: 'base', numeric: true }
            ) * direction;
        });
    });

    return {
        recherche,
        triPar,
        ordreTri,
        filteredLoots,
        toggleSort,
        resetFilters,
        sortIndicator
    };
};
