import { computed, ref } from 'vue';

function normalizeGender(value) {
    return String(value ?? '')
        .trim()
        .toLocaleLowerCase('fr')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[\s_-]/g, '');
}

export function useUserListFilters(users) {

    const recherche = ref('');
    const filtreGenre = ref('');
    const filtreRole = ref('');
    const triPar = ref('');
    const ordreTri = ref('asc');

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
