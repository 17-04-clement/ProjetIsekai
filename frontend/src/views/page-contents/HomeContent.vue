<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { ref } from 'vue';

    // Importation du/des composable(s) pour le composant.
    import HomeModal from '@/components/home/HomeModal.vue';

    // Déclaration de la/des variable(s) réactives utilisée(s) dans le composant.
    const showModalAccueil = ref(false);

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    function openModal() {
        showModalAccueil.value = true;
    };

</script>

<template>

    <!-- Contenu principal de la page d'accueil -->
    <main>

        <router-link to="/about" class="info-icon" title="À propos du site">i</router-link>

        <section>

            <figure class="figure-container">

                <img class="paysage" src="/images/PaysageIsekai_5.jpg" alt="Le Paysage Isekai" width="700" height="500">

            </figure>
            
            <div class="introduction-container">

                <p class="introduction-text">Voyageur d'un autre monde, un portail mystique s’est ouvert devant vous...</p>

                <p class="introduction-text">
                    Au-delà de cette porte se trouvent des terres inconnues, des alliés inattendus et des combats épiques. 
                    Mais votre voyage ne sera pas sans danger, de redoutables ennemis se dresseront sur votre chemin prêts 
                    à tout pour vous empêcher d’atteindre votre destinée.
                </p>

                <p class="introduction-text">Serez-vous prêt à franchir le seuil ?</p>

            </div>

            <button
                class="btn-aventure"
                aria-label="Commencer l'aventure vers l'univers Isekai"
                @click="openModal()"
            >
                ✨ Commencer l'aventure ✨
            </button>

        </section>

    </main>

    <HomeModal
        :visible="showModalAccueil"
        @close="showModalAccueil = false"
    />

</template>

<style scoped>

    .info-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        color: aliceblue;
        text-decoration: none;
        font-weight: bold;
        position: absolute;
        top: 20px;
        left: 20px;
        font-size: x-large;
        box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 6px;
        transition: 0.3s;
        cursor: pointer;
        border: 2px solid rgb(255 255 255 / 75%);
    }

    .info-icon:hover {
        background-color: #0447f4;
        border-color: #0447f4;
        color: #fff;
        transform: scale(1.08);
        box-shadow: 0 0 15px rgb(110 185 255 / 80%);
    }

    section {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin: 0 auto;
        width: 100%;
        max-width: 980px;
    }

    .paysage {
        height: 500px;
        width: 700px;
        margin: 10px;
    }

    .btn-aventure {
        font-size: 20px;
        margin: 30px 0px 30px 0px;
        background: linear-gradient(90deg, #8e44ad, #3498db);
    }

    .btn-aventure:hover {
        background: linear-gradient(90deg, #6118bb, #0094f7);
        transform: scale(1.05); /*Fait un peu agrandir le bouton quand on passe la souris dessus */
        box-shadow: 0 0 15px rgba(255,255,255,0.4);
    }

    .figure-container {
        display: flex;
        justify-content: center;
        flex-direction: row;
    }

    .introduction-container {
        display: flex;
        justify-content: center;
        flex-direction: column;
    }

    .introduction-text {
        color: aliceblue;
        padding: 10px;
        width: auto;
        max-width: 80%;
        margin-left: auto;
        margin-right: auto;
    }

    @media (max-width: 640px) {

        .paysage {
            height: 185px;
            width: 100%;
        }

        .btn-aventure {
            font-size: 16px;
            margin: 10px 0px 20px 0px;
        }

        .introduction-text {
            font-size: small;
            max-width: 100%;
        }

        .info-icon {
            width: 30px;
            height: 30px;
            top: 12px;
            left: 12px;
            font-size: large;
        }

    }

</style>
