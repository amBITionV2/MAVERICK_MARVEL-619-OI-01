import { db } from '@/db';
import { marketplace_products } from '@/db/schema';

async function main() {
    const additionalMarketplaceProducts = [
        // SEEDS CATEGORY (8 more)
        {
            name: 'Bajra Seeds',
            name_kn: 'ಸಜ್ಜೆ ಬೀಜ',
            category: 'seeds',
            subcategory: 'millet_seeds',
            description: 'High-quality pearl millet seeds suitable for Karnataka climate. Drought-resistant variety with good yield potential. Perfect for rainfed farming.',
            created_at: new Date('2024-01-12').toISOString(),
        },
        {
            name: 'Sorghum Seeds',
            name_kn: 'ಜೋಳ ಬೀಜ',
            category: 'seeds',
            subcategory: 'cereal_seeds',
            description: 'Premium sorghum seeds with excellent drought tolerance. Suitable for both grain and fodder production in Karnataka regions.',
            created_at: new Date('2024-01-14').toISOString(),
        },
        {
            name: 'Sesame Seeds',
            name_kn: 'ಎಳ್ಳು ಬೀಜ',
            category: 'seeds',
            subcategory: 'oilseed_seeds',
            description: 'High oil content sesame seeds for cultivation. Disease-resistant variety with good market value in Karnataka.',
            created_at: new Date('2024-01-16').toISOString(),
        },
        {
            name: 'Coriander Seeds',
            name_kn: 'ಧನಿಯಾ ಬೀಜ',
            category: 'seeds',
            subcategory: 'spice_seeds',
            description: 'Premium coriander seeds for planting. High-yielding variety suitable for Karnataka spice farming with excellent aroma.',
            created_at: new Date('2024-01-18').toISOString(),
        },
        {
            name: 'Fenugreek Seeds',
            name_kn: 'ಮೆಂತ್ಯ ಬೀಜ',
            category: 'seeds',
            subcategory: 'spice_seeds',
            description: 'Quality fenugreek seeds for cultivation. Fast-growing variety with high medicinal value, popular in Karnataka farming.',
            created_at: new Date('2024-01-20').toISOString(),
        },
        {
            name: 'Niger Seeds',
            name_kn: 'ಹುಚೆಲು ಬೀಜ',
            category: 'seeds',
            subcategory: 'oilseed_seeds',
            description: 'Niger seeds for oil production cultivation. Suitable for marginal lands in Karnataka with good oil extraction percentage.',
            created_at: new Date('2024-01-22').toISOString(),
        },
        {
            name: 'Safflower Seeds',
            name_kn: 'ಕುಸುಂಬೆ ಬೀಜ',
            category: 'seeds',
            subcategory: 'oilseed_seeds',
            description: 'High-quality safflower seeds for cultivation. Drought-tolerant variety with excellent oil quality, ideal for Karnataka dry lands.',
            created_at: new Date('2024-01-24').toISOString(),
        },
        {
            name: 'Pearl Millet Seeds',
            name_kn: 'ಸಜ್ಜೆ ಬೀಜ',
            category: 'seeds',
            subcategory: 'millet_seeds',
            description: 'Premium pearl millet seeds with high nutritional value. Early maturing variety suitable for Karnataka rainfed agriculture.',
            created_at: new Date('2024-01-26').toISOString(),
        },
        
        // FERTILIZERS CATEGORY (10 more)
        {
            name: 'SSP (Single Super Phosphate)',
            name_kn: 'ಸಿಂಗಲ್ ಸೂಪರ್ ಫಾಸ್ಫೇಟ್',
            category: 'fertilizers',
            subcategory: 'phosphatic_fertilizers',
            description: 'Single Super Phosphate fertilizer providing phosphorus and sulphur. Essential for root development and flowering in Karnataka crops.',
            created_at: new Date('2024-01-28').toISOString(),
        },
        {
            name: 'Potash',
            name_kn: 'ಪೊಟಾಶ್',
            category: 'fertilizers',
            subcategory: 'potassic_fertilizers',
            description: 'Muriate of Potash fertilizer for improved fruit quality and disease resistance. Essential for sugarcane and fruit crops in Karnataka.',
            created_at: new Date('2024-01-30').toISOString(),
        },
        {
            name: 'Ammonium Sulfate',
            name_kn: 'ಅಮೋನಿಯಂ ಸಲ್ಫೇಟ್',
            category: 'fertilizers',
            subcategory: 'nitrogenous_fertilizers',
            description: 'Ammonium sulfate providing nitrogen and sulfur. Excellent for rice and tea plantations in Karnataka hill regions.',
            created_at: new Date('2024-02-01').toISOString(),
        },
        {
            name: 'NPK 12:32:16',
            name_kn: 'ಎನ್‌ಪಿಕೆ 12:32:16',
            category: 'fertilizers',
            subcategory: 'complex_fertilizers',
            description: 'Balanced NPK fertilizer with high phosphorus content. Ideal for flowering and fruit development in Karnataka horticulture.',
            created_at: new Date('2024-02-03').toISOString(),
        },
        {
            name: 'NPK 20:20:0',
            name_kn: 'ಎನ್‌ಪಿಕೆ 20:20:0',
            category: 'fertilizers',
            subcategory: 'complex_fertilizers',
            description: 'NPK fertilizer without potash, suitable for early growth stages. Perfect for vegetable cultivation in Karnataka.',
            created_at: new Date('2024-02-05').toISOString(),
        },
        {
            name: 'Micronutrient Mix',
            name_kn: 'ಸೂಕ್ಷ್ಮ ಪೋಷಕಾಂಶ ಮಿಶ್ರಣ',
            category: 'fertilizers',
            subcategory: 'micronutrient_fertilizers',
            description: 'Complete micronutrient mixture containing zinc, iron, manganese, and boron. Prevents deficiency diseases in Karnataka crops.',
            created_at: new Date('2024-02-07').toISOString(),
        },
        {
            name: 'Boron Fertilizer',
            name_kn: 'ಬೋರಾನ್ ಗೊಬ್ಬರ',
            category: 'fertilizers',
            subcategory: 'micronutrient_fertilizers',
            description: 'Boron fertilizer for improved flowering and fruit set. Essential for sunflower and cotton cultivation in Karnataka.',
            created_at: new Date('2024-02-09').toISOString(),
        },
        {
            name: 'Iron Sulfate',
            name_kn: 'ಕಬ್ಬಿಣದ ಸಲ್ಫೇಟ್',
            category: 'fertilizers',
            subcategory: 'micronutrient_fertilizers',
            description: 'Iron sulfate fertilizer to prevent iron chlorosis. Important for citrus and grape cultivation in Karnataka.',
            created_at: new Date('2024-02-11').toISOString(),
        },
        {
            name: 'Magnesium Sulfate',
            name_kn: 'ಮ್ಯಾಗ್ನೀಸಿಯಂ ಸಲ್ಫೇಟ್',
            category: 'fertilizers',
            subcategory: 'secondary_nutrient_fertilizers',
            description: 'Magnesium sulfate for chlorophyll formation and enzyme activation. Essential for cardamom and coffee in Karnataka hills.',
            created_at: new Date('2024-02-13').toISOString(),
        },
        {
            name: 'Bio-NPK',
            name_kn: 'ಜೈವಿಕ ಎನ್‌ಪಿಕೆ',
            category: 'fertilizers',
            subcategory: 'organic_fertilizers',
            description: 'Organic NPK fertilizer from natural sources. Eco-friendly option for sustainable farming practices in Karnataka.',
            created_at: new Date('2024-02-15').toISOString(),
        },

        // PESTICIDES CATEGORY (8 more)
        {
            name: 'Deltamethrin',
            name_kn: 'ಡೆಲ್ಟಾಮೆಥ್ರಿನ್',
            category: 'pesticides',
            subcategory: 'insecticides',
            description: 'Synthetic pyrethroid insecticide for controlling bollworms and aphids. Effective against major pests in Karnataka cotton and vegetables.',
            created_at: new Date('2024-02-17').toISOString(),
        },
        {
            name: 'Quinalphos',
            name_kn: 'ಕ್ವಿನಾಲ್ಫಾಸ್',
            category: 'pesticides',
            subcategory: 'insecticides',
            description: 'Organophosphate insecticide for soil and foliar application. Controls termites and root grubs in Karnataka sugarcane.',
            created_at: new Date('2024-02-19').toISOString(),
        },
        {
            name: 'Profenofos',
            name_kn: 'ಪ್ರೊಫೆನೊಫಾಸ್',
            category: 'pesticides',
            subcategory: 'insecticides',
            description: 'Contact and stomach poison insecticide. Effective against bollworms and shoot borers in Karnataka cotton and sugarcane.',
            created_at: new Date('2024-02-21').toISOString(),
        },
        {
            name: 'Atrazine',
            name_kn: 'ಅಟ್ರಾಜಿನ್',
            category: 'pesticides',
            subcategory: 'herbicides',
            description: 'Pre and post-emergence herbicide for weed control. Widely used in maize and sugarcane cultivation in Karnataka.',
            created_at: new Date('2024-02-23').toISOString(),
        },
        {
            name: 'Pendimethalin',
            name_kn: 'ಪೆಂಡಿಮೆಥಾಲಿನ್',
            category: 'pesticides',
            subcategory: 'herbicides',
            description: 'Pre-emergence herbicide for grass and broadleaf weed control. Essential for rice and wheat cultivation in Karnataka.',
            created_at: new Date('2024-02-25').toISOString(),
        },
        {
            name: 'Metalaxyl',
            name_kn: 'ಮೆಟಾಲಾಕ್ಸಿಲ್',
            category: 'pesticides',
            subcategory: 'fungicides',
            description: 'Systemic fungicide for downy mildew and late blight control. Important for potato and grape cultivation in Karnataka.',
            created_at: new Date('2024-02-27').toISOString(),
        },
        {
            name: 'Carbofuran',
            name_kn: 'ಕಾರ್ಬೊಫ್ಯುರಾನ್',
            category: 'pesticides',
            subcategory: 'insecticides',
            description: 'Carbamate insecticide and nematicide for soil application. Controls stem borers and nematodes in Karnataka rice.',
            created_at: new Date('2024-03-01').toISOString(),
        },
        {
            name: 'Triazophos',
            name_kn: 'ಟ್ರಯಾಜೊಫಾಸ್',
            category: 'pesticides',
            subcategory: 'insecticides',
            description: 'Organophosphate insecticide with contact and stomach action. Effective against bollworms in Karnataka cotton.',
            created_at: new Date('2024-03-03').toISOString(),
        },

        // TOOLS CATEGORY (5 more)
        {
            name: 'Tractor Implements',
            name_kn: 'ಟ್ರಾಕ್ಟರ್ ಉಪಕರಣಗಳು',
            category: 'tools',
            subcategory: 'mechanized_tools',
            description: 'Various tractor-mounted implements including harrows, rotavators, and sprayers. Essential for mechanized farming in Karnataka.',
            created_at: new Date('2024-03-05').toISOString(),
        },
        {
            name: 'Thresher Machine',
            name_kn: 'ಥ್ರೆಶರ್ ಯಂತ್ರ',
            category: 'tools',
            subcategory: 'harvesting_tools',
            description: 'Mechanical thresher for separating grains from stalks. Reduces labor cost and time in Karnataka grain harvesting.',
            created_at: new Date('2024-03-07').toISOString(),
        },
        {
            name: 'Chaff Cutter',
            name_kn: 'ಹುಲ್ಲು ಕತ್ತರಿಸುವ ಯಂತ್ರ',
            category: 'tools',
            subcategory: 'feed_processing_tools',
            description: 'Manual and power-operated chaff cutter for fodder preparation. Essential for dairy farming in Karnataka rural areas.',
            created_at: new Date('2024-03-09').toISOString(),
        },
        {
            name: 'Seed Drill',
            name_kn: 'ಬೀಜ ಬಿತ್ತನೆ ಯಂತ್ರ',
            category: 'tools',
            subcategory: 'planting_tools',
            description: 'Precision seed drill for uniform seed placement and spacing. Improves germination and yield in Karnataka cereal crops.',
            created_at: new Date('2024-03-11').toISOString(),
        },
        {
            name: 'Cultivator',
            name_kn: 'ಕೃಷಿ ಯಂತ್ರ',
            category: 'tools',
            subcategory: 'tillage_tools',
            description: 'Multi-purpose cultivator for secondary tillage and inter-cultivation. Essential for weed control in Karnataka farming.',
            created_at: new Date('2024-03-13').toISOString(),
        },

        // BIO-FERTILIZERS CATEGORY (new, 4 items)
        {
            name: 'Azotobacter',
            name_kn: 'ಅಜೋಟೋಬ್ಯಾಕ್ಟರ್',
            category: 'bio-fertilizers',
            subcategory: 'nitrogen_fixing_bacteria',
            description: 'Free-living nitrogen-fixing bacteria for cereal crops. Reduces nitrogen fertilizer requirement in Karnataka rice and wheat.',
            created_at: new Date('2024-03-15').toISOString(),
        },
        {
            name: 'PSB (Phosphate Solubilizing Bacteria)',
            name_kn: 'ಪಿಎಸ್‌ಬಿ (ಫಾಸ್ಫೇಟ್ ಕರಗಿಸುವ ಬ್ಯಾಕ್ಟೀರಿಯಾ)',
            category: 'bio-fertilizers',
            subcategory: 'phosphorus_solubilizing',
            description: 'Phosphate solubilizing bacteria that converts insoluble phosphates to available form. Improves phosphorus uptake in Karnataka crops.',
            created_at: new Date('2024-03-17').toISOString(),
        },
        {
            name: 'Mycorrhiza',
            name_kn: 'ಮೈಕೊರೈಜಾ',
            category: 'bio-fertilizers',
            subcategory: 'fungal_biofertilizers',
            description: 'Beneficial fungi forming symbiotic relationship with plant roots. Enhances nutrient and water absorption in Karnataka horticulture.',
            created_at: new Date('2024-03-19').toISOString(),
        },
        {
            name: 'Trichoderma',
            name_kn: 'ಟ್ರೈಕೊಡರ್ಮಾ',
            category: 'bio-fertilizers',
            subcategory: 'biocontrol_agents',
            description: 'Beneficial fungus for soil health and disease control. Protects roots from soil-borne pathogens in Karnataka organic farming.',
            created_at: new Date('2024-03-21').toISOString(),
        }
    ];

    await db.insert(marketplace_products).values(additionalMarketplaceProducts);
    
    console.log('✅ Additional marketplace products seeder completed successfully - 35 products added');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});