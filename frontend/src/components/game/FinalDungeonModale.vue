<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { computed } from 'vue';

    // Importation du composant de la base d'une modale.
    import BaseModal from '@/components/BaseModal.vue';

    // Définition du/des propriété(s) reçue(s) par le composant
    const props = defineProps({
        visible: Boolean,
        messageFinal: String,
        combatHistory : {
            type: Object,
            required: true
        },
        gold: Number,
        lootsObtain: {
            type: Object,
            required: true
        }
    });

    // Définition du/des événement(s) émis par le composant
    const emit = defineEmits(['replay']);

    // Déclaration de la/des propriété(s) calculée(s)
    const combatHistory = computed(() => props.combatHistory)
    const lootsObtain = computed(() => props.lootsObtain)

</script>

<template>

    <BaseModal
        :visible="visible"
        title="Résultat de vos combat dans le donjon !"
        :show-button="false"
        maxWidth="1000px"
    >

        <h2 class="messageResult">{{ messageFinal }}</h2>

        <div class="resume-game-container">

            <div class="list-loots-container">

                <h3 class="list-loots-title">Or du donjon et butin des monstres :</h3>

                <div class="dungeon-gold-obtain">

                    <p>Vous avez obtenu <span class="nb_gold">{{ gold }}</span> pièce d'or 🪙</p>

                </div>

                <div class="list-loots">

                    <div v-if="lootsObtain.length !=0">

                        <p class="mini-loots-title">Vous avez obtenu ces butins pendant le combat :</p>

                        <div class="loot-obtains-monster-container">

                            <div class="loots-monster" v-for="(entry, index) in lootsObtain" :key="index">

                                <span class="loot-monster-name">{{ entry.monsterName }} :</span>
                                
                                <div class="loot-monster-result">

                                    <span class="image-name-quantity-loot" v-for="(loot, index) in entry.obtainedLoots" :key="index">

                                        <img :src="loot.loot_image_url" :alt="''" loading="lazy" width="30" height="30">

                                        {{ loot.loot_name }} (x {{ loot.quantity }})

                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>
                    
                    <div class="no-monster-loot-container" v-else>

                        <p class="mini-loots-title">Vous n'avez reçu rien reçu de butin pendant le combat :</p>

                        <p class="no-monster-loot">Aucun butin des monstres...</p>

                    </div>
                    
                </div>

            </div>

            <div class="list-turns-historic-container">

                <h3 class="list-turns-historic-title">Action en cours et historique du combat :</h3>

                <div v-if="combatHistory.length != 0" class="current-turns-container">

                    <p class="current-turn" :class="entry.attacker === 'user' ? 'user-turn' : entry.attacker === 'monster' ? 'monster-turn' : 'event-turn'" v-for="(entry, index) in combatHistory" :key="index">
                        {{ entry.attacker === 'system' ? 'Événement' : 'Tour ' + entry.turn }} : {{ entry.message }}
                    </p>

                </div>

            </div>

        </div>

        <div class="final-dungeon-actions">

            <router-link class="exit-dungeon-button" to="/dashboard/game/">
                Retour à la liste des donjons...
            </router-link>

            <button type="button" class="replay-dungeon-button" @click="emit('replay')">
                Rejouer le donjon
            </button>

        </div>

    </BaseModal>

</template>

<style scoped>

    .messageResult {
        margin: 25px 5px;
        padding: 5px;
        background-color: #0d7e04;
        border-radius: 10px;
        box-shadow: 0px 1px 5px 1px #ffffff;
        text-shadow: 3px 3px 2px #000000, 0 0 0.2em #0f6aff;
        font-family: cursive;
    }

    .resume-game-container {
        display: flex;
        max-height: 600px;
        background-image: url(/images/bois-fond.jpg);
        background-size: cover;
        background-position: center;
        border: 1px solid #ccc;
        border-radius: 8px;
        padding: 5px;
        margin: 5px;
        text-align: center;
        flex-direction: row;
        align-items: stretch;
        font-family: cursive;
    }

    .dungeon-gold-obtain {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        margin-top: 10px;
        background-color: #25262c;
        border-radius: 10px;
        color: aliceblue;
        padding: 8px;
    }

    .nb_gold {
        font-weight: bold;
        color: gold;
    }

    .list-loots-container {
        flex: 2;
        width: 100%;
        max-height: 350px;
        display: flex;
        flex-direction: column;
        border-radius: 10px;
        justify-content: space-evenly;
        margin: 5px;
        padding: 5px;
    }

    .list-loots-title {
        width: 100%;
        padding: 5px;
        background-color: #c22b00fa;
        border-radius: 10px;
        box-shadow: 0px 1px 5px 1px #ffffff;
        text-shadow: 3px 3px 2px #000000, 0 0 0.2em #0f6aff;
    }

    .list-loots {
        flex: 1;
        width: 100%;
        max-height: 300px;
        margin-top: 10px;
        display: flex;
        flex-direction: column;
        border-radius: 10px;
        background-color: #25262c;
        overflow: overlay;
    }

    .no-monster-loot-container {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        justify-content: center;
    }

    .mini-loots-title {
        padding: 5px;
        margin-bottom: 10px;
        background-color: dodgerblue;
        border-radius: 10px;
    }

    .no-monster-loot {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: stretch;
    }

    .loots-monster {
        height: auto;
        flex-shrink: 0;
        display: flex;
        margin: 5px;
        padding: 5px;
        background: rgb(74 120 50);
        border-radius: 10px;
        flex-direction: column;
        justify-content: center;
        align-items: stretch;
    }

    .loot-monster-name {
        background-color: #323232;
        border-radius: 10px;
        padding: 2px 15px;
        margin: 5px;
    }

    .loot-monster-result {
        height: auto;
        padding: 8px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: stretch;
        gap: 10px;
    }

    .image-name-quantity-loot {
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        gap: 10px;
    }

    .loot-obtains-monster-container {
        flex: 1;
        max-height: none;
        min-height: 0px;
        width: 100%;
        margin-bottom: 10px;
        display: flex;
        flex-direction: column;
        border-radius: 10px;
        overflow: overlay;
        align-items: stretch;
    }

    .list-turns-historic-container {
        flex: 1;
        width: 100%;
        max-height: 350px;
        display: flex;
        flex-direction: column;
        border-radius: 10px;
        justify-content: space-evenly;
        margin: 5px;
        padding: 5px;
    }

    .list-turns-historic-title {
        width: 100%;
        padding: 5px;
        background-color: #700e0b;
        border-radius: 10px;
        box-shadow: 0px 1px 5px 1px #ffffff;
        text-shadow: 3px 3px 2px #000000, 0 0 0.2em #0f6aff;
    }

    .current-turns-container {
        flex: 1;
        width: 100%;
        max-height: 350px;
        margin-top: 10px;
        display: flex;
        flex-direction: column;
        background-color: #25262c;
        border-radius: 10px;
        overflow: overlay;
        align-items: stretch;
    }

    .current-turn {
        margin: 10px;
        padding: 10px;
        background: black;
        border-radius: 10px;
    }

    .user-turn {
        color: #00a3ff;
    }

    .monster-turn {
        color: #ef4444;
    }

    .event-turn {
        color: #fff;
    }

    .final-dungeon-actions {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 12px;
        margin: 15px;
    }

    .exit-dungeon-button, .replay-dungeon-button {
        display: inline-flex;
        align-items: center;
        padding: 10px;
        border-radius: 10px;
        box-shadow: 0 8px 24px rgb(0 0 0 / 40%), inset 0 1px rgb(255 255 255 / 15%);
        color: #fff4d6;
        font-weight: 700;
        text-shadow: 0 1px 3px rgb(0 0 0 / 70%);
        cursor: pointer;
        font-family: cursive;
    }

    .exit-dungeon-button {
        border: 1px solid #17619c;
        background: linear-gradient(135deg, #1584b4, #083892);
        text-decoration: none;
    }

    .replay-dungeon-button {
        border: 1px solid #347a37;
        background: linear-gradient(135deg, #42a447, #176b24);
    }

    .exit-dungeon-button:hover, .replay-dungeon-button:hover {
        transform: translateY(-2px);
        border-color: #17619c;
        background: linear-gradient(135deg, #083892, #1584b4);
        box-shadow: 0 11px 28px rgb(0 0 0 / 45%), 0 0 18px rgb(255 212 132 / 18%);
    }

    .replay-dungeon-button:hover {
        border-color: #347a37;
        background: linear-gradient(135deg, #176b24, #42a447);
    }

    @media (max-width: 640px) {

        .messageResult {
            font-size: 1rem;
        }

        .resume-game-container {
            font-size: 0.8rem;
            overflow: visible auto;
        }

        .exit-dungeon-button, .replay-dungeon-button {
            font-size: 0.9rem;
        }

    }

</style>
