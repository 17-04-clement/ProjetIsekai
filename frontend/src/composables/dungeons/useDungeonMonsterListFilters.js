// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { computed, ref } from 'vue';

// Déclaration de constante.
const sortableFields = ['name', 'position'];
const numericFields = new Set(['position']);

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useDungeonMonsterListFilters(monsters) {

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
    }

    function resetFilters() {
        recherche.value = '';
        triPar.value = '';
        ordreTri.value = 'asc';
    }

    function sortIndicator(field) {
        if (triPar.value !== field) return '▲/▼';
        return ordreTri.value === 'asc' ? '▲' : '▼';
    }

    const filteredMonsters = computed(() => {
        
        const search = recherche.value.trim().toLocaleLowerCase('fr');

        const matchingMonsters = (monsters.value || []).filter((monster) =>
            !search || [
                monster.name,
                monster.position
            ].some((value) => String(value ?? '').toLocaleLowerCase('fr').includes(search))
        );

        if (!triPar.value) return matchingMonsters;

        const direction = ordreTri.value === 'desc' ? -1 : 1;

        return matchingMonsters.sort((firstMonster, secondMonster) => {

            const firstValue = firstMonster[triPar.value];
            const secondValue = secondMonster[triPar.value];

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
        filteredMonsters,
        toggleSort,
        resetFilters,
        sortIndicator
    };
};
