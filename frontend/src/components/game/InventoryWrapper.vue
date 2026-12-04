<script setup>

    import { computed } from 'vue'; // Importez computed

    const props = defineProps({
        userInventory: {
            type: Array,
            required: true
        },
        itemSelected: {
            type: [Object, null],
            required: true
        }
    });

    const emit = defineEmits(['select-item']);

    const handleItemClick = (item) => {
        emit('select-item', item);
    };

    // Calcule le nombre de cases vides nécessaires
    const emptySlotsCount = computed(() => {

        const currentCount = props.userInventory.length;
        const minSlots = 25; // Votre minimum actuel
        
        // On prend le plus grand entre 25 et le prochain multiple de 5
        const targetCount = Math.max(minSlots, Math.ceil(currentCount / 5) * 5);
        
        return targetCount - currentCount;
    });

</script>

<template>
    
    <div class="inventory-grid" @click="$emit('select-item', null)" @click.stop>

        <div
            v-for="item in userInventory"
            :key="item.item_id"
            @click.stop="handleItemClick(item)"
            class="inventory-card"
            :class="{ 'selected': itemSelected?.item_id === item.item_id }"
        >
            <img
                v-if="item.image_url"
                :src="item.image_url"
                :alt="`Image de ${item.name}`"
                loading="lazy"
                width="80"
                height="80"
            >

            <span v-else class="inventory-placeholder" aria-hidden="true">❔</span>

            <span class="inventory-name">{{ item.name }}</span>

            <span>x({{ item.quantity }})</span>

        </div>

        <div 
            v-for="n in emptySlotsCount" 
            :key="'empty-' + n"
            class="inventory-slot-empty"
        ></div>

        <slot/>

    </div>

</template>

<style scoped>

    .inventory-grid {
        height: 100%;
        width: 100%;
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        grid-auto-rows: 110px;
        gap: 20px;
        padding: 10px;
        justify-items: stretch;
        align-content: space-evenly;
        align-items: stretch;
        justify-content: center;
    }

    .inventory-card {
        width: auto;
        height: auto;
        background: linear-gradient(145deg, #2c2c2c, #1a1a1a);
        border: 1px solid #444;
        border-radius: 5px;
        padding: 5px;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        cursor: pointer;
        justify-content: center;
    }

    .inventory-card:hover, .inventory-card:focus-visible, .inventory-card.selected {
        transform: translateY(-4px);
        border-color: #f39c12; /* Orange/Jaune */
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.4);
        outline: none; /* Optionnel : pour éviter les bordures par défaut */
    }

    .inventory-card.selected {
        border-width: 2px;
        background: linear-gradient(145deg, #d2d2d2, #7a7373);
    }

    .inventory-card img {
        display: grid;
        width: 60px;
        height: 60px;
        place-items: center;
        border-radius: 10px;
        background: rgb(255 255 255 / 8%);
        object-fit: contain;
        filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.5));
        margin-bottom: 8px;
    }

    .inventory-slot-empty {
        width: auto;
        height: auto;
        background: rgba(255, 255, 255, 0.05);
        border: 2px dashed #444;
        border-radius: 5px;
        box-sizing: border-box;
    }

    .inventory-placeholder {
        font-size: 2rem;
    }

    .inventory-name {
        font-family: cursive;
        font-size: 0.80rem;
        font-weight: bolder;
        color: #ffe5a3;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
    }

    .inventory-card span:last-child {
        font-family: cursive;
        position: absolute;
        top: 8px;
        right: 8px;
        background: rgba(0, 0, 0, 0.7);
        padding: 2px 6px;
        border-radius: 4px;
        font-size: 0.75rem;
        color: #ffcc00;
    }

    .inventory-prompt {
        color: #d7e5f5;
        font-size: 0.9rem;
    }

    @media (max-width: 640px) {

        .inventory-grid {
            grid-template-columns: repeat(1, 1fr);
            align-content: start;
            gap: 10px;
        }

        .inventory-grid::after {
            content: "";
            grid-column: 1 / -1;
            height: 10px;
        }

    }

</style>
