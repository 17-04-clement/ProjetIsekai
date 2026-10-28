<script setup>

    import { ref, watch } from 'vue';
    import { useRoute } from 'vue-router';

    import { useUserDungeonDetails } from '@/composables/useUserDungeonDetails.js';

    const route = useRoute();

    const { dungeon, loading, error, loadDungeon } = useUserDungeonDetails();
    const failedImageUrl = ref('');

    function handleDungeonImageError() {
        failedImageUrl.value = dungeon.value?.image_url || '';
    }

    watch(
        () => route.params.id,
        (dungeonId) => {
            failedImageUrl.value = '';
            loadDungeon(dungeonId);
        },
        { immediate: true }
    );

</script>

<template>

    <main class="isekai-game">

        <img v-if="dungeon?.image_url && failedImageUrl !== dungeon.image_url"
            class="dungeon-background-image"
            :src="dungeon.image_url"
            alt=""
            aria-hidden="true"
            @error="handleDungeonImageError"
        >
        <div v-if="dungeon?.image_url && failedImageUrl !== dungeon.image_url" class="dungeon-background-overlay" aria-hidden="true">
            
        </div>

        <p v-if="loading" class="details-message" role="status">Chargement du donjon…</p>

        <section v-else-if="error" class="details-message details-error" role="alert">

            <h2>Impossible de charger ce donjon</h2>

            <p>{{ error }}</p>

            <button type="button" class="details-button" @click="loadDungeon(route.params.id)">Réessayer</button>

        </section>

        <div v-else-if="dungeon" class="dungeon-details-container">

            <section class="dungeon" aria-live="polite">

                <div class="dungeon-details-hub">

                    <h1 class="title-dungeon">Bienvenue dans le donjon : {{ dungeon.name }}</h1>

                    <section class="dungeons-details">

                        <h2>Description de ce donjon : </h2>
                        
                        <div class="dungeons-stats">

                            <p class="text-stats">
                                <strong>Description : </strong>
                                <span>{{ dungeon.description }}</span>
                            </p>
                            
                            <p class="text-stats">
                                <strong>Le butin du donjon : </strong>
                                <span>🪙 Or, Arme, Butins de monstres (en développement...)</span>
                            </p>
                           
                            <p class="text-stats">
                                <strong>Niveau requis : </strong>
                                <span>Niveau {{ dungeon.required_level }}</span>
                            </p>

                            <div class="text-stats">
                                <strong>Monstres du donjon : </strong>
                                <ul>
                                    En développement...
                                    <!-- En développement 
                                    <li>Slime vert basique</li>
                                    <li>Gobelin des forêts</li>
                                    <li>Fée maléphique</li>
                                    -->
                                </ul>
                            </div>

                        </div>
                        
                    </section>

                    <div class="dungeon-actions">

                        <button type="button" class="enter-dungeon-button">
                            ⚔️ Rentrer et jouer dans le donjon
                        </button>

                    </div>

                </div>
                
            </section>

        </div>

        <router-link class="return-button" to="/dashboard/game">Retour à la liste des donjons</router-link>

    </main>

</template>

<style scoped>

    .isekai-game {
        position: relative;
        isolation: isolate;
        display: flex;
        min-height: 100vh;
        min-height: 100svh;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 32px 20px;
        background: #050609;
        color: #fff;
    }

    .dungeon-background-image, .dungeon-background-overlay {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
    }

    .dungeon-background-image {
        z-index: -2;
        object-fit: cover;
    }

    .dungeon-background-overlay {
        z-index: -1;
        background: linear-gradient(135deg, rgb(5 10 8 / 78%), rgb(8 12 10 / 58%));
    }

    .dungeon-details-container {
        width: 100%;
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }

    .dungeon {
        width: min(900px, 100%);
        padding: clamp(18px, 4vw, 40px);
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 20px;
        background: rgb(8 13 11 / 84%);
        box-shadow: 0 18px 55px rgb(0 0 0 / 55%), inset 0 0 30px rgb(255 212 132 / 4%);
        backdrop-filter: blur(5px);
    }

    .dungeon-details-hub {
        width: min(800px, 100%);
        margin: 0 auto;
        color: #fff;
        animation: appear 0.8s ease both;
    }

    .title-dungeon {
        margin: 0 0 28px;
        padding: 0 0 20px;
        border-bottom: 1px solid rgb(255 212 132 / 35%);
        color: #ffd484;
        letter-spacing: 0.04em;
        line-height: 1.25;
        text-shadow: 0 3px 12px rgb(0 0 0 / 80%);
    }

    .dungeons-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 16px;
        width: 100%;
        justify-items: stretch;
        align-items: stretch;
        align-content: center;
        justify-content: center;
        grid-auto-flow: row;
    }
    

    .dungeons-details {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        text-align: left;
    }

    .dungeons-details h2 {
        margin: 0 0 4px;
        color: #ffe7b0;
        font-size: 1.2rem;
    }

    .text-stats {
        display: flex;
        margin: 0;
        padding: 16px 18px;
        background: linear-gradient(110deg, rgb(255 255 255 / 7%), rgb(255 255 255 / 3%));
        line-height: 1.6;
        background-color: rgba(255, 255, 255, 0.05);
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        text-align: center;
        transition: transform 0.2s;
        flex-direction: column;
        align-items: center;
        justify-content: space-around;
    }

    .text-stats:hover {
        transform: translateY(-2px);
        border-color: rgba(255, 255, 255, 0.45);
        background-color: rgba(0, 0, 0, 0.05);
    }

    .dungeons-details strong {
        color: #f4d28f;
    }

    .dungeons-details span {
        display: flex;
        flex-direction: column;
        gap: 8px;
        color: rgb(255 255 255 / 88%);
        overflow-wrap: anywhere;
    }

    .return-button {
        position: static;
        margin-top: 20px;
        padding: 10px 14px;
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 8px;
        background: rgb(0 0 0 / 45%);
        color: white;
        text-decoration: none;
    }

    .dungeon-actions {
        display: flex;
        justify-content: center;
        margin-top: 24px;
    }

    .enter-dungeon-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 48px;
        padding: 12px 20px;
        border: 1px solid #417d3f;
        border-radius: 9px;
        background: linear-gradient(135deg, #3b6e36, #1d4328);
        box-shadow: 0 8px 24px rgb(0 0 0 / 40%), inset 0 1px rgb(255 255 255 / 15%);
        color: #fff4d6;
        font: inherit;
        font-weight: 700;
        text-shadow: 0 1px 3px rgb(0 0 0 / 70%);
        cursor: pointer;
        transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
    }

    .enter-dungeon-button:hover {
        transform: translateY(-2px);
        border-color: #417d3f;
        background: linear-gradient(135deg, #4b8544, #285b35);
        box-shadow: 0 11px 28px rgb(0 0 0 / 45%), 0 0 18px rgb(255 212 132 / 18%);
    }

    .enter-dungeon-button:focus-visible {
        outline: 3px solid #ffe7b0;
        outline-offset: 4px;
    }

    .return-button:hover {
        background: rgb(255 255 255 / 18%);
    }

    .return-button:focus-visible {
        outline: 3px solid #ffe7b0;
        outline-offset: 4px;
    }

    .details-message {
        display: flex;
        width: min(850px, 90%);
        margin: 5px auto;
        align-items: stretch;
        justify-content: center;
        padding: clamp(20px, 5vw, 42px);
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 18px;
        background: linear-gradient(135deg, rgb(13 32 72 / 94%), rgb(39 74 110 / 92%));
        box-shadow: 0 12px 35px rgb(0 0 0 / 30%);
        color: #f5f7ff;
        flex-direction: column;
    }

    @keyframes appear {
        from {
            opacity: 0;
            transform: translateY(12px);
        }

        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @media (max-width: 600px) {

        .isekai-game {
            justify-content: flex-start;
            padding: 24px 14px;
        }

        .dungeon {
            padding: 22px 16px;
        }

        .title-dungeon {
            margin-bottom: 22px;
            padding-bottom: 16px;
        }

        .dungeons-details p {
            grid-template-columns: 1fr;
            gap: 5px;
            padding: 14px;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
        }
    }

</style>
