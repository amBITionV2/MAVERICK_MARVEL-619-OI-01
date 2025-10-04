import { db } from '@/db';
import { product_listings } from '@/db/schema';
import { eq } from 'drizzle-orm';

async function main() {
    // Get all existing product listings
    const existingListings = await db.select().from(product_listings);
    
    if (existingListings.length === 0) {
        console.log('No existing product listings found to update');
        return;
    }

    // Mapping for vendor names and locations
    const vendorNameMappings: Record<string, string> = {
        'Karnataka Seeds Cooperative': 'ಕರ್ನಾಟಕ ಬೀಜ ಸಹಕಾರ ಸಂಸ್ಥೆ',
        'SMS Agricultural Inputs': 'SMS ಕೃಷಿ ಇನ್‌ಪುಟ್ಸ್',
        'Green Valley Farm Supplies': 'ಗ್ರೀನ್ ವ್ಯಾಲಿ ಫಾರ್ಮ್ ಸಪ್ಲೈಸ್',
        'Raitha Bhandara': 'ರೈತ ಭಂಡಾರ',
        'Modern Agro Center': 'ಮಾಡರ್ನ್ ಅಗ್ರೋ ಸೆಂಟರ್',
        'Krishna Fertilizers': 'ಕೃಷ್ಣ ಫರ್ಟಿಲೈಜರ್ಸ್',
        'Organic Growers Association': 'ಆರ್ಗ್ಯಾನಿಕ್ ಗ್ರೋವರ್ಸ್ ಅಸೋಸಿಯೇಷನ್',
        'Farmers Choice Supplies': 'ಫಾರ್ಮರ್ಸ್ ಚಾಯ್ಸ್ ಸಪ್ಲೈಸ್'
    };

    const locationMappings: Record<string, string> = {
        'Mysuru': 'ಮೈಸೂರು',
        'Bengaluru': 'ಬೆಂಗಳೂರು',
        'Hubli': 'ಹುಬ್ಳಿ',
        'Dharwad': 'ಧಾರವಾಡ',
        'Mangaluru': 'ಮಂಗಳೂರು',
        'Belgaum': 'ಬೆಳಗಾವಿ',
        'Gulbarga': 'ಗುಲ್ಬರ್ಗಾ',
        'Davangere': 'ದಾವಣಗೆರೆ',
        'Bellary': 'ಬಳ್ಳಾರಿ',
        'Bijapur': 'ಬಿಜಾಪುರ',
        'Shimoga': 'ಶಿವಮೊಗ್ಗ',
        'Tumkur': 'ತುಮಕೂರು',
        'Raichur': 'ರಾಯಚೂರು',
        'Hassan': 'ಹಾಸನ',
        'Chikmagalur': 'ಚಿಕ್ಮಗಳೂರು'
    };

    // Generate Karnataka phone numbers
    const generatePhoneNumber = (): string => {
        const prefixes = ['9845', '9844', '9880', '9886', '9900', '9901', '9902', '9972', '9980', '9986'];
        const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
        const suffix = Math.floor(Math.random() * 900000 + 100000);
        return `+91 ${prefix} ${suffix}`;
    };

    // Function to determine stock based on category
    const getStockByCategory = (sellerName: string): number => {
        const lowerName = sellerName.toLowerCase();
        if (lowerName.includes('seed') || lowerName.includes('ಬೀಜ')) {
            return Math.floor(Math.random() * 151) + 50; // 50-200
        } else if (lowerName.includes('fertilizer') || lowerName.includes('ಫರ್ಟಿಲೈಜರ್')) {
            return Math.floor(Math.random() * 801) + 200; // 200-1000
        } else if (lowerName.includes('tool') || lowerName.includes('equipment')) {
            return Math.floor(Math.random() * 81) + 20; // 20-100
        } else {
            return Math.floor(Math.random() * 301) + 100; // 100-400 (general)
        }
    };

    // Update each listing
    for (const listing of existingListings) {
        const vendorName = listing.seller_name;
        const vendorNameKn = vendorNameMappings[vendorName] || `${vendorName} (ಭಾಷಾಂತರ ಅಗತ್ಯ)`;
        
        const location = listing.seller_location;
        const locationKn = locationMappings[location] || `${location} (ಭಾಷಾಂತರ ಅಗತ್ಯ)`;
        
        const phoneNumber = generatePhoneNumber();
        const stockAvailable = getStockByCategory(vendorName);

        await db.update(product_listings)
            .set({
                vendor_name: vendorName,
                vendor_name_kn: vendorNameKn,
                location: location,
                location_kn: locationKn,
                phone: phoneNumber,
                stock_available: stockAvailable
            })
            .where(eq(product_listings.id, listing.id));
    }

    console.log(`✅ Updated ${existingListings.length} product listings with vendor details, locations, phone numbers, and stock availability`);
}

main().catch((error) => {
    console.error('❌ Product listings update seeder failed:', error);
});