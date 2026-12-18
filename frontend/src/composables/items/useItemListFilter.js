// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { computed, ref, watch } from 'vue';

// Déclaration de constante.
const sortableFields = ['slug', 'name', 'type', 'sell_price', 'created_at'];

// Déclaration de la/des variable(s) réactives utilisée(s) dans le composable.
export function useItemListFilter(items, route, router) {

    const recherche = ref('');
    const triPar = ref('');
    const ordreTri = ref('asc');

    function readQueryValue(value) {
        return Array.isArray(value) ? value[0] : value;
    };

    function restoreFiltersFromQuery(query) {

        recherche.value = readQueryValue(query.q) || '';

        const sortField = readQueryValue(query.sort);
    
        triPar.value = sortableFields.includes(sortField) ? sortField : '';

        ordreTri.value = readQueryValue(query.order) === 'desc' ? 'desc' : 'asc';
    };

    watch(
        () => route.query,
        restoreFiltersFromQuery,
        { immediate: true }
    );

    watch(
        [recherche, triPar, ordreTri],
        () => {

            const query = { ...route.query };

            delete query.q;
            delete query.sort;
            delete query.order;

            if (recherche.value) query.q = recherche.value;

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

    const filteredItems = computed(() => {

        const search = recherche.value.trim().toLocaleLowerCase('fr');

        const matchingItems = (items.value || []).filter((item) =>
            !search || [item.slug, item.name].some((value) => String(value ?? '').toLocaleLowerCase('fr').includes(search))
        );

        if (!triPar.value) return matchingItems;

        const direction = ordreTri.value === 'desc' ? -1 : 1;

        return matchingItems.sort((firstItem, secondItem) => {

            if (triPar.value === 'created_at') {

                const firstDate = new Date(firstItem.created_at).getTime();
                const secondDate = new Date(secondItem.created_at).getTime();
                const firstDateInvalid = Number.isNaN(firstDate);
                const secondDateInvalid = Number.isNaN(secondDate);

                if (firstDateInvalid || secondDateInvalid) {
                    if (firstDateInvalid && secondDateInvalid) return 0;
                    return firstDateInvalid ? 1 : -1;
                }

                return (firstDate - secondDate) * direction;
            }

            return String(firstItem[triPar.value] ?? '').localeCompare(
                String(secondItem[triPar.value] ?? ''),
                'fr',
                { sensitivity: 'base', numeric: true }
            ) * direction;
        });
    });

    return {
        recherche,
        triPar,
        ordreTri,
        filteredItems,
        toggleSort,
        resetFilters,
        sortIndicator
    };
};
