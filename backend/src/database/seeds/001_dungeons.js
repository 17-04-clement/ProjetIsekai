// Fonction qui ajoute une liste de donjons dans la base de données.
export async function seed(knex) {

    await knex("dungeons").insert([
        {
            id: "forest",
            name: "Forêt des débutants",
            required_level: 1,
            description: `Un donjon simple, mais dangereux, mais parfait pour une première exploration,
                          c'est le donjon idéale pour prendre ces marques dans cet nouvelle Isekai qui vous attend.`,
            is_active: false,
            gold_min: 5,
            gold_max: 10
        },
        {
            id: "ruins",
            name: "Ruines englouties",
            required_level: 5,
            description: `Un donjon désertique composé d'anciennes ruines mystérieusement apparu, dont l'origine reste encore inconnue.
                          Certains racontent qu'une civilisation entière aurait disparu du jour au lendemain, laissant derrière elle ses trésors et ses gardiens.
                          Attention toutefois : les créatures qui y rôdent n'apprécient guère les visiteurs, surtout ceux qui viennent fouiller leurs affaires !`,
            is_active: false,
            gold_min: 15,
            gold_max: 20
        },
        {
            id: "citadel",
            name: "Citadelle crépusculaire",
            required_level: 10,
            description: `Un donjon dressée au sommet d'une colline plongée, cette ancienne citadelle semble figée dans le temps.
                          Personne ne sait qui l'a construite ni pourquoi ses portes sont restées ouvertes pendant des siècles.
                          Une chose est sûre : les chevaliers qui montent encore la garde n'ont visiblement pas reçu le mémo concernant la fin de leur service.`,
            is_active: false,
            gold_min: 20,
            gold_max: 25
        },
        {
            id: "abyss",
            name: "Abysses insondables",
            required_level: 15,
            description: `Un donjon sous un gouffre rempli d'eau respirables et gigantesque dont personne n'a jamais réussi à trouver son origine.
                          Les rares explorateurs revenus de cette expédition parlent de créatures étranges, de murmures et d'une présence qui semble observer
                          chacun de leurs mouvements. Certains prétendent même que les abysses seraient vivantes... Mais bon, ce ne sont sûrement que des histoires
                          pour effrayer les débutants.`,
            is_active: false,
            gold_min: 30,
            gold_max: 35
        },
        {
            id: "dragon_lair",
            name: "Antre du dragon",
            required_level: 20,
            description: `Un donjon au cœur d'une montagne volcanique ou des personnes disent qu'il y aurait le repaire d'une créature légendaire :
                          un dragon ancien qui accumule des richesses depuis des siècles. De nombreux aventuriers ont tenté de s'emparer de son trésor,
                          mais peu ont eu la chance de raconter leur histoire. Petite recommandation : si vous entendez quelqu'un ronfler à l'intérieur,
                          faites demi-tour. C'est peut être ce dragon étrange... enfin légendaire !`,
            is_active: false,
            gold_min: 40,
            gold_max: 45
        },
        {
            id: "void_realm",
            name: "Royaume du Vide",
            required_level: 25,
            description: `Un donjon étrange qui ne devrait tout simplement pas exister d'après les lois de la physique.
                          Perdu au-delà des frontières du monde connu, le Royaume du Vide défie toutes les lois de la réalité.
                          On raconte qu'il serait apparu mystérieusement, sans prévenir, et que même les dieux ignorent ce qui se cache derrière ses frontières.
                          Les aventuriers qui s'y aventurent ne combattent pas seulement des monstres, mais quelque chose qui semble vouloir effacer
                          leur existence elle-même. Mais après tout, vous êtes dans un Isekai, non ? Alors à quoi bon se poser des questions !
                          Allez, aventurez-vous ! Qu'est-ce qui pourrait mal se passer ?`,
            is_active: false,
            gold_min: 50,
            gold_max: 55
        }
    ])
    .onConflict("id")
    .merge();
};
