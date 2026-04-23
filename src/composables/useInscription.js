import { ref, computed, reactive, watch } from 'vue'
import { classesArmes } from '@/constants/isekaiGame.js'

export function useInscription() {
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

  const formRef = ref(null);
  const showModalInscription = ref(false);

  const armesDisponibles = computed(() => {
    return classesArmes[form.classe] || []
  });

  // Réinitialiser l'arme quand la classe change
  watch(() => form.classe, () => {
    form.arme = '';
  });

  function saveLocalStorage() {
    const dataToSave = {
      nom: form.nom,
      prenom: form.prenom,
      adresse_magique: form.email,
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
      alert("Les mots de passe ne correspondent pas");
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
    handleSubmit,
    saveLocalStorage,
    resetForm,
  }
}
