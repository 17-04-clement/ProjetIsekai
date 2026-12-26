<script setup>

</script>

<template>

    <main class="about-page">

        <section class="about-card">

            <h2>🌌 Bienvenue dans l'univers de ProjetIsekai.</h2>

            <p>
                <strong>ProjetIsekai</strong> est une application web full-stack inspirée de l'univers des mondes parallèles et du RPG : les isekai.
                Incarnez un aventurier, obtenez votre carte de guilde personnalisée et partez explorer des donjons peuplés de créatures redoutables.
            </p>

            <p>
                Né de la refonte d'un premier prototype en HTML/CSS/JS, ce projet a évolué vers une véritable application moderne connectée à une API sécurisée, 
                conçue pour offrir une expérience de jeu interactive et persistante.
            </p>

            <p>
                Ce site en est pour l'instant, à sa première version, qui est pleinement fonctionnelle.
            </p>

        </section>

        <section class="about-card">

            <h2>⚔️ Votre aventure en quelques étapes</h2>
            
            <ul class="feature-list">

                <li>

                    <strong>Créez votre héros :</strong>

                    Choisissez parmi <strong>9 classes uniques</strong> (Guerrier, Mage, Archer, Tank, Voleur, Invocateur, Soigneur, Nain ou Fermier), chacune dotée de ses propres armes et statistiques.

                </li>

                <li>

                    <strong>Consultez votre Carte de Guilde :</strong>

                    Suivez votre niveau, vos points de vie, votre or et votre équipement depuis votre tableau de bord.

                </li>

                <li>

                    <strong>Explorez les Donjons :</strong>

                    Affrontez des monstres au tour par tour, gérez vos compétences et récoltez des butins rares pour enrichir votre bestiaire.

                </li>

                <li>

                    <strong>Gérez votre inventaire :</strong>

                    Achetez des potions au magasin du jeu ou revendez vos trouvailles pour préparer vos prochaines expéditions.

                </li>

            </ul>

        </section>

        <section class="about-card">

            <h2>🛠️ Les coulisses techniques</h2>

            <p>Derrière le portail se cache une architecture fullstack complète pensée pour la performance et la sécurité des combats :</p>

            <div class="tech-grid">

                <div class="tech-box">

                    <h3>Frontend</h3>

                    <p>Vue 3 (Composition API), Vite, Vue Router, Axios et @vueuse/head.</p>

                </div>

                <div class="tech-box">
                
                    <h3>Backend</h3>

                    <p>Node.js, Express, validation Zod, Multer et Nodemailer.</p>

                </div>

                <div class="tech-box">

                    <h3>Base de données & Sécurité</h3>

                    <p>MySQL avec migrations Knex, authentification JWT et hachage bcrypt.</p>

                </div>

            </div>

        </section>

    </main>

</template>

<style scoped>

    .about-page {
        max-width: 900px;
        margin: 2rem auto;
        padding: 0 1.5rem;
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
        max-height: 650px;
        overflow-y: overlay;
        justify-content: flex-start;
    }

    .about-card {
        background: rgba(20, 24, 38, 0.85);
        border: 1px solid rgba(138, 115, 255, 0.3);
        border-radius: 12px;
        padding: 1.75rem;
        color: #e2e8f0;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        backdrop-filter: blur(8px);
    }

    .about-card h2 {
        margin-top: 0;
        margin-bottom: 1rem;
        color: #c4b5fd;
        font-size: 1.4rem;
    }

    .about-card p {
        line-height: 1.6;
        margin-bottom: 0.75rem;
    }

    .feature-list {
        padding-left: 1.25rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        line-height: 1.5;
    }

    .tech-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1rem;
        margin-top: 1rem;
    }

    .tech-box {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 8px;
        padding: 1rem;
    }

    .tech-box h3 {
        margin: 0 0 0.5rem 0;
        color: #93c5fd;
        font-size: 1.05rem;
    }

    .tech-box p {
        margin: 0;
        font-size: 0.95rem;
    }

    .about-actions {
        text-align: center;
        margin-top: 0.5rem;
    }

    .about-page::-webkit-scrollbar {
        width: 8px;
    }

    .about-page::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.1);
        border-radius: 10px;
    }

    .about-page::-webkit-scrollbar-thumb {
        background: #888;
        border-radius: 10px;
    }

    .about-page::-webkit-scrollbar-thumb:hover {
        background: #555;
    }

    .about-page {
        scrollbar-width: thin;
        scrollbar-color: rgb(146, 145, 145) rgba(0, 0, 0, 0.1);
    }

    @media (max-width: 640px) {

        .about-page {
            padding: 0 1rem;
            margin: 1rem auto;
        }

        .about-card {
            padding: 1.25rem;
        }

        .tech-grid {
            grid-template-columns: 1fr;
        }

    }

</style>
