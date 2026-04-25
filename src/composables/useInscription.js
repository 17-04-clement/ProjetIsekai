import { ref, computed, reactive, watch } from 'vue'
import { classesArmes } from '@/constants/isekaiGame.js'

export function useInscription(formRef) {

    const form = reactive({
        nom: '',
        prenom: '',
        email: '',
        motdepasse: '',
        confirmMotdepasse: '',
        sexe: 'masculin',
        age: '',
        histoire: '',
        arme: '',
        classe: 'guerrier',
    });

    const error_message = ref('');
    const showModalInscription = ref(false);
    const MAX_WORD_LENGTH = 30;

    const armesDisponibles = computed(() => {
        return classesArmes[form.classe] || []
    });

    // Réinitialiser l'arme quand la classe change
    watch(() => form.classe, () => {
        form.arme = '';
    });

    function handleHistoryInput(event) {
        
        const value = event.target.value;
        const words = value.split(/(\s+)/);

        const truncated = words.map((segment) => {

            if (!segment.trim()) {
                return segment;
            }
            return segment.length > MAX_WORD_LENGTH ? segment.slice(0, MAX_WORD_LENGTH) : segment;
    
        }).join('');

        if (truncated !== value) {
            form.histoire = truncated;
        }
    }

    function saveLocalStorage() {

        const dataToSave = {
            nom: form.nom,
            prenom: form.prenom,
            adresse_magique: form.email,
            motdepasse: form.motdepasse,
            sexe: form.sexe,
            age: form.age,
            arme: form.arme,
            classe: form.classe,
            histoire: form.histoire,
        };
    
        localStorage.setItem("myForm", JSON.stringify(dataToSave));
    }

    const handleSubmit = () => {

        if (!formRef.value.checkValidity()) {
            formRef.value.reportValidity();
            return;
        }

        if (form.motdepasse !== form.confirmMotdepasse) {
            error_message.value = "Les mots de passe ne correspondent pas";
            return;
        }

        saveLocalStorage();
        showModalInscription.value = true; 
    };

    function resetForm() {
        form.nom = '';
        form.prenom = '';
        form.email = '';
        form.motdepasse = '';
        form.confirmMotdepasse = '';
        form.sexe = 'masculin';
        form.age = '';
        form.histoire = '';
        form.arme = '';
        form.classe = 'guerrier';
    }

    return {
        form,
        formRef,
        showModalInscription,
        armesDisponibles,
        error_message,
        handleSubmit,
        handleHistoryInput,
        saveLocalStorage,
        resetForm,
    }
}
