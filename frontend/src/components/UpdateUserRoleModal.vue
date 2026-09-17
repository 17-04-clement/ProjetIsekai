<script setup>

    import { computed, ref, watch } from 'vue';

    import BaseModal from '@/components/BaseModal.vue';

    import { useUpdateUserRole } from '@/composables/useUpdateUserRole';

    const {
        handleUpdateUserRole,
        isLoading,
        error
    } = useUpdateUserRole();

    const props = defineProps({
        visible: Boolean,
        userId: Number,
        userCurrentRole: String,
    });

    const emit = defineEmits(['close']);

    const selectedRole = ref('user');

    const otherRole = computed(() => props.userCurrentRole === 'admin' ? 'user' : 'admin');

    watch(() => props.userCurrentRole, (newRole) => {
        selectedRole.value = newRole === 'admin' ? 'user' : 'admin';
    }, { immediate: true });

    const handleConfirmUpdateUserRole = async (userId) => {
        const success = await handleUpdateUserRole(userId, selectedRole.value);

        if (success) {
            emit('close');
        }
    };

</script>

<template>

    <BaseModal :visible="visible" title="Bonjour aventurier admin !" @close="$emit('close')">

        <div class="role-modal-content">

            <p>Changer le rôle de cet aventurier</p>

            <div class="role-summary">
                <span class="label">Rôle actuel :</span>
                <span class="badge current-role">{{ userCurrentRole }}</span>
            </div>

            <label for="role-select" class="field-label">Nouveau rôle proposé</label>
            <select id="role-select" v-model="selectedRole" class="role-select">
                <option :value="otherRole">{{ otherRole }}</option>
            </select>

            <p v-if="error" class="error-message">
                {{ error }}
            </p>

            <div class="buttons-modal-container">  

                <button title="Oui" class="confirm-modal" @click="handleConfirmUpdateUserRole(userId)" :disabled="isLoading">
                    {{ isLoading ? 'Mise à jour...' : 'Confirmer' }}
                </button>

                <button title="Non" class="cancel-modal" @click="$emit('close')">Annuler</button>

            </div>

        </div>

    </BaseModal>

</template>

<style setup>

    .role-modal-content {
        display: flex;
        flex-direction: column;
        gap: 14px;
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
        color: #0e2031;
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
        color: #0e2031;
    }

    .field-label {
        font-size: 0.9rem;
        color: #0e2031;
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

    .confirm-modal {
        background: linear-gradient(135deg, #0d7a2d, #0a5820);
        border: 1px solid #8ef0a1;
        color: white;
        font-weight: 700;
    }

    .cancel-modal {
        background: linear-gradient(135deg, #9a1d1d, #691010);
        border: 1px solid #ff9b9b;
        color: white;
        font-weight: 700;
    }

    .role-select {
        width: 100%;
        padding: 10px 12px;
        border-radius: 10px;
        border: 1px solid #4fa3ff;
        background: rgba(8, 45, 90, 0.8);
        color: white;
        font-size: 1rem;
        outline: none;
    }

    .buttons-modal-container {
        margin-top: 6px;
        display: flex;
        flex-direction: row;
        justify-content: space-evenly;
        gap: 12px;
    }

    .buttons-modal-container button {
        min-width: 120px;
        padding: 10px 16px;
        border-radius: 10px;
        cursor: pointer;
        transition: transform 0.15s ease, opacity 0.15s ease;
    }

    .buttons-modal-container button:hover {
        transform: translateY(-1px);
        opacity: 0.95;
    }

</style>
