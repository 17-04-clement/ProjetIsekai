// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { onBeforeUnmount, reactive, ref, useTemplateRef } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de constantes.
const monsterSlugPattern = /^[a-z0-9]+(?:_[a-z0-9]+)*$/;

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useAdminUpdateMonster() {

    const { logout } = useAuth();

    const error = ref('');
    const success = ref('');
    const isLoading = ref(false);
    const isLoaded = ref(false);
    const isSubmitting = ref(false);
    const imageFile = ref(null);
    const imageInput = useTemplateRef('imageInput');
    const imagePreviewUrl = ref('');
    const form = reactive({
        slug: '',
        name: '',
        description: '',
        health: null,
        max_health: null,
        attack: null,
        defense: null,
        experience_reward: null,
        isAvailable: false,
        imageUrl: null
    });

    function clearImagePreview() {
        if (imagePreviewUrl.value) {
            URL.revokeObjectURL(imagePreviewUrl.value);
            imagePreviewUrl.value = '';
        }
    };

    function setImageFile(event) {

        imageFile.value = event.target.files?.[0] || null;

        clearImagePreview();

        if (imageFile.value) {
            imagePreviewUrl.value = URL.createObjectURL(imageFile.value);
        }

        clearMessages();
    };

    onBeforeUnmount(clearImagePreview);

    function clearMessages() {
        error.value = '';
        success.value = '';
    }

    let loadRequestId = 0;

    async function loadMonster(monsterId) {
        
        const requestId = ++loadRequestId;

        isLoading.value = true;
        isLoaded.value = false;

        clearMessages();

        try {

            const response = await api.get(`/monsters/admin/${encodeURIComponent(monsterId)}`);
            const monster = response.data?.data;

            if (!monster || typeof monster !== 'object') {
                throw new Error('Les données du monstre reçues sont invalides.');
            }

            if (requestId !== loadRequestId) {
                return false;
            }

            form.slug = monster.slug || '';
            form.name = monster.name || '';
            form.description = monster.description || '';
            form.health = monster.max_health ?? null;
            form.max_health = monster.max_health ?? null;
            form.attack = monster.attack ?? null;
            form.defense = monster.defense ?? null;
            form.experience_reward = monster.experience_reward ?? null;
            form.isAvailable = monster.is_available === true;
            form.imageUrl = monster.image_url ?? null;
            imageFile.value = null;

            clearImagePreview();

            if (imageInput.value) {
                imageInput.value.value = '';
            }

            isLoaded.value = true;
            
            return true;

        } catch (requestError) {

            if (requestId !== loadRequestId) {
                return false;
            }

            const responseData = requestError.response?.data;

            error.value = responseData?.message || requestError.message || 'Une erreur est survenue lors du chargement du monstre.';

            if (requestError.response?.status === 401) {
                await logout();
            }

            return false;

        } finally {
            if (requestId === loadRequestId) {
                isLoading.value = false;
            }
        };
    };

    function validateForm() {

        const slug = form.slug.trim();
        const name = form.name.trim();
        const description = form.description.trim();

        if (!slug) {
            error.value = 'Le slug du monstre est obligatoire.';
            return false;
        }

        if (slug.length > 64) {
            error.value = 'Le slug du monstre ne peut pas dépasser 64 caractères.';
            return false;
        }

        if (!monsterSlugPattern.test(slug)) {
            error.value = 'Le slug du monstre n\'est pas au format requis.';
            return false;
        }

        if (!name) {
            error.value = 'Le nom du monstre est obligatoire.';
            return false;
        }

        if (!Number.isInteger(form.max_health) || form.max_health < 1 || form.max_health > 4294967295) {
            error.value = 'Les PV maximum doivent être un entier supérieur à zéro.';
            return false;
        }

        if (![form.attack, form.defense, form.experience_reward].every(
            (value) => Number.isInteger(value) && value >= 0 && value <= 4294967295
        )) {
            error.value = 'L’attaque, la défense et l’expérience doivent être des entiers positifs ou nuls.';
            return false;
        }

        if (typeof form.isAvailable !== 'boolean') {
            error.value = 'Sélectionnez la disponibilité du monstre.';
            return false;
        }

        if (name.length > 100) {
            error.value = 'Le nom du monstre ne peut pas dépasser 100 caractères.';
            return false;
        }

        if (!description) {
            error.value = 'La description du monstre est obligatoire.';
            return false;
        }

        if (description.length > 2000) {
            error.value = 'La description ne peut pas dépasser 2 000 caractères.';
            return false;
        }

        if (imageFile.value && !['image/jpeg', 'image/png', 'image/webp'].includes(imageFile.value.type)) {
            error.value = "L'image doit être au format JPEG, PNG ou WebP.";
            return false;
        }

        if (imageFile.value && imageFile.value.size > 5 * 1024 * 1024) {
            error.value = "L'image ne doit pas dépasser 5 Mo.";
            return false;
        }

        return true;
    };

    async function updateMonster(monsterId) {

        if (isLoading.value || !isLoaded.value || isSubmitting.value) {
            return false;
        }

        clearMessages();

        if (!validateForm()) {
            return false;
        }

        isSubmitting.value = true;

        try {

            const monsterData = {
                name: form.name.trim(),
                slug: form.slug.trim(),
                health: form.max_health,
                max_health: form.max_health,
                attack: form.attack,
                defense: form.defense,
                experience_reward: form.experience_reward,
                description: form.description.trim(),
                is_available: form.isAvailable
            };

            let response;

            if (imageFile.value) {

                const formData = new FormData();

                Object.entries(monsterData).forEach(([field, value]) => {
                    formData.append(field, String(value));
                });

                formData.append('image', imageFile.value);

                response = await api.patch(`/monsters/${encodeURIComponent(monsterId)}}`, formData);

            } else {
                response = await api.patch(`/monsters/${encodeURIComponent(monsterId)}`, monsterData);
            }

            form.imageUrl = response.data?.data?.image_url ?? form.imageUrl;
            imageFile.value = null;

            clearImagePreview();

            if (imageInput.value) {
                imageInput.value.value = '';
            }

            success.value = response.data.message || 'Le monstre a été modifié avec succès.';

            return true;

        } catch (requestError) {

            const responseData = requestError.response?.data;
            const validationDetails = responseData?.data?.details;

            if (Array.isArray(validationDetails) && validationDetails.length > 0) {
                error.value = `${responseData.message}: ${validationDetails.map((detail) => detail.message).join(' ')}`;
            } else {
                error.value = responseData?.message || 'Une erreur est survenue lors de la modification du monstre.';
            }

            if (requestError.response?.status === 401) {
                await logout();
            }

            return false;

        } finally {
            isSubmitting.value = false;
        };
    };

    return {
        form,
        error,
        success,
        isLoading,
        isLoaded,
        isSubmitting,
        imageFile,
        imagePreviewUrl,
        imageInput,
        setImageFile,
        loadMonster,
        updateMonster,
        clearMessages
    };
};
