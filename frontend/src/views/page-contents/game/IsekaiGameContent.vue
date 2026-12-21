<script setup>

    // Importation du/des fonctionnalité(s) nécessaires de Vue.js.
    import { useRouter } from 'vue-router';

    // Importation du/des composable(s) pour le composant.
    import { useUserIsekaiGame } from '@/composables/game/useUserIsekaiGame.js';

    // Récupération de la route actuelle et/ou du routeur pour gérer la navigation.
    const router = useRouter();

    // Initialisation du/des composable(s) pour récupérer les données et fonctions nécessaires pour le composant.
    const {
        user,
        loading,
        profileError,
        progressLoading,
        progressError,
        progress,
        isRevealed,
        showIntroduction,
        showGameHub,
        gameError,
        level,
        gold,
        weaponLabel,
        classLabel,
        dungeons,
        dungeonsLoading,
        dungeonsError,
        dungeonsRefreshError,
        skipIntroduction,
        enterGameHub,
        retryProfileLoad,
        loadDungeons
    } = useUserIsekaiGame();

    // Définition de la/des fonction(s) utilisée(s) par le composant.
    function openDungeonDetails(event, dungeonId) {

        if (event.target.closest('a, button')) {
            return;
        }

        router.push({
            name: 'user-dungeon-details',
            params: { id: dungeonId },
        });
    };

</script>

<template>

    <!-- Contenu principal de la page home de jeu -->
    <main class="isekai-game" :class="{ 'is-revealed': isRevealed }">

        <div class="darkness" aria-hidden="true"></div>

        <div class="menu-container">

            <section class="story" aria-live="polite">

                <div v-if="loading || progressLoading || dungeonsLoading" class="story-content">

                    <p>Le passage entre les mondes s’ouvre…</p>

                </div>

                <div v-else-if="profileError || progressError || dungeonsError" class="story-content">

                    <h1>Le portail est momentanément inaccessible</h1>

                    <p>Votre profil, votre progression ou la liste des donjons n’ont pas pu être chargés.</p>

                    <button type="button" class="skip-button" @click="retryProfileLoad">Réessayer</button>

                </div>

                <div v-else-if="showGameHub" class="game-hub story-content">

                    <p class="eyebrow">Votre aventure continue</p>

                    <h1>Bienvenue dans l’Isekai, Aventurier {{ user?.firstname }} !</h1>

                    <div class="isekai-link-buttons">

                        <router-link
                            class="bestiary-button"
                            :to="{ name: 'user-bestiary' }"
                            aria-label="Ouvrir le bestiaire"
                            title="Ouvrir le bestiaire"
                        >
                            📖 Bestiare
                        </router-link>

                        <router-link
                            class="shop-button"
                            :to="{ name: 'game-shop' }"
                            aria-label="Ouvrir le magasin du jeu"
                            title="Ouvrir le magasin du jeu"
                        >
                            🛒 Magasin
                        </router-link>

                    </div>

                    <div class="character-stats" aria-label="Progression du personnage">

                        <p>

                            <strong>Votre classe</strong>

                            <span>{{ classLabel }}</span>

                        </p>

                        <p>

                            <strong>Votre arme équipée</strong>

                            <span>{{ weaponLabel }}</span>

                        </p>

                        <p>

                            <strong>Votre niveau</strong>

                            <span>{{ level }}</span>
                        </p>

                        <p>

                            <strong>Votre or</strong>

                            <span>🪙 {{ gold }}</span>

                        </p>

                        <p>

                            <strong>Votre experience</strong>

                            <span>{{ progress?.experience ?? '—' }}/{{ progress?.experiences_next_level ?? '—' }}</span>

                        </p>

                        <p>

                            <strong>Vos PV maximum</strong>

                            <span>{{ progress?.max_health ?? '—' }}</span>

                        </p>

                        <p>

                            <strong>Votre attaque</strong>

                            <span>{{ progress?.attack ?? '—' }}</span>

                        </p>

                        <p>

                            <strong>Votre défense</strong>

                            <span>{{ progress?.defense ?? '—' }}</span>

                        </p>

                    </div>

                    <h2>Votre Inventaire</h2>

                    <router-link
                        class="inventory-button"
                        :to="{ name: 'user-inventory' }"
                        aria-label="Ouvrir son inventaire"
                        title="Ouvrir son inventaire"
                    >
                        📦 Inventaire
                    </router-link>

                    <h2>Donjons disponibles</h2>

                    <section class="section-list-dungeons">

                        <p v-if="dungeonsRefreshError" class="dungeon-refresh-error" role="status">

                            La liste des donjons n’a pas pu être actualisée.

                            <button type="button" @click="loadDungeons">Réessayer</button>

                        </p>

                        <div class="dungeon-list">
                            
                            <article
                                v-for="dungeon in dungeons"
                                :key="dungeon.id" class="dungeon-card"
                                :class="{ locked: !dungeon.unlocked, 'dungeon-in-progress': dungeon.inProgress }"
                                @click="dungeon.unlocked && openDungeonDetails($event, dungeon.id)"
                            >

                                <h3>{{ dungeon.name }}</h3>

                                <p>{{ dungeon.description }}</p>

                                <p v-if="dungeon.inProgress" class="dungeon-status in-progress">⚔️ En cours</p>

                                <p v-else-if="dungeon.unlocked" class="dungeon-status">Disponible</p>

                                <p v-else class="dungeon-status">Verrouillé — niveau {{ dungeon.required_level }} requis</p>

                            </article>

                        </div>

                    </section>

                </div>

                <div v-else-if="showIntroduction" class="story-content">

                    <h1>Vous ouvrez les yeux dans un monde inconnu.</h1>

                    <p>Votre aventure dans l’Isekai commence maintenant.</p>
                    
                </div>

                <div v-else class="story-content">

                    <h1>Votre ancienne vie s’achève ici mais un nouveau monde vous attend !</h1>

                    <h2 class="eyebrow">Un dernier souvenir de votre histoire tragique :</h2>

                    <blockquote v-if="user?.story?.trim()">{{ user.story }}</blockquote>
                    
                    <blockquote v-else>Votre histoire dans votre ancien monde restera un mystère…</blockquote>

                    <p class="transition-text">Le silence vous enveloppe.</p>

                    <p class="transition-text">Vous sentez un souffle d’air frais sur votre visage.</p>

                    <p class="transition-text">Vous entendez le bruissement des feuilles et le chant des oiseaux.</p>

                    <p class="transition-text">Une lumière apparaît au loin, et une nouvelle destinée vous appelle…</p>

                </div>

                <p v-if="gameError" class="error-message" role="alert">{{ gameError }}</p>

            </section>

            <div v-if="!loading && !progressLoading && !dungeonsLoading && !profileError && !progressError && !dungeonsError && !showGameHub" class="scene-actions">

                <button v-if="!showIntroduction" type="button" class="skip-button" @click="skipIntroduction">Passer l’introduction</button>

                <button v-else type="button" class="enter-button" @click="enterGameHub">Entrer dans l’aventure</button>

            </div>

        </div>

        <router-link class="return-button" to="/dashboard">Retour au tableau de bord</router-link>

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
        overflow: hidden;
        padding: 10px;
        background: #050609 url('/images/PaysageIsekai_4.jpg') center / cover no-repeat;
        color: #fff;
    }

    .darkness {
        position: absolute;
        z-index: -1;
        inset: 0;
        background: #020204;
        opacity: 1;
        transition: opacity 5s ease;
    }

    .menu-container {
        width: 100%;
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }

    .is-revealed .darkness {
        opacity: 0.3;
    }

    .story {
        width: min(1000px, 100%);
        padding: 10px;
        border: 1px solid rgb(255 255 255 / 25%);
        border-radius: 18px;
        background: rgb(0 0 0 / 80%);
        box-shadow: 0 12px 50px rgb(0 0 0 / 35%);
        text-shadow: 0 2px 5px #000;
    }

    .story-content {
        margin: 5px;
        animation: appear 1.2s ease both;
    }

    .eyebrow {
        margin: 10px 0px;
        color: #ffb700;
        font-size: 0.8rem;
        letter-spacing: 0.12em;
        text-transform: uppercase;
    }

    h1 {
        margin: 10px 0 10px;
    }

    h2 {
        margin: 10px 0;
        color: #ffe5a3;
    }

    blockquote {
        margin: 0 auto 24px;
        max-width: 620px;
        color: #f8d98a;
        font-size: 1.2rem;
        font-style: italic;
        line-height: 1.7;
        white-space: pre-line;
    }

    .transition-text {
        margin: 16px 0;
        line-height: 1.7;
    }

    .scene-actions {
        margin-top: 20px;
        animation: appear 0.8s ease both;
    }

    .skip-button {
        border: 1px solid rgb(255 255 255 / 65%);
        background: rgb(0 0 0 / 55%);
        color: white;
    }

    .skip-button:hover, .return-button:hover {
        background: rgb(255 255 255 / 18%);
    }

    .enter-button {
        border: 1px solid rgb(255 255 255 / 65%);
        background: linear-gradient(90deg, #671e86, #175d8b, 75%, #1a9c51);
        color: white;
    }

    .enter-button:hover {
        background: linear-gradient(90deg, #1a9c51, #671e86, 75%, #175d8b);
        filter: brightness(1.15);
    }

    .character-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 8px;
        margin: 20px 0px;
    }

    .isekai-link-buttons {
        display: flex;
        flex-direction: row;
        justify-items: center;
        align-items: center;
        justify-content: center;
    }

    .bestiary-button {
        display: flex;
        width: 100px;
        height: 65px;
        margin: 0px 15px;
        align-items: center;
        justify-content: center;
        border: 1px solid rgb(255 255 255 / 65%);
        border-radius: 10px;
        background: rgb(0 0 0 / 55%);
        color: white;
        font-size: 1.2rem;
        text-decoration: none;
        transition: background 0.2s ease, transform 0.2s ease;
    }

    .bestiary-button:hover, .bestiary-button:focus-visible {
        transform: translateY(-2px);
        background: rgb(255 255 255 / 18%);
    }

    .shop-button {
        display: flex;
        width: 100px;
        height: 65px;
        margin: 0px 15px;
        align-items: center;
        justify-content: center;
        border: 1px solid rgb(255 255 255 / 65%);
        border-radius: 10px;
        background: rgb(0 0 0 / 55%);
        color: white;
        font-size: 1.2rem;
        text-decoration: none;
        transition: background 0.2s ease, transform 0.2s ease;
    }

    .shop-button:hover, .shop-button:focus-visible {
        transform: translateY(-2px);
        background: rgb(255 255 255 / 18%);
    }

    .inventory-button {
        display: flex;
        width: 200px;
        height: 50px;
        margin: auto;
        align-items: center;
        justify-content: center;
        border: 1px solid rgb(255 255 255 / 65%);
        border-radius: 10px;
        background: rgb(0 0 0 / 55%);
        color: white;
        font-size: 1.2rem;
        text-decoration: none;
        transition: background 0.2s ease, transform 0.2s ease;
    }

    .inventory-button:hover, .inventory-button:focus-visible {
        transform: translateY(-2px);
        background: rgb(255 255 255 / 18%);
    }

    .dungeon-card {
        display: flex;
        padding: 8px;
        border: 1px solid rgb(255 255 255 / 22%);
        border-radius: 10px;
        background: rgb(0 0 0 / 38%);
        transform: scale(1);
        transition: transform 0.5s ease;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }

    .dungeon-card:not(.locked):hover {
        transform: scale(1.05);
        cursor: pointer;
    }

    .dungeon-card.dungeon-in-progress {
        border-color: #ffd484;
        box-shadow: 0 0 14px rgb(255 212 132 / 32%);
    }

    .character-stats p {
        display: flex;
        flex-direction: column;
        gap: 8px;
        transform: scale(1);
        transition: transform 0.5s ease;
        padding: 8px;
        border: 1px solid rgb(255 255 255 / 22%);
        border-radius: 10px;
        background: rgb(0 0 0 / 38%);
        justify-content: center;
        align-items: center;
    }

    .character-stats p:hover {
        transform: scale(1.05);
    }

    .section-list-dungeons {
        margin: 10px 0px;
        padding: 8px;
        max-height: 325px;
        overflow: hidden auto;
    }

    .dungeon-list {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        text-align: center;
        justify-content: center;
        max-width: 100%;
        gap: 15px;
        margin: 10px 0px;
        padding: 0px 10px;
    }

    .dungeon-card h3 {
        margin-bottom: 8px;
        color: #ffe5a3;
    }

    .dungeon-card p {
        margin: 10px 0;
        padding: 10px;
        border-radius: 10px;
        background: rgb(255 255 255 / 6%);
        max-height: 100px;
        overflow-y: overlay;
        white-space: pre-wrap;
    }

    .dungeon-card.locked {
        opacity: 0.65;
    }

    .dungeon-status {
        color: #a8e6a1;
        font-weight: bold;
    }

    .dungeon-status.in-progress {
        color: #ffd484;
    }

    .dungeon-refresh-error {
        color: #ffd28a;
    }

    .dungeon-refresh-error button {
        margin-left: 8px;
    }

    .locked .dungeon-status {
        color: #ffd28a;
    }

    .error-message {
        margin-top: 16px;
        color: #ffb3b3;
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

    .game-hub.story-content a.bestiary-button,
    .game-hub.story-content a.inventory-button,
    .game-hub.story-content a.shop-button {
        will-change: transform;
        backface-visibility: hidden;
        transform: translateZ(0);
    }

    section.section-list-dungeons::-webkit-scrollbar {
        width: 8px;
    }

    section.section-list-dungeons::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.1);
        border-radius: 10px;
    }

    section.section-list-dungeons::-webkit-scrollbar-thumb {
        background: #888;
        border-radius: 10px;
    }

    section.section-list-dungeons::-webkit-scrollbar-thumb:hover {
        background: #555;
    }

    section.section-list-dungeons {
        scrollbar-width: thin;
        scrollbar-color: #888 rgba(0, 0, 0, 0.1);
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

    @media (max-width: 640px) {

        .story {
            padding: 24px 18px;
        }

        blockquote {
            font-size: 1.05rem;
        }

        .return-button {
            position: static;
            margin-top: 20px;
        }

    }

    @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
            animation-duration: 0.01ms;
            transition-duration: 0.01ms;
        }
    }

</style>
