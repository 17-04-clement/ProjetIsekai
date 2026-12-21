// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { onBeforeUnmount, reactive, ref, useTemplateRef } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de constante.
const monsterSlugPattern = /^[a-z0-9]+(?:_[a-z0-9]+)*$/;

// Déclaration de la fonction qui regroupe les données et les fonctions nécessaires à son utilisation dans l'application.
export function useAdminCreateMonster() {

    const { logout } = useAuth();

    const error = ref('');
    const success = ref('');
    const createdMonsterId = ref(null);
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
        experience_reward: null
    });

    function clearImagePreview() {
        if (imagePreviewUrl.value) {
            URL.revokeObjectURL(imagePreviewUrl.value);
            imagePreviewUrl.value = '';
        }
    };

    function resetForm() {

        form.slug = '';
        form.name = '';
        form.description = '';
        form.health = null;
        form.max_health = null;
        form.attack = null;
        form.defense = null;
        form.experience_reward = null;
        imageFile.value = null;

        clearImagePreview();

        if (imageInput.value) {
            imageInput.value.value = '';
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

        if (![form.attack, form.defense, form.experience_reward].every((value) => Number.isInteger(value) && value >= 0 && value <= 4294967295)) {
            error.value = 'L’attaque, la défense et l’expérience doivent être des entiers positifs ou nuls.';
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

        if (!imageFile.value) {
            error.value = 'L\'image du monstre est obligatoire.';
            return false;
        }

        if (!['image/jpeg', 'image/png', 'image/webp'].includes(imageFile.value.type)) {
            error.value = "L'image doit être au format JPEG, PNG ou WebP.";
            return false;
        }

        if (imageFile.value.size > 5 * 1024 * 1024) {
            error.value = "L'image ne doit pas dépasser 5 Mo.";
            return false;
        }

        return true;
    };

    async function createMonster() {

        if (isSubmitting.value) {
            return false;
        }

        clearMessages();

        if (!validateForm()) {
            return false;
        }

        createdMonsterId.value = null;
        isSubmitting.value = true;

        try {

            const monsterData = new FormData();

            monsterData.append('slug', form.slug.trim());
            monsterData.append('name', form.name.trim());
            monsterData.append('health', String(form.max_health));
            monsterData.append('max_health', String(form.max_health));
            monsterData.append('attack', String(form.attack));
            monsterData.append('defense', String(form.defense));
            monsterData.append('experience_reward', String(form.experience_reward));
            monsterData.append('description', form.description.trim());
            monsterData.append('image', imageFile.value);

            const response = await api.post('/monsters', monsterData);

            success.value = response.data.message || 'Le monstre a été créé avec succès.';
            createdMonsterId.value = response.data?.data?.id ?? response.data?.data?.insertId ?? null;

            resetForm();

            return true;

        } catch (requestError) {

            const responseData = requestError.response?.data;
            const validationDetails = responseData?.data?.details;

            if (Array.isArray(validationDetails) && validationDetails.length > 0) {
                error.value = `${responseData.message}: ${validationDetails.map((detail) => detail.message).join(' ')}`;
            } else {
                error.value = responseData?.message || 'Une erreur est survenue lors de la création du monstre.';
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
        createdMonsterId,
        isSubmitting,
        imageFile,
        imagePreviewUrl,
        imageInput,
        setImageFile,
        createMonster,
        clearMessages
    };
};
