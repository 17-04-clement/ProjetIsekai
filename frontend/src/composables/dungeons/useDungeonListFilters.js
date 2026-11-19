// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { computed, ref, watch } from 'vue';

// Déclaration de constante.
const sortableFields = ['id', 'name', 'required_level', 'created_at'];

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useDungeonListFilters(dungeons, route, router) {

    const recherche = ref('');
    const filtreActive = ref('');
    const triPar = ref('');
    const ordreTri = ref('asc');

    function readQueryValue(value) {
        return Array.isArray(value) ? value[0] : value;
    }

    function restoreFiltersFromQuery(query) {

        recherche.value = readQueryValue(query.q) || '';

        filtreActive.value = ['true', 'false'].includes(readQueryValue(query.active)) ? readQueryValue(query.active) === 'true' : '';

        const sortField = readQueryValue(query.sort);

        triPar.value = sortableFields.includes(sortField) ? sortField : '';

        ordreTri.value = readQueryValue(query.order) === 'desc' ? 'desc' : 'asc';
    }

    watch(
        () => route.query,
        restoreFiltersFromQuery,
        { immediate: true }
    );

    watch(
        [recherche, filtreActive, triPar, ordreTri],
        () => {

            const query = { ...route.query };

            delete query.q;
            delete query.active;
            delete query.sort;
            delete query.order;

            if (recherche.value) query.q = recherche.value;

            if (typeof filtreActive.value === 'boolean') query.active = String(filtreActive.value);

            if (triPar.value) {
                query.sort = triPar.value;
                query.order = ordreTri.value;
            }

            if (JSON.stringify(query) !== JSON.stringify(route.query)) {
                router.replace({ query });
            }
        },
        { flush: 'post' }
    );

    function toggleSort(field) {

        if (triPar.value === field) {
            ordreTri.value = ordreTri.value === 'asc' ? 'desc' : 'asc';
            return;
        }

        triPar.value = field;
        ordreTri.value = 'asc';
    }

    function resetFilters() {
        recherche.value = '';
        filtreActive.value = '';
        triPar.value = '';
        ordreTri.value = 'asc';
    }

    function sortIndicator(field) {
        if (triPar.value !== field) return '▲/▼';
        return ordreTri.value === 'asc' ? '▲' : '▼';
    }

    const filteredDungeons = computed(() => {

        const search = recherche.value.trim().toLocaleLowerCase('fr');

        const matchingDungeons = (dungeons.value || []).filter((dungeon) => {
            
            const matchesSearch = !search || [dungeon.name].some((value) => String(value ?? '').toLocaleLowerCase('fr').includes(search));

            const matchesActive = filtreActive.value === '' || dungeon.is_active === filtreActive.value;

            return matchesSearch && matchesActive;
        });

        if (!triPar.value) {
            return matchingDungeons;
        }

        const direction = ordreTri.value === 'desc' ? -1 : 1;

        return matchingDungeons.sort((firstDungeon, secondDungeon) => {

            if (triPar.value === 'created_at') {

                const firstDate = new Date(firstDungeon.created_at).getTime();
                const secondDate = new Date(secondDungeon.created_at).getTime();

                const firstDateInvalid = Number.isNaN(firstDate);
                const secondDateInvalid = Number.isNaN(secondDate);

                if (firstDateInvalid || secondDateInvalid) {

                    if (firstDateInvalid && secondDateInvalid) return 0;

                    return firstDateInvalid ? 1 : -1;
                }

                return (firstDate - secondDate) * direction;
            }

            const firstValue = String(firstDungeon[triPar.value] ?? '');
            const secondValue = String(secondDungeon[triPar.value] ?? '');
            const comparison = firstValue.localeCompare(secondValue, 'fr', {
                sensitivity: 'base',
                numeric: true
            });

            if (triPar.value === 'lastname' && comparison === 0) {
                return String(firstDungeon.name ?? '').localeCompare(
                    String(secondDungeon.name ?? ''),
                    'fr',
                    { sensitivity: 'base', numeric: true }
                ) * direction;
            }

            return comparison * direction;
        });
    });

    return {
        recherche,
        filtreActive,
        triPar,
        ordreTri,
        filteredDungeons,
        toggleSort,
        resetFilters,
        sortIndicator
    };
};
