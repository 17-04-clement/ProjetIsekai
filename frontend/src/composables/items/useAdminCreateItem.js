// Importation du/des fonctionnalité(s) nécessaires de Vue.js.
import { onBeforeUnmount, reactive, ref, useTemplateRef } from 'vue';

// Import du client API chargé de gérer les requêtes vers le backend.
import api from '@/services/api.js';

// Import du composable d'authentification pour accéder aux fonctions et aux données associées.
import { useAuth } from '@/composables/auth/useAuth.js';

// Déclaration de constante.
const itemSlugPattern = /^[a-z0-9]+(?:_[a-z0-9]+)*$/;
const UINT32_MAX = 4294967295;
const itemEffectTypes = new Set(['grant_experience', 'combat_potion_hp', 'combat_potion_mana']);

// Déclaration de la/des variable(s) réactives utilisée(s) dans le composable.
export function useAdminCreateItem() {

    const { logout } = useAuth();

    const error = ref('');
    const success = ref('');
    const isSubmitting = ref(false);
    const imageFile = ref(null);
    const imageInput = useTemplateRef('imageInput');
    const imagePreviewUrl = ref('');
    const form = reactive({
        slug: '',
        name: '',
        type: '',
        effect_type: '',
        effect_value: 0,
        sell_price: 0,
        description: '',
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
        form.type = '';
        form.effect_type = '';
        form.effect_value = 0;
        form.sell_price = 0;
        form.description = '';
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
        const type = form.type.trim();
        const sell_price = form.sell_price;
        const description = form.description.trim();

        if (!slug) {
            error.value = 'Le slug de l\'objet est obligatoire.';
            return false;
        }

        if (slug.length > 64) {
            error.value = 'Le slug de l\'objet ne peut pas dépasser 64 caractères.';
            return false;
        }

        if (!itemSlugPattern.test(slug)) {
            error.value = 'Le slug de l\'objet n\'est pas au format requis.';
            return false;
        }

        if (!name) {
            error.value = 'Le nom de l\'objet est obligatoire.';
            return false;
        }

        if (name.length > 100) {
            error.value = 'Le nom de l\'objet ne peut pas dépasser 100 caractères.';
            return false;
        }

        if (!type) {
            error.value = 'Le type de l\'objet est obligatoire.';
            return false;
        }

        if (type.length > 100) {
            error.value = 'Le type de l\'objet ne peut pas dépasser 100 caractères.';
            return false;
        }

        if (type === 'Potion') {

            const effectType = form.effect_type.trim();
            const effectValue = Number(form.effect_value);

            if (!itemEffectTypes.has(effectType)) {
                error.value = 'Sélectionnez un effet valide pour la potion.';
                return false;
            }

            if (!Number.isInteger(effectValue) || effectValue < 1 || effectValue > UINT32_MAX) {
                error.value = 'La valeur de l\'effet doit être un entier supérieur à zéro.';
                return false;
            }
        }

        if (sell_price === null || sell_price === undefined || sell_price === '') {
            error.value = 'Le prix de vente de l\'objet est obligatoire.';
            return false;
        }

        if (!Number.isFinite(Number(sell_price))) {
            error.value = 'Le prix de vente doit être un nombre valide.';
            return false;
        }

        if (Number(sell_price) < 0) {
            error.value = 'Le prix de vente doit être positif ou égal à zéro.';
            return false;
        }

        if (!description) {
            error.value = 'La description de l\'objet est obligatoire.';
            return false;
        }

        if (description.length > 1000) {
            error.value = 'La description ne peut pas dépasser 1 000 caractères.';
            return false;
        }

        if (!imageFile.value) {
            error.value = 'L\'image de l\'objet est obligatoire.';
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

    async function createItem() {

        if (isSubmitting.value) {
            return false;
        }

        clearMessages();

        if (!validateForm()) {
            return false;
        }

        isSubmitting.value = true;

        try {

            const itemData = new FormData();

            itemData.append('slug', form.slug.trim());
            itemData.append('name', form.name.trim());
            itemData.append('type', form.type.trim());

            if (form.type === 'Potion') {
                itemData.append('effect_type', form.effect_type.trim());
                itemData.append('effect_value', String(form.effect_value));
            }

            itemData.append('sell_price', String(form.sell_price));
            itemData.append('description', form.description.trim());
            itemData.append('image', imageFile.value);

            const response = await api.post('/items', itemData);

            success.value = response.data.message || 'L\'objet a été créé avec succès.';

            resetForm();

            return true;

        } catch (requestError) {

            const responseData = requestError.response?.data;
            const validationDetails = responseData?.data?.details;

            if (Array.isArray(validationDetails) && validationDetails.length > 0) {
                error.value = `${responseData.message}: ${validationDetails.map((detail) => detail.message).join(' ')}`;
            } else {
                error.value = responseData?.message || 'Une erreur est survenue lors de la création de l\'objet.';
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
        isSubmitting,
        imageFile,
        imagePreviewUrl,
        imageInput,
        setImageFile,
        createItem,
        clearMessages
    };
};
