import { db } from '@/db';
import { mandi_rates } from '@/db/schema';

async function main() {
    const commodities = [
        { name: 'Ragi', name_kn: 'ರಾಗಿ', minPrice: 3000, maxPrice: 3500, unit: 'quintal' },
        { name: 'Groundnut', name_kn: 'ಕಡಲೆಕಾಯಿ', minPrice: 6000, maxPrice: 7000, unit: 'quintal' },
        { name: 'Onion', name_kn: 'ಈರುಳ್ಳಿ', minPrice: 2500, maxPrice: 3500, unit: 'quintal' },
        { name: 'Tomato', name_kn: 'ಟೊಮ್ಯಾಟೊ', minPrice: 1200, maxPrice: 2000, unit: 'quintal' },
        { name: 'Paddy', name_kn: 'ಭತ್ತ', minPrice: 2000, maxPrice: 2300, unit: 'quintal' },
        { name: 'Maize', name_kn: 'ಮೆಕ್ಕೆಜೋಳ', minPrice: 1700, maxPrice: 2000, unit: 'quintal' },
        { name: 'Cotton', name_kn: 'ಹತ್ತಿ', minPrice: 6800, maxPrice: 7500, unit: 'quintal' },
        { name: 'Sunflower', name_kn: 'ಸೂರ್ಯಕಾಂತಿ', minPrice: 5500, maxPrice: 6200, unit: 'quintal' },
        { name: 'Chili', name_kn: 'ಮೆಣಸಿನಕಾಯಿ', minPrice: 8000, maxPrice: 10000, unit: 'quintal' },
        { name: 'Turmeric', name_kn: 'ಅರಿಶಿನ', minPrice: 7000, maxPrice: 8500, unit: 'quintal' },
        { name: 'Coconut', name_kn: 'ತೆಂಗಿನಕಾಯಿ', minPrice: 3000, maxPrice: 4000, unit: 'per 100 pieces' },
        { name: 'Arecanut', name_kn: 'ಅಡಿಕೆ', minPrice: 35000, maxPrice: 42000, unit: 'quintal' },
        { name: 'Coffee', name_kn: 'ಕಾಫಿ', minPrice: 6000, maxPrice: 7500, unit: 'quintal' },
        { name: 'Pepper', name_kn: 'ಮೆಣಸು', minPrice: 45000, maxPrice: 55000, unit: 'kg' },
        { name: 'Banana', name_kn: 'ಬಾಳೆಹಣ್ಣು', minPrice: 800, maxPrice: 1500, unit: 'per 100 pieces' }
    ];

    const mandis = [
        { id: 1, name: 'Bengaluru APMC', name_kn: 'ಬೆಂಗಳೂರು ಎಪಿಎಮ್ಸಿ' },
        { id: 2, name: 'Mysuru APMC', name_kn: 'ಮೈಸೂರು ಎಪಿಎಮ್ಸಿ' },
        { id: 3, name: 'Hubballi APMC', name_kn: 'ಹುಬ್ಬಳ್ಳಿ ಎಪಿಎಮ್ಸಿ' },
        { id: 4, name: 'Belagavi APMC', name_kn: 'ಬೆಳಗಾವಿ ಎಪಿಎಮ್ಸಿ' },
        { id: 5, name: 'Gulbarga APMC', name_kn: 'ಗುಲ್ಬರ್ಗಾ ಎಪಿಎಮ್ಸಿ' },
        { id: 6, name: 'Davangere APMC', name_kn: 'ದಾವಣಗೆರೆ ಎಪಿಎಮ್ಸಿ' },
        { id: 7, name: 'Ballari APMC', name_kn: 'ಬಳ್ಳಾರಿ ಎಪಿಎಮ್ಸಿ' },
        { id: 8, name: 'Mangaluru APMC', name_kn: 'ಮಂಗಳೂರು ಎಪಿಎಮ್ಸಿ' },
        { id: 9, name: 'Shivamogga APMC', name_kn: 'ಶಿವಮೊಗ್ಗ ಎಪಿಎಮ್ಸಿ' },
        { id: 10, name: 'Tumakuru APMC', name_kn: 'ತುಮಕೂರು ಎಪಿಎಮ್ಸಿ' },
        { id: 11, name: 'Hassan APMC', name_kn: 'ಹಾಸನ ಎಪಿಎಮ್ಸಿ' },
        { id: 12, name: 'Chikkamagaluru APMC', name_kn: 'ಚಿಕ್ಕಮಗಳೂರು ಎಪಿಎಮ್ಸಿ' }
    ];

    const shops = [
        { id: 1, name: 'Karnataka Traders', name_kn: 'ಕರ್ನಾಟಕ ಟ್ರೇಡರ್ಸ್' },
        { id: 2, name: 'Mysore Agro Center', name_kn: 'ಮೈಸೂರು ಅಗ್ರೋ ಸೆಂಟರ್' },
        { id: 3, name: 'Hubballi Grain Mart', name_kn: 'ಹುಬ್ಬಳ್ಳಿ ಧಾನ್ಯ ಮಾರುಕಟ್ಟೆ' },
        { id: 4, name: 'Belagavi Commodity Hub', name_kn: 'ಬೆಳಗಾವಿ ಸರಕು ಕೇಂದ್ರ' },
        { id: 5, name: 'North Karnataka Traders', name_kn: 'ಉತ್ತರ ಕರ್ನಾಟಕ ಟ್ರೇಡರ್ಸ್' },
        { id: 6, name: 'Davangere Agri Suppliers', name_kn: 'ದಾವಣಗೆರೆ ಕೃಷಿ ಪೂರೈಕೆದಾರರು' },
        { id: 7, name: 'Ballari Commodities', name_kn: 'ಬಳ್ಳಾರಿ ಸರಕುಗಳು' },
        { id: 8, name: 'Coastal Agro Traders', name_kn: 'ಕರಾವಳಿ ಅಗ್ರೋ ಟ್ರೇಡರ್ಸ್' },
        { id: 9, name: 'Western Ghats Traders', name_kn: 'ಪಶ್ಚಿಮ ಘಟ್ಟ ಟ್ರೇಡರ್ಸ್' },
        { id: 10, name: 'Tumakuru Farmers Market', name_kn: 'ತುಮಕೂರು ರೈತರ ಮಾರುಕಟ್ಟೆ' },
        { id: 11, name: 'Hassan Coffee Trading', name_kn: 'ಹಾಸನ ಕಾಫಿ ವ್ಯಾಪಾರ' },
        { id: 12, name: 'Malnad Spice Center', name_kn: 'ಮಲೆನಾಡು ಮಸಾಲೆ ಕೇಂದ್ರ' },
        { id: 13, name: 'Karnataka Organic Store', name_kn: 'ಕರ್ನಾಟಕ ಸಾವಯವ ಅಂಗಡಿ' },
        { id: 14, name: 'South Karnataka Marts', name_kn: 'ದಕ್ಷಿಣ ಕರ್ನಾಟಕ ಮಾರ್ಟ್ಸ್' },
        { id: 15, name: 'Premium Agro Products', name_kn: 'ಪ್ರೀಮಿಯಂ ಅಗ್ರೋ ಉತ್ಪನ್ನಗಳು' }
    ];

    const qualityGrades = ['A', 'B', 'C'];
    const sampleData = [];

    function getRandomPrice(minPrice, maxPrice) {
        return Math.floor(Math.random() * (maxPrice - minPrice + 1)) + minPrice;
    }

    function getRandomVariation(basePrice, percentage) {
        const variation = basePrice * (percentage / 100);
        return Math.floor(basePrice + (Math.random() * variation * 2) - variation);
    }

    function getDateString(daysAgo) {
        const date = new Date();
        date.setDate(date.getDate() - daysAgo);
        return date.toISOString().split('T')[0];
    }

    // Generate entries for the last 30 days
    for (let day = 0; day < 30; day++) {
        const currentDate = getDateString(day);
        
        // For each day, generate entries for random commodities in different mandis
        const dailyEntries = Math.floor(Math.random() * 10) + 15; // 15-25 entries per day
        
        for (let entry = 0; entry < dailyEntries; entry++) {
            const commodity = commodities[Math.floor(Math.random() * commodities.length)];
            const mandi = mandis[Math.floor(Math.random() * mandis.length)];
            const shop = shops[Math.floor(Math.random() * shops.length)];
            
            const openingPrice = getRandomPrice(commodity.minPrice, commodity.maxPrice);
            const closingPrice = getRandomVariation(openingPrice, 5);
            const modalPrice = Math.floor((openingPrice + closingPrice) / 2);
            const quantityTraded = Math.floor(Math.random() * 451) + 50; // 50-500 quintals
            const qualityGrade = qualityGrades[Math.floor(Math.random() * qualityGrades.length)];
            
            sampleData.push({
                mandi_id: mandi.id,
                shop_id: shop.id,
                commodity: commodity.name,
                commodity_kn: commodity.name_kn,
                opening_price: openingPrice,
                closing_price: closingPrice,
                modal_price: modalPrice,
                quantity_traded: quantityTraded,
                unit: commodity.unit,
                quality_grade: qualityGrade,
                date: currentDate,
                mandi_name: mandi.name,
                mandi_name_kn: mandi.name_kn,
                shop_name: shop.name,
                shop_name_kn: shop.name_kn,
                created_at: new Date().toISOString()
            });
        }
    }

    // Add some additional specific commodity entries to ensure variety
    const specialCommodities = ['Arecanut', 'Pepper', 'Coffee'];
    specialCommodities.forEach(commodityName => {
        const commodity = commodities.find(c => c.name === commodityName);
        if (commodity) {
            for (let i = 0; i < 20; i++) {
                const mandi = mandis[Math.floor(Math.random() * mandis.length)];
                const shop = shops[Math.floor(Math.random() * shops.length)];
                const dateOffset = Math.floor(Math.random() * 30);
                
                const openingPrice = getRandomPrice(commodity.minPrice, commodity.maxPrice);
                const closingPrice = getRandomVariation(openingPrice, 3);
                const modalPrice = Math.floor((openingPrice + closingPrice) / 2);
                const quantityTraded = Math.floor(Math.random() * 201) + 25; // 25-225 for high-value items
                const qualityGrade = qualityGrades[Math.floor(Math.random() * qualityGrades.length)];
                
                sampleData.push({
                    mandi_id: mandi.id,
                    shop_id: shop.id,
                    commodity: commodity.name,
                    commodity_kn: commodity.name_kn,
                    opening_price: openingPrice,
                    closing_price: closingPrice,
                    modal_price: modalPrice,
                    quantity_traded: quantityTraded,
                    unit: commodity.unit,
                    quality_grade: qualityGrade,
                    date: getDateString(dateOffset),
                    mandi_name: mandi.name,
                    mandi_name_kn: mandi.name_kn,
                    shop_name: shop.name,
                    shop_name_kn: shop.name_kn,
                    created_at: new Date().toISOString()
                });
            }
        }
    });

    await db.insert(mandi_rates).values(sampleData);
    
    console.log(`✅ Mandi rates seeder completed successfully with ${sampleData.length} entries`);
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});