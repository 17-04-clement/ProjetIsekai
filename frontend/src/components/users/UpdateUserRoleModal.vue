<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { computed, ref, watch } from 'vue';

    // Importation du/des composable(s) pour le composant.
    import { useAdminUpdateUserRole } from '@/composables/users/useAdminUpdateUserRole.js';
    
    // Importation du composant de la base d'une modale.
    import BaseModal from '@/components/BaseModal.vue';

    // Définition du/des propriété(s) reçue(s) par le composant
    const props = defineProps({
        visible: Boolean,
        userId: Number,
        userCurrentRole: String,
        userFirstName: String,
        userLastName: String
    });

    // Définition du/des événement(s) émis par le composant
    const emit = defineEmits(['close']);

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        handleUpdateUserRole,
        isLoading,
        error
    } = useAdminUpdateUserRole();

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const selectedRole = ref('user');

    // Déclaration de la/des propriété(s) calculée(s)
    const otherRole = computed(() => props.userCurrentRole === 'admin' ? 'user' : 'admin');

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    const handleConfirmUpdateUserRole = async (userId) => {
        const success = await handleUpdateUserRole(userId, selectedRole.value);

        if (success) {
            emit('close');
        }
    };

    // Déclaration de l'/des observateur(s) pour le composant.
    watch(() => props.userCurrentRole, 
        (newRole) => {
            selectedRole.value = newRole === 'admin' ? 'user' : 'admin';
        },
        { immediate: true }
    );

</script>

<template>

    <BaseModal
        :visible="visible"
        title="Bonjour aventurier admin !"
        @close="$emit('close')"
    >

        <div class="role-modal-content">

            <div>
                    
                <p class="update-text">Changer le rôle de l'aventurier : {{ props.userLastName }} {{ props.userFirstName }}</p>

            </div>

            <div class="role-summary">

                <span class="label">Rôle actuel :</span>

                <span class="badge current-role">{{ userCurrentRole }}</span>

            </div>

            <div class="role-select-container">

                <label for="role-select" class="field-label">Nouveau rôle proposé</label>

                <select id="role-select" v-model="selectedRole" class="role-select">

                    <option :value="otherRole">{{ otherRole }}</option>

                </select>
                
            </div>

            <p v-if="error" class="error-message">{{ error }}</p>

            <div class="buttons-modal-container">  

                <button title="Oui" class="confirm-modal" @click="handleConfirmUpdateUserRole(userId)" :disabled="isLoading">
                    {{ isLoading ? 'Mise à jour...' : 'Confirmer' }}
                </button>

                <button title="Non" class="cancel-modal" @click="$emit('close')">
                    Annuler
                </button>

            </div>

        </div>

    </BaseModal>

</template>

<style setup>

    .update-text {
        margin: 10px;
        font-size: medium;
    }

    .role-modal-content {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .modal-title {
        margin: 0;
        font-size: 1.1rem;
        font-weight: 700;
        color: #0e2031;
    }

    .role-summary {
        display: flex;
        align-items: center;
        justify-content: space-around;
        gap: 12px;
        padding: 10px 12px;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .label {
        color: aliceblue;
        font-size: 0.9rem;
    }

    .badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 100px;
        padding: 6px 10px;
        border-radius: 999px;
        font-weight: 700;
        text-transform: lowercase;
    }

    .current-role {
        background: rgba(79, 163, 255, 0.2);
        border: 1px solid #4fa3ff;
        color: aliceblue;
    }

    .field-label {
        font-size: 0.9rem;
        color: aliceblue;
    }

    .error-message {
        margin: 0;
        padding: 10px 12px;
        border-radius: 8px;
        background: rgba(255, 94, 94, 0.12);
        border: 1px solid rgba(255, 120, 120, 0.5);
        color: #5e0b0b;
        font-size: 0.9rem;
        font-weight: 600;
    }

    .role-select-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
    }

    .role-select {
        width: 50%;
        padding: 10px;
        border-radius: 10px;
        border: 1px solid #4fa3ff;
        background: rgba(8, 45, 90, 0.8);
        color: white;
        font-size: 1rem;
        outline: none;
    }

    .buttons-modal-container {
        margin-top: 5px;
        padding: 10px 16px;
        display: flex;
        flex-direction: row;
        justify-content: space-evenly;
        gap: 12px;
        border-radius: 10px;
        cursor: pointer;
        transition: transform 0.15s ease, opacity 0.15s ease;
    }

    .buttons-modal-container button:hover {
        transform: translateY(-2px);
        opacity: 0.95;
    }

    @media (max-width: 640px) {

        .buttons-modal-container {
            padding: 0px;
        }

        .update-text {
            font-size: small;
        }

    }

</style>
