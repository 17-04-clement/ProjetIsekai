<script setup>

    import { ref } from 'vue';

    import HomeModal from '@/components/HomeModal.vue';

    const showModalAccueil = ref(false);

    function openModal() {
        showModalAccueil.value = true;
    }

</script>

<template>

    <!-- Contenu principal de la page d'accueil -->
    <main>

        <section>

            <!-- Logo du portail Isekai dans un conteneur sémantique -->
            <figure>
                <img class="paysage" src="/images/PaysageIsekai_2.jpg" alt="Le Paysage Isekai">
            </figure>

            <!-- Texte d'introduction -->
            <p>Voyageur d'un autre monde, un portail mystique s’est ouvert devant vous...</p>

            <p>
                Au-delà de cette porte se trouvent des terres inconnues, des alliés inattendus et des combats épiques. 
                Mais votre voyage ne sera pas sans danger, de redoutables ennemis se dresseront sur votre chemin prêts 
                à tout pour vous empêcher d’atteindre votre destinée.
            </p>

            <p>Serez-vous prêt à franchir le seuil ?</p>

            <!-- Lien stylisé en bouton pour commencer l'aventure -->
            <button class="btn-aventure" aria-label="Commencer l'aventure vers l'univers Isekai" @click="openModal()">
                🚪 Commencer l'aventure 
            </button> 

        </section>

    </main>

    <HomeModal :visible="showModalAccueil" @close="showModalAccueil = false"/>

</template>

<style scoped>

    .paysage {
        height: 530px;
        width: 600px;
        margin: 20px;
    }

    .btn-aventure {
        font-size: 20px;
        margin: 30px 0px 30px 0px;
        background: linear-gradient(90deg, #8e44ad, #3498db);
    }

    .btn-aventure:hover {
        background: linear-gradient(90deg, #3498db, #8e44ad);
        transform: scale(1.05); /*Fait un peu agrandir le bouton quand on passe la souris dessus */
        box-shadow: 0 0 15px rgba(255,255,255,0.4);
    }

    @media (max-width: 640px) {

        .paysage {
            height: 280px;
            width: 280px;
            margin: 5px;
        }

        .btn-aventure {
            font-size: 18px;
            margin: 20px 0px 20px 0px;
        }

    }

</style>
