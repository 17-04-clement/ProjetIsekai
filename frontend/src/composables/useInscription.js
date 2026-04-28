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

    function ajouterUtilisateurToLocalStorage(nouvelUtilisateur) {
        const utilisateursInscrit = JSON.parse(localStorage.getItem("utilisateursInscrit")) || [];
        utilisateursInscrit.push(nouvelUtilisateur);
        localStorage.setItem("utilisateursInscrit", JSON.stringify(utilisateursInscrit));
    }

    function utilisateurExiste(email) {
        const utilisateursInscrit = JSON.parse(localStorage.getItem("utilisateursInscrit")) || [];
        return utilisateursInscrit.some((utilisateur) => utilisateur.adresse_magique === email);
    }

    function isEmailValid(email){
        const regex = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
        return regex.test(email);
    }

    function saveLocalStorage() {

        const newUserToSave = {
            nom: form.nom,
            prenom: form.prenom,
            adresse_magique: form.email,
            motdepasse: btoa(form.motdepasse),
            sexe: form.sexe,
            age: form.age,
            arme: form.arme,
            classe: form.classe,
            histoire: form.histoire,
        };

        ajouterUtilisateurToLocalStorage(newUserToSave);
        localStorage.setItem("utilisateurConnecte", JSON.stringify(newUserToSave));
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

        if (!isEmailValid(form.email)){
            error_message.value = "L'email est invalide."
            return;
        }

        if (utilisateurExiste(form.email)) {
            error_message.value = "Cette adresse e-mail est déjà utilisée.";
            return;
        }

        showModalInscription.value = true;
    };

    function clearErrorMessage(){
        error_message.value = '';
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
        clearErrorMessage,
        resetForm,
    }
};
