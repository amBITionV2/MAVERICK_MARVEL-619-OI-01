import { db } from '@/db';
import { mandi_shops } from '@/db/schema';
import { eq } from 'drizzle-orm';

async function main() {
    const shopUpdates = [
        { englishName: 'Ravi Traders', kannadaName: 'ರವಿ ಟ್ರೇಡರ್ಸ್', rating: 4.2 },
        { englishName: 'Lakshmi Commission Agents', kannadaName: 'ಲಕ್ಷ್ಮೀ ಕಮಿಷನ್ ಏಜೆಂಟ್ಸ್', rating: 4.5 },
        { englishName: 'Krishna Agricultural Services', kannadaName: 'ಕೃಷ್ಣ ಕೃಷಿ ಸೇವೆಗಳು', rating: 4.1 },
        { englishName: 'Gowda Traders', kannadaName: 'ಗೌಡ ಟ್ರೇಡರ್ಸ್', rating: 4.3 },
        { englishName: 'Mysore Agricultural Products', kannadaName: 'ಮೈಸೂರು ಕೃಷಿ ಉತ್ಪನ್ನಗಳು', rating: 4.0 },
        { englishName: 'Subramanya Commission Agents', kannadaName: 'ಸುಬ್ರಮಣ್ಯ ಕಮಿಷನ್ ಏಜೆಂಟ್ಸ್', rating: 4.4 },
        { englishName: 'Malnad Traders', kannadaName: 'ಮಲೆನಾಡು ಟ್ರೇಡರ್ಸ್', rating: 4.1 },
        { englishName: 'Hassan Agricultural Center', kannadaName: 'ಹಾಸನ ಕೃಷಿ ಕೇಂದ್ರ', rating: 3.9 },
        { englishName: 'Venkatesh Commission Agents', kannadaName: 'ವೆಂಕಟೇಶ್ ಕಮಿಷನ್ ಏಜೆಂಟ್ಸ್', rating: 4.2 },
        { englishName: 'Bangalore Grain Merchants', kannadaName: 'ಬೆಂಗಳೂರು ಧಾನ್ಯ ವ್ಯಾಪಾರಿಗಳು', rating: 4.3 },
        { englishName: 'Kaveri Agricultural Supplies', kannadaName: 'ಕಾವೇರಿ ಕೃಷಿ ಸರಬರಾಜು', rating: 3.8 },
        { englishName: 'Shree Ganesh Traders', kannadaName: 'ಶ್ರೀ ಗಣೇಶ್ ಟ್ರೇಡರ್ಸ್', rating: 4.6 },
        { englishName: 'Mangalore Spice Center', kannadaName: 'ಮಂಗಳೂರು ಮಸಾಲೆ ಕೇಂದ್ರ', rating: 4.4 },
        { englishName: 'Tungabhadra Agricultural Hub', kannadaName: 'ತುಂಗಭದ್ರಾ ಕೃಷಿ ಕೇಂದ್ರ', rating: 3.7 },
        { englishName: 'Karnataka Crop Dealers', kannadaName: 'ಕರ್ನಾಟಕ ಬೆಳೆ ವ್ಯಾಪಾರಿಗಳು', rating: 4.0 },
        { englishName: 'Shimoga Grain Market', kannadaName: 'ಶಿವಮೊಗ್ಗ ಧಾನ್ಯ ಮಾರುಕಟ್ಟೆ', rating: 4.2 },
        { englishName: 'Hubli Agricultural Services', kannadaName: 'ಹುಬ್ಳಿ ಕೃಷಿ ಸೇವೆಗಳು', rating: 3.9 },
        { englishName: 'Belgaum Commodity Exchange', kannadaName: 'ಬೆಳಗಾವಿ ಸರಕು ವಿನಿಮಯ', rating: 4.1 },
        { englishName: 'Mysuru Farmers Collective', kannadaName: 'ಮೈಸೂರು ರೈತ ಸಂಘ', rating: 4.5 },
        { englishName: 'Tumkur Seed Traders', kannadaName: 'ತುಮಕೂರು ಬೀಜ ವ್ಯಾಪಾರಿಗಳು', rating: 3.8 }
    ];

    for (const shop of shopUpdates) {
        await db.update(mandi_shops)
            .set({
                shop_name_kn: shop.kannadaName,
                rating: shop.rating
            })
            .where(eq(mandi_shops.shop_name, shop.englishName));
    }
    
    console.log('✅ Mandi shops update seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});