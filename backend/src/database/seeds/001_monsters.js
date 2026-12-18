// Fonction qui ajoute une liste de monstres dans la base de données.
export async function seed(knex) {

    await knex("monsters").insert([
        {
            slug: "forest_slime",
            name: "Slime de Forêt",
            description: `Une petite créature gélatineuse aux teintes vertes et bleutées,
                          dont le corps translucide semble absorber les couleurs de la végétation environnante.
                          Peu intelligent, mais particulièrement territorial, ce slime n'hésite pas à attaquer
                          quiconque s'aventure sur son territoire.Selon les récits des explorateurs,
                          il serait né de la concentration de l'énergie naturelle qui imprègne les profondeurs
                          du Donjon de la Forêt. La magie végétale qui y circule aurait donné naissance à ces
                          étranges créatures, capables de se régénérer lentement au contact de leur environnement.`,
            health: 25,
            max_health: 25,
            attack: 10,
            defense: 5,
            experience_reward: 50
        },
        {
            slug: "ruins_slime",
            name: "Slime de Ruine",
            description: `Une petite créature gélatineuse aux couleurs du sable et de la pierre,
                          oscillant entre le beige et le gris. Son corps semble contenir de minuscules fragments
                          de roche provenant des anciennes structures qui l'entourent.
                          Bien que lent et peu intelligent, il attaque instinctivement tout intrus pénétrant
                          sur son territoire. Les légendes racontent que ces slimes seraient apparus après
                          l'effondrement d'anciennes civilisations, lorsque l'énergie résiduelle des ruines
                          se serait mêlée aux poussières et aux sables du donjon.`,
            health: 30,
            max_health: 30,
            attack: 15,
            defense: 10,
            experience_reward: 60
        },
        {
            slug: "citadel_slime",
            name: "Slime de la Citadelle",
            description: `Une petite créature gélatineuse aux teintes beige et vert pâle,
                          dont la surface légèrement granuleuse rappelle les pierres anciennes de la Citadelle.
                          Contrairement à ses congénères des autres donjons, son corps semble plus dense
                          et résistant, comme s'il avait absorbé les propriétés des remparts qui l'entourent.
                          Méfiant envers les intrus, il attaque dès qu'il se sent menacé.
                          Certains érudits pensent que ces créatures seraient nées de l'énergie magique
                          accumulée dans les fondations de la Citadelle, au fil des siècles.`,
            health: 35,
            max_health: 35,
            attack: 20,
            defense: 15,
            experience_reward: 70
        },
        {
            slug: "abyss_slime",
            name: "Slime d'Abysse",
            description: `Une petite créature gélatineuse aux couleurs bleu nuit,
                          dont le corps sombre semble absorber la moindre lueur environnante.
                          De faibles reflets lumineux apparaissent parfois à sa surface,
                          comme des étoiles perdues dans une obscurité sans fin. Silencieux et imprévisible,
                          ce slime se montre particulièrement agressif envers les intrus.
                          On raconte qu'il serait né dans les profondeurs du Donjon des Abysses,
                          là où la lumière ne parvient jamais à pénétrer.
                          L'énergie mystérieuse qui règne en ces lieux aurait transformé de simples
                          organismes gélatineux en créatures imprégnées des ténèbres abyssales.`,
            health: 40,
            max_health: 40,
            attack: 25,
            defense: 20,
            experience_reward: 80
        },
        {
            slug: "dragon_lair_slime",
            name: "Slime draconique",
            description: `Une petite créature gélatineuse aux teintes rouge et orange,
                          dont le corps semble parcouru de minuscules étincelles incandescentes.
                          Sa température anormalement élevée laisse penser qu'il renferme une énergie
                          semblable à celle des flammes draconiques. Malgré sa petite taille,
                          il se montre particulièrement agressif et n'hésite pas à attaquer les aventuriers
                          qui s'approchent de lui. Les anciennes histoires racontent que ces slimes seraient
                          apparus dans les profondeurs de l'Antre du Dragon, après avoir absorbé une infime
                          partie de l'énergie ardente laissée par les dragons qui y résident.`,
            health: 45,
            max_health: 45,
            attack: 30,
            defense: 25,
            experience_reward: 90
        },
        {
            slug: "void_realm_slime",
            name: "Slime du vide",
            description: `Une petite créature gélatineuse aux teintes violettes et noires,
                          dont le corps semble déformé par une étrange énergie surnaturelle.
                          Sa silhouette change parfois légèrement de forme, comme si sa matière hésitait
                          constamment entre existence et néant. Extrêmement imprévisible, ce slime attaque
                          instinctivement toute forme de vie qui s'approche de lui.
                          Selon les rares témoignages des explorateurs ayant survécu au Royaume du Vide,
                          cette créature serait née de fragments de matière ayant été exposés à l'énergie du néant.
                          Une énergie si instable qu'elle aurait fini par donner vie à ces organismes anormaux.`,
            health: 50,
            max_health: 50,
            attack: 35,
            defense: 30,
            experience_reward: 100
        },
        {
            slug: "forest_gobelin",
            name: "Gobelin de Forêt",
            description: `Un petit humanoïde à la peau verte, doté d'une intelligence rudimentaire
                          mais d'un instinct de survie particulièrement développé.
                          Armé de vieilles armes souvent récupérées sur les aventuriers tombés au combat,
                          il compense sa faible puissance physique par sa ruse et sa connaissance du terrain.
                          Il affectionne particulièrement les embuscades et les pièges improvisés
                          pour surprendre ses adversaires. Selon les récits des explorateurs, les gobelins de forêt
                          seraient une ancienne espèce ayant élu domicile dans les profondeurs des donjons,
                          où ils auraient appris à survivre en pillant les vestiges des civilisations disparues.`,
            health: 35,
            max_health: 35,
            attack: 15,
            defense: 10,
            experience_reward: 80
        },
        {
            slug: "ruins_gobelin",
            name: "Gobelin des Ruines",
            description: `Un petit humanoïde à la peau beige, doté d'une intelligence rudimentaire
                          mais d'un instinct de survie particulièrement développé.
                          Armé de vieilles armes souvent récupérées sur les aventuriers tombés au combat,
                          il compense sa faible puissance physique par sa ruse et sa connaissance du terrain.
                          Il affectionne particulièrement les embuscades et les pièges improvisés
                          pour surprendre ses adversaires. Selon les récits des explorateurs, les gobelins des ruines
                          seraient une ancienne espèce ayant élu domicile dans les profondeurs des donjons,
                          où ils auraient appris à survivre en pillant les vestiges des civilisations disparues.`,
            health: 40,
            max_health: 40,
            attack: 25,
            defense: 20,
            experience_reward: 100
        },
        {
            slug: "citadel_gobelin",
            name: "Gobelin de la Citadelle",
            description: `Un petit humanoïde à la peau blanche, doté d'une intelligence rudimentaire
                          mais d'un instinct de survie particulièrement développé.
                          Armé de vieilles armes souvent récupérées sur les aventuriers tombés au combat,
                          il compense sa faible puissance physique par sa ruse et sa connaissance du terrain.
                          Il affectionne particulièrement les embuscades et les pièges improvisés
                          pour surprendre ses adversaires. Selon les récits des explorateurs, les gobelins de la citadelle
                          seraient une ancienne espèce ayant élu domicile dans les profondeurs des donjons,
                          où ils auraient appris à survivre en pillant les vestiges des civilisations disparues.`,
            health: 45,
            max_health: 45,
            attack: 30,
            defense: 25,
            experience_reward: 120
        },
        {
            slug: "abyss_gobelin",
            name: "Gobelin Abyssale",
            description: `Un petit humanoïde à la peau bleu, doté d'une intelligence rudimentaire
                          mais d'un instinct de survie particulièrement développé.
                          Armé de vieilles armes souvent récupérées sur les aventuriers tombés au combat,
                          il compense sa faible puissance physique par sa ruse et sa connaissance du terrain.
                          Il affectionne particulièrement les embuscades et les pièges improvisés
                          pour surprendre ses adversaires. Selon les récits des explorateurs, les gobelins des abysses
                          seraient une ancienne espèce ayant élu domicile dans les profondeurs des donjons,
                          où ils auraient appris à survivre en pillant les vestiges des civilisations disparues.`,
            health: 50,
            max_health: 50,
            attack: 35,
            defense: 30,
            experience_reward: 140
        },
        {
            slug: "dragon_lair_gobelin",
            name: "Gobelin Draconique",
            description: `Un petit humanoïde à la peau orange, doté d'une intelligence rudimentaire
                          mais d'un instinct de survie particulièrement développé.
                          Armé de vieilles armes souvent récupérées sur les aventuriers tombés au combat,
                          il compense sa faible puissance physique par sa ruse et sa connaissance du terrain.
                          Il affectionne particulièrement les embuscades et les pièges improvisés
                          pour surprendre ses adversaires. Selon les récits des explorateurs, les gobelins de l'antre du dragon
                          seraient une ancienne espèce ayant élu domicile dans les profondeurs des donjons,
                          où ils auraient appris à survivre en pillant les vestiges des civilisations disparues.`,
            health: 55,
            max_health: 55,
            attack: 40,
            defense: 35,
            experience_reward: 160
        },
        {
            slug: "void_realm_gobelin",
            name: "Gobelin du vide",
            description: `Un petit humanoïde à la peau violette, doté d'une intelligence rudimentaire
                          mais d'un instinct de survie particulièrement développé.
                          Armé de vieilles armes souvent récupérées sur les aventuriers tombés au combat,
                          il compense sa faible puissance physique par sa ruse et sa connaissance du terrain.
                          Il affectionne particulièrement les embuscades et les pièges improvisés
                          pour surprendre ses adversaires. Selon les récits des explorateurs, les gobelins du vide
                          seraient une ancienne espèce ayant élu domicile dans les profondeurs des donjons,
                          où ils auraient appris à survivre en pillant les vestiges des civilisations disparues.`,
            health: 60,
            max_health: 60,
            attack: 45,
            defense: 40,
            experience_reward: 180
        },
        {
            slug: "tough_gobelin",
            name: "Gobelin Coriace",
            description: `Une variante particulièrement rare et robuste du gobelin de forêt ordinaire,
                          reconnaissable à sa musculature développée et à son équipement souvent mieux entretenu.
                          Plus expérimenté et rusé que ses congénères, il maîtrise davantage les techniques
                          de combat et sait exploiter les faiblesses de ses adversaires.
                          Il n'hésite pas à commander les gobelins plus faibles et à organiser
                          de véritables embuscades contre les aventuriers.
                          Certains pensent que ces individus seraient les survivants des affrontements
                          les plus violents entre clans gobelins, ayant développé leur force et
                          leur intelligence au fil de nombreuses batailles.`,
            health: 80,
            max_health: 80,
            attack: 20,
            defense: 10,
            experience_reward: 100
        },
        {
            slug: "mummy_ruins",
            name: "Momie des Ruines",
            description: `Une ancienne dépouille humanoïde enveloppée de bandelettes poussiéreuses,
                          dont les interstices laissent parfois échapper une faible lueur surnaturelle.
                          Animée par une âme mystérieuse, cette créature semble avoir oublié toute trace
                          de son ancienne existence. Elle attaque sans hésitation quiconque ose troubler
                          son repos, frappant avec une force surprenante malgré son apparence délabrée.
                          Les légendes racontent qu'elle serait issue des anciennes sépultures du
                          Donjon des Ruines Englouties. Une malédiction oubliée aurait empêché son âme
                          de rejoindre l'au-delà, la condamnant à errer éternellement parmi les vestiges
                          de son ancienne civilisation.`,
            health: 80,
            max_health: 80,
            attack: 30,
            defense: 25,
            experience_reward: 150
        },
        {
            slug: "corrupt_knight_citadel",
            name: "Chevalier corrompu de la Citadelle",
            description: `Un ancien chevalier revêtu d'une armure imposante, aujourd'hui rongée par une étrange
                          corruption qui semble s'être infiltrée jusque dans ses moindres articulations.
                          Derrière son heaume brisé, aucune trace de vie ne subsiste : seule une présence
                          ténébreuse anime encore son corps. Combattant autrefois au service de la Citadelle,
                          il attaque désormais sans distinction quiconque croise son chemin.
                          Les récits les plus anciens racontent qu'un mage machiavélique aurait autrefois
                          lancé un puissant sortilège sur les défenseurs de la Citadelle.
                          Le chevalier aurait été l'une des premières victimes de cette magie noire,
                          condamné à protéger éternellement un royaume qu'il ne reconnaît plus.`,
            health: 100,
            max_health: 100,
            attack: 50,
            defense: 40,
            experience_reward: 200
        },
        {
            slug: "electric_jellyfish_abyss",
            name: "Méduse Abyssale",
            description: `Une étrange créature marine flottante, dont le corps translucide laisse apparaître
                          de fines ramifications lumineuses parcourues d'une énergie électrique.
                          Ses tentacules produisent de puissantes décharges capables de paralyser
                          ses victimes au moindre contact. Son comportement demeure difficile à prévoir,
                          car elle semble réagir instinctivement aux mouvements et aux vibrations qui l'entourent.
                          Les rares explorateurs ayant aperçu cette créature racontent qu'elle serait apparue
                          dans les profondeurs du Donjon des Abysses après la chute d'un mystérieux objet céleste.
                          Certains vont même jusqu'à prétendre qu'elle ne serait pas originaire de ce monde, mais
                          d'une planète lointaine dont elle aurait conservé d'étranges propriétés biologiques.`,
            health: 120,
            max_health: 120,
            attack: 60,
            defense: 50,
            experience_reward: 250
        },
        {
            slug: "dragon_salamender",
            name: "Salamandre draconique",
            description: `Une créature reptilienne aux allures de petit dragon,
                          dont les écailles rougeoyantes semblent conserver la chaleur d'un brasier éternel.
                          Son corps résiste aux températures extrêmes et sa peau dégage une chaleur suffisante
                          pour brûler quiconque s'en approche imprudemment.
                          Malgré sa petite taille, elle possède un tempérament particulièrement agressif
                          et attaque instinctivement tout intrus pénétrant sur son territoire.
                          Une ancienne légende raconte que cette espèce serait née de salamandres ordinaires
                          ayant péri dans les rivières de lave de l'Antre du Dragon.
                          Exposés à une énergie draconique particulièrement puissante,
                          leurs corps auraient subi une transformation irréversible,
                          donnant naissance à ces créatures mi-reptiles, mi-dragons.`,
            health: 150,
            max_health: 150,
            attack: 70,
            defense: 60,
            experience_reward: 300
        },
        {
            slug: "void_golem",
            name: "Golem du vide",
            description: `Un golem constitué d'étranges fragments de matière et de vide,
                          animé par un esprit maléfique qui sommeille en son sein.
                          Agressif et imprévisible, il attaque quiconque ose entrer en contact avec lui.
                          Selon les légendes, son origine remonterait aux profondeurs du Donjon du Vide.
                          La gravité surnaturelle qui y règne aurait désagrégé son corps de pierre,
                          jusqu'à ne laisser derrière elle que des fragments épars.
                          Mais quelque chose aurait refusé de disparaître :
                          un esprit né des vestiges du golem, qui aurait fini par reprendre possession
                          de ses débris pour donner naissance à cette créature.`,
            health: 200,
            max_health: 200,
            attack: 80,
            defense: 80,
            experience_reward: 350
        }
    ])
    .onConflict("slug")
    .merge();
};
