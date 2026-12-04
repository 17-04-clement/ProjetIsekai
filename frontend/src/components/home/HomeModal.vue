<script setup>

    // Importation des fonctionnalités nécessaires de Vue.js.
    import { ref } from 'vue';

    // Importation du routeur pour rediriger l'utilisateur après la vérification.
    import { useRouter } from 'vue-router';

    // Importation du composant de la base d'une modale.
    import BaseModal from '@/components/BaseModal.vue';
    import api from '@/services/api.js';
    import { getToken, useAuth } from '@/composables/auth/useAuth.js';

    const router = useRouter();
    const { logout } = useAuth();
    const isCheckingSession = ref(false);
    const sessionError = ref('');

    // Définition du/des propriété(s) reçue(s) par le composant
    defineProps({
        visible: Boolean
    });

    // Définition du/des événement(s) émis par le composant
    defineEmits(['close']);

    async function continueAsReturningUser() {

        sessionError.value = '';

        if (!getToken()) {
            await router.push({ name: 'login' });
            return;
        }

        isCheckingSession.value = true;

        try {
            await api.get('/me');
            await router.replace({ name: 'dashboard' });
        } catch (requestError) {
            if (requestError.response?.status === 401) {
                await logout();
                return;
            }

            sessionError.value = requestError.response?.data?.message
                || 'Impossible de vérifier votre session. Veuillez réessayer.';
        } finally {
            isCheckingSession.value = false;
        };
    };

</script>

<template>

    <BaseModal
        :visible="visible"
        title="Bonjour aventurier !"
        @close="$emit('close')"
    >

        <p>Êtes-vous déjà un aventurier aguerri ou un nouveau voyageur ?</p>

        <div class="buttons-home-container">

            <button
                type="button"
                title="Ancien aventurier"
                class="btn-aventure"
                :disabled="isCheckingSession"
                @click="continueAsReturningUser"
            >
                {{ isCheckingSession ? 'Vérification de votre session…' : 'Oui, je suis un aventurier aguerri !!!' }}
            </button>

            <router-link title="Nouveau aventurier" to="/register" class="btn-aventure">Non, je suis un nouveau voyageur !</router-link>

        </div>

        <p v-if="sessionError" class="session-error" role="alert">{{ sessionError }}</p>

    </BaseModal>

</template>

<style scoped>

    .btn-aventure {
        font-size: 18px;
        margin: 18px 0px 20px 0px;
        background: linear-gradient(90deg, #8e44ad, #3498db);
    }

    .btn-aventure:disabled {
        cursor: wait;
        opacity: 0.7;
    }

    .btn-aventure:hover:not(:disabled) {
        background: linear-gradient(90deg, #6118bb, #0094f7);
        transform: scale(1.05);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
    }

    .session-error {
        color: #ff8a8a;
    }

    .buttons-home-container {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    @media (max-width: 640px) {
        
        .btn-aventure {
            font-size: 14px;
            margin: 20px 0px 15px 0px;
            background: linear-gradient(90deg, #8e44ad, #3498db);
        }

    }

</style>
