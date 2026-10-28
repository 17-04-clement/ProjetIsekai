import { computed, ref, watch } from 'vue';

const sortableFields = ['lastname', 'firstname', 'email', 'created_at'];

function normalizeGender(value) {
    return String(value ?? '')
        .trim()
        .toLocaleLowerCase('fr')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[\s_-]/g, '');
}

export function useUserListFilters(users, route, router) {

    const recherche = ref('');
    const filtreGenre = ref('');
    const filtreRole = ref('');
    const triPar = ref('');
    const ordreTri = ref('asc');

    function readQueryValue(value) {
        return Array.isArray(value) ? value[0] : value;
    }

    function restoreFiltersFromQuery(query) {
        recherche.value = readQueryValue(query.q) || '';
        const gender = readQueryValue(query.gender);
        filtreGenre.value = ['masculin', 'feminin', 'nonbinaire'].includes(gender) ? gender : '';

        const role = readQueryValue(query.role);
        filtreRole.value = ['user', 'admin'].includes(role) ? role : '';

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
        [recherche, filtreGenre, filtreRole, triPar, ordreTri],
        () => {
            const query = { ...route.query };

            delete query.q;
            delete query.gender;
            delete query.role;
            delete query.sort;
            delete query.order;

            if (recherche.value) query.q = recherche.value;
            if (filtreGenre.value) query.gender = filtreGenre.value;
            if (filtreRole.value) query.role = filtreRole.value;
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
        filtreGenre.value = '';
        filtreRole.value = '';
        triPar.value = '';
        ordreTri.value = 'asc';
    }

    function sortIndicator(field) {
        if (triPar.value !== field) return '▲/▼';
        return ordreTri.value === 'asc' ? '▲' : '▼';
    }

    const filteredUsers = computed(() => {

        const search = recherche.value.trim().toLocaleLowerCase('fr');

        const matchingUsers = (users.value || []).filter((user) => {

            const matchesSearch = !search || [user.lastname, user.firstname, user.email].some((value) => String(value ?? '').toLocaleLowerCase('fr').includes(search));
            
            const matchesGender = !filtreGenre.value || normalizeGender(user.gender) === normalizeGender(filtreGenre.value);
            
            const matchesRole = !filtreRole.value || user.role === filtreRole.value;

            return matchesSearch && matchesGender && matchesRole;
        });

        if (!triPar.value) {
            return matchingUsers;
        }

        const direction = ordreTri.value === 'desc' ? -1 : 1;

        return matchingUsers.sort((firstUser, secondUser) => {
            if (triPar.value === 'created_at') {
                const firstDate = new Date(firstUser.created_at).getTime();
                const secondDate = new Date(secondUser.created_at).getTime();
                const firstDateInvalid = Number.isNaN(firstDate);
                const secondDateInvalid = Number.isNaN(secondDate);

                if (firstDateInvalid || secondDateInvalid) {
                    if (firstDateInvalid && secondDateInvalid) return 0;
                    return firstDateInvalid ? 1 : -1;
                }

                return (firstDate - secondDate) * direction;
            }

            const firstValue = String(firstUser[triPar.value] ?? '');
            const secondValue = String(secondUser[triPar.value] ?? '');
            const comparison = firstValue.localeCompare(secondValue, 'fr', {
                sensitivity: 'base',
                numeric: true
            });

            if (triPar.value === 'lastname' && comparison === 0) {
                return String(firstUser.firstname ?? '').localeCompare(
                    String(secondUser.firstname ?? ''),
                    'fr',
                    { sensitivity: 'base', numeric: true }
                ) * direction;
            }

            return comparison * direction;
        });
    });

    return {
        recherche,
        filtreGenre,
        filtreRole,
        triPar,
        ordreTri,
        filteredUsers,
        toggleSort,
        resetFilters,
        sortIndicator
    };
}
