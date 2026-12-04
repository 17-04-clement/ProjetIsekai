// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { nextTick, watch } from 'vue';

// Importation du/des fonctionnalité(s) de Vue Router pour consulter la route actuelle et/ou gérer la navigation.
import { onBeforeRouteLeave, useRoute } from 'vue-router';

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useAdminTableScroll(scrollContainer, loading, returnRouteNames) {

    const route = useRoute();

    const storageKey = `admin-table-scroll:${route.name}`;
    const scrollTopKey = `${storageKey}:top`;
    const historyPositionKey = `${storageKey}:position`;
    const returnPathKey = `${storageKey}:return-path`;

    function clearSavedPosition() {
        sessionStorage.removeItem(scrollTopKey);
        sessionStorage.removeItem(historyPositionKey);
        sessionStorage.removeItem(returnPathKey);
    }

    onBeforeRouteLeave((to) => {

        if (!returnRouteNames.includes(to.name)) {
            clearSavedPosition();
            return;
        }

        if (!scrollContainer.value) {
            clearSavedPosition();
            return;
        }

        sessionStorage.setItem(scrollTopKey, String(scrollContainer.value.scrollTop));
        sessionStorage.setItem(historyPositionKey, String(window.history.state?.position ?? ''));
        sessionStorage.setItem(returnPathKey, to.fullPath);
    });

    watch(loading, async (isLoading) => {

        if (isLoading) return;

        const savedScrollTop = sessionStorage.getItem(scrollTopKey);

        if (savedScrollTop === null) return;

        const storedPosition = sessionStorage.getItem(historyPositionKey);
        const returnPath = sessionStorage.getItem(returnPathKey);
        const savedPosition = storedPosition === null || storedPosition === '' ? NaN : Number(storedPosition);
        const scrollTop = Number(savedScrollTop);
        const currentHistoryState = window.history.state ?? {};
        const returnedToSameHistoryEntry = Number.isFinite(savedPosition) && currentHistoryState.position === savedPosition;
        const returnedFromAllowedRoute = returnPath !== null && currentHistoryState.back === returnPath;

        if (!Number.isFinite(scrollTop) || (!returnedToSameHistoryEntry && !returnedFromAllowedRoute)) {
            clearSavedPosition();
            return;
        }

        await nextTick();

        if (scrollContainer.value) {
            scrollContainer.value.scrollTop = scrollTop;
        }

        clearSavedPosition();

    }, { flush: 'post' });
};
