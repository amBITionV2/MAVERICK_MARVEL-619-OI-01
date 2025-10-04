import { db } from '@/db';
import { mandis } from '@/db/schema';
import { eq } from 'drizzle-orm';

async function main() {
    const kannadaUpdates = [
        { id: 1, name_kn: 'ಬೆಂಗಳೂರು ಎಪಿಎಂಸಿ ಮಾರುಕಟ್ಟೆ', location_kn: 'ಯಶವಂತಪುರ, ಬೆಂಗಳೂರು' },
        { id: 2, name_kn: 'ಮೈಸೂರು ಎಪಿಎಂಸಿ', location_kn: 'ಬಂಡಿಪಾಳ್ಯ, ಮೈಸೂರು' },
        { id: 3, name_kn: 'ಮಂಡ್ಯ ಎಪಿಎಂಸಿ', location_kn: 'ಮಂಡ್ಯ ಪಟ್ಟಣ' },
        { id: 4, name_kn: 'ಹುಬ್ಬಳ್ಳಿ ಎಪಿಎಂಸಿ', location_kn: 'ಗಬ್ಬೂರು, ಹುಬ್ಳಿ' },
        { id: 5, name_kn: 'ಧಾರವಾಡ ಕೃಷಿ ಮಾರುಕಟ್ಟೆ', location_kn: 'ಧಾರವಾಡ ನಗರ' },
        { id: 6, name_kn: 'ಬೆಳಗಾವಿ ಎಪಿಎಂಸಿ', location_kn: 'ತಿಲಕವಾಡಿ, ಬೆಳಗಾವಿ' },
        { id: 7, name_kn: 'ಬಾಗಲಕೋಟೆ ಕೃಷಿ ಮಾರುಕಟ್ಟೆ', location_kn: 'ಬಾಗಲಕೋಟೆ ಪಟ್ಟಣ' },
        { id: 8, name_kn: 'ಮಂಗಳೂರು ಸಗಟು ಮಾರುಕಟ್ಟೆ', location_kn: 'ಕೇಂದ್ರ ಮಾರುಕಟ್ಟೆ, ಮಂಗಳೂರು' },
        { id: 9, name_kn: 'ಉಡುಪಿ ಎಪಿಎಂಸಿ', location_kn: 'ಉಡುಪಿ ನಗರ' },
        { id: 10, name_kn: 'ಗುಲ್ಬರ್ಗಾ ಎಪಿಎಂಸಿ', location_kn: 'ಗುಲ್ಬರ್ಗ ಪಟ್ಟಣ' },
        { id: 11, name_kn: 'ರಾಯಚೂರು ಕೃಷಿ ಮಾರುಕಟ್ಟೆ', location_kn: 'ರಾಯಚೂರು ನಗರ' }
    ];

    for (const update of kannadaUpdates) {
        await db.update(mandis)
            .set({
                name_kn: update.name_kn,
                location_kn: update.location_kn
            })
            .where(eq(mandis.id, update.id));
    }
    
    console.log('✅ Mandis Kannada names and locations update completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});