import { db } from '@/db';
import { medicines } from '@/db/schema';
import { eq } from 'drizzle-orm';

async function main() {
    const medicineUpdates = [
        {
            id: 1,
            name_kn: 'ಬೇವಿನ ಎಣ್ಣೆ',
            description: 'Natural organic insecticide extracted from neem seeds. Effective against aphids, thrips, whiteflies, and various soft-bodied insects. Contains azadirachtin which disrupts insect feeding and growth. Safe for beneficial insects when used properly. Biodegradable and environmentally friendly option for sustainable farming practices.',
            description_kn: 'ಬೇವಿನ ಬೀಜಗಳಿಂದ ಹೊರತೆಗೆದ ನೈಸರ್ಗಿಕ ಕೀಟನಾಶಕ. ಚಿಕ್ಕ ಹುಳುಗಳು, ಎಲೆ ಹುಳುಗಳು ಮತ್ತು ಬಿಳಿ ನೊಣಗಳ ವಿರುದ್ಧ ಪರಿಣಾಮಕಾರಿ. ಪರಿಸರ ಸ್ನೇಹಿ ಮತ್ತು ಸುರಕ್ಷಿತ.',
            usage_instructions: 'Mix 3-5 ml per liter of water. Spray during early morning or evening hours. Apply every 7-10 days or as needed. Ensure complete coverage of plant surfaces including undersides of leaves. Avoid application during flowering period to protect pollinators.',
            usage_instructions_kn: 'ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 3-5 ಮಿಲಿ ಬೆರೆಸಿ. ಮುಂಜಾನೆ ಅಥವಾ ಸಂಜೆ ಸಿಂಪಡಿಸಿ. 7-10 ದಿನಗಳಿಗೊಮ್ಮೆ ಬಳಸಿ. ಹೂವು ಬಂದಾಗ ಬಳಸಬೇಡಿ.'
        },
        {
            id: 2,
            name_kn: 'ಹೊಂಗೆ ಎಣ್ಣೆ',
            description: 'Karanj oil derived from Pongamia seeds, highly effective against stem borers, caterpillars, and leaf miners. Contains karanjin and other compounds that provide systemic protection. Excellent for controlling lepidopteran pests in crops like rice, sugarcane, and cotton. Long-lasting residual effect with minimal environmental impact.',
            description_kn: 'ಹೊಂಗೆ ಬೀಜಗಳಿಂದ ತಯಾರಿಸಿದ ಎಣ್ಣೆ. ಕಾಂಡ ಕೊರೆಯುವ ಹುಳು, ಮಗ್ಗದ ಹುಳು ವಿರುದ್ಧ ಪರಿಣಾಮಕಾರಿ. ಅಕ್ಕಿ, ಕಬ್ಬು, ಹತ್ತಿಗೆ ಉತ್ತಮ.',
            usage_instructions: 'Dilute 4-6 ml per liter of water. Spray thoroughly on affected plant parts. Apply at early pest infestation stage for best results. Can be tank-mixed with other compatible organic inputs. Reapply after heavy rains.',
            usage_instructions_kn: 'ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 4-6 ಮಿಲಿ ಬೆರೆಸಿ. ಹುಳು ಸೋಂಕಿನ ಆರಂಭದಲ್ಲಿ ಸಿಂಪಡಿಸಿ. ಮಳೆಯ ನಂತರ ಮರುಸಿಂಪಡಣೆ ಮಾಡಿ.'
        },
        {
            id: 3,
            name_kn: 'ಅರಿಶಿನ ಸಾರ',
            description: 'Turmeric extract with strong antibacterial and antifungal properties. Contains curcumin which helps prevent and control bacterial leaf spot, powdery mildew, and other fungal diseases. Natural growth enhancer that boosts plant immunity. Safe for organic cultivation and beneficial for soil health.',
            description_kn: 'ಅರಿಶಿನದಿಂದ ತಯಾರಿಸಿದ ಸಾರ. ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮತ್ತು ಶಿಲೀಂಧ್ರ ರೋಗಗಳ ವಿರುದ್ಧ ಪರಿಣಾಮಕಾರಿ. ಸಸ್ಯದ ರೋಗ ನಿರೋಧಕ ಶಕ್ತಿ ಹೆಚ್ಚಿಸುತ್ತದೆ.',
            usage_instructions: 'Mix 2-3 grams per liter of water. Add a few drops of liquid soap for better adhesion. Spray on foliage during cooler parts of the day. Use as preventive treatment every 15 days. Can be combined with other organic fungicides.',
            usage_instructions_kn: 'ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 2-3 ಗ್ರಾಂ ಬೆರೆಸಿ. ದ್ರವ ಸಾಬೂನು ಸೇರಿಸಿ. 15 ದಿನಗಳಿಗೊಮ್ಮೆ ತಡೆಗಟ್ಟುವಿಕೆಗಾಗಿ ಬಳಸಿ.'
        },
        {
            id: 4,
            name_kn: 'ತುಳಸಿ ಸಾರ',
            description: 'Holy basil extract rich in eugenol and other essential compounds. Effective natural repellent against various insect pests including aphids, spider mites, and mosquitoes. Has antimicrobial properties that help control plant diseases. Promotes healthy plant growth and enhances natural defense mechanisms.',
            description_kn: 'ತುಳಸಿಯಿಂದ ತಯಾರಿಸಿದ ಸಾರ. ಕೀಟಗಳ ವಿರುದ್ಧ ನೈಸರ್ಗಿಕ ನಿವಾರಕ. ಸಸ್ಯದ ರೋಗ ನಿರೋಧಕ ಶಕ್ತಿ ಹೆಚ್ಚಿಸುತ್ತದೆ.',
            usage_instructions: 'Dilute 5-8 ml per liter of water. Spray weekly as preventive measure. Apply during early morning or late evening. Focus on new growth and undersides of leaves. Safe for frequent applications without phytotoxicity concerns.',
            usage_instructions_kn: 'ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 5-8 ಮಿಲಿ ಬೆರೆಸಿ. ವಾರಕ್ಕೊಮ್ಮೆ ತಡೆಗಟ್ಟುವಿಕೆಗಾಗಿ ಸಿಂಪಡಿಸಿ. ಎಲೆಗಳ ಕೆಳಭಾಗದಲ್ಲಿ ಚೆನ್ನಾಗಿ ಸಿಂಪಡಿಸಿ.'
        },
        {
            id: 5,
            name_kn: 'ಬೆಳ್ಳುಳ್ಳಿ ಸಾರ',
            description: 'Concentrated garlic extract containing allicin and sulfur compounds. Powerful natural pesticide effective against soft-bodied insects, nematodes, and various fungal pathogens. Acts as systemic acquired resistance inducer. Improves plant vigor and provides protection against multiple stress factors.',
            description_kn: 'ಬೆಳ್ಳುಳ್ಳಿಯಿಂದ ತಯಾರಿಸಿದ ಸಾರ. ಮೃದು ಕೀಟಗಳು ಮತ್ತು ಶಿಲೀಂಧ್ರ ರೋಗಗಳ ವಿರುದ್ಧ ಪರಿಣಾಮಕಾರಿ. ಸಸ್ಯದ ಬಲವನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.',
            usage_instructions: 'Mix 10-15 ml per liter of water. Allow to stand for 30 minutes before application. Spray during cooler hours to prevent leaf burn. Effective against aphids, thrips, and early blight. Reapply every 5-7 days during pest pressure.',
            usage_instructions_kn: 'ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 10-15 ಮಿಲಿ ಬೆರೆಸಿ. 30 ನಿಮಿಷ ಇಟ್ಟು ನಂತರ ಸಿಂಪಡಿಸಿ. ಕೀಟಗಳ ಸೋಂಕಿನ ಸಮಯದಲ್ಲಿ 5-7 ದಿನಗಳಿಗೊಮ್ಮೆ ಬಳಸಿ.'
        },
        {
            id: 6,
            name_kn: 'ತುಪ್ಪ ಸೀಸ',
            description: 'Copper sulfate pentahydrate fungicide for controlling bacterial and fungal diseases in crops. Highly effective against downy mildew, bacterial blight, and copper-deficient conditions. Provides both preventive and curative action. Essential for organic farming when used within prescribed limits.',
            description_kn: 'ತಾಮ್ರದ ಸಲ್ಫೇಟ್ ಶಿಲೀಂಧ್ರನಾಶಕ. ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮತ್ತು ಶಿಲೀಂಧ್ರ ರೋಗಗಳ ವಿರುದ್ಧ ಪರಿಣಾಮಕಾರಿ. ತಡೆಗಟ್ಟುವ ಮತ್ತು ಗುಣಪಡಿಸುವ ಕ್ರಿಯೆ.',
            usage_instructions: 'Dissolve 2-3 grams per liter of water. Add lime to prevent phytotoxicity. Spray early morning with proper protective equipment. Do not mix with alkaline products. Apply at first sign of disease symptoms.',
            usage_instructions_kn: 'ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 2-3 ಗ್ರಾಂ ಕರಗಿಸಿ. ಸುಣ್ಣ ಸೇರಿಸಿ. ರಕ್ಷಣಾ ಸಲಕರಣೆಗಳೊಂದಿಗೆ ಬಳಸಿ. ರೋಗದ ಮೊದಲ ಚಿಹ್ನೆಗಳಲ್ಲಿ ಸಿಂಪಡಿಸಿ.'
        },
        {
            id: 7,
            name_kn: 'ಸುಣ್ಣ ನೀರು',
            description: 'Lime solution for pH adjustment and disease control in agricultural applications. Helps control fungal diseases, improves soil structure, and provides calcium nutrition to plants. Natural alkaline solution that neutralizes soil acidity and enhances nutrient availability.',
            description_kn: 'ಸುಣ್ಣದ ದ್ರಾವಣ ಪಿಎಚ್ ಸರಿಪಡಿಸಲು ಮತ್ತು ರೋಗ ನಿಯಂತ್ರಣಕ್ಕೆ. ಮಣ್ಣಿನ ಆಮ್ಲತೆ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ. ಕ್ಯಾಲ್ಸಿಯಂ ಪೋಷಕಾಂಶ ಒದಗಿಸುತ್ತದೆ.',
            usage_instructions: 'Mix 1-2 grams per liter of water for foliar spray. For soil application, apply 200-500 kg per hectare based on soil test. Always test on small area first. Do not apply during hot sunny conditions.',
            usage_instructions_kn: 'ಎಲೆ ಸಿಂಪಡಣೆಗೆ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 1-2 ಗ್ರಾಂ. ಮಣ್ಣಿಗೆ ಹೆಕ್ಟೇರಿಗೆ 200-500 ಕೆಜಿ. ಬಿಸಿಲಿನ ಸಮಯದಲ್ಲಿ ಬಳಸಬೇಡಿ.'
        },
        {
            id: 8,
            name_kn: 'ಹಸಿರು ಎಲೆ ಮಿಶ್ರಣ',
            description: 'Fermented green leaf extract rich in nutrients and growth promoting substances. Made from locally available green leaves like neem, pongamia, and other beneficial plants. Provides slow-release nutrition, improves soil microbial activity, and enhances plant immunity naturally.',
            description_kn: 'ಹಸಿರು ಎಲೆಗಳಿಂದ ತಯಾರಿಸಿದ ಹುದುಗಿದ ಮಿಶ್ರಣ. ಪೋಷಕಾಂಶಗಳು ಮತ್ತು ಬೆಳವಣಿಗೆ ಉತ್ತೇಜಕಗಳಿಂದ ಭರಪೂರ. ಮಣ್ಣಿನ ಸೂಕ್ಷ್ಮಜೀವಿ ಚಟುವಟಿಕೆ ಹೆಚ್ಚಿಸುತ್ತದೆ.',
            usage_instructions: 'Dilute 1:10 with water before application. Filter the solution to remove solid particles. Apply as soil drench or foliar spray. Use within 3 days of preparation. Apply every 15-20 days during growing season.',
            usage_instructions_kn: '1:10 ಅನುಪಾತದಲ್ಲಿ ನೀರು ಸೇರಿಸಿ. ಘನ ಕಣಗಳನ್ನು ಶೋಧಿಸಿ. ಬೆಳವಣಿಗೆಯ ಕಾಲದಲ್ಲಿ 15-20 ದಿನಗಳಿಗೊಮ್ಮೆ ಬಳಸಿ.'
        },
        {
            id: 9,
            name_kn: 'ಮೆಂತ್ಯ ಎಣ್ಣೆ',
            description: 'Fenugreek oil extract with natural growth regulatory properties. Contains compounds that help in pest control and plant growth enhancement. Effective against sucking pests and provides micronutrient benefits. Improves seed germination and overall plant health when used regularly.',
            description_kn: 'ಮೆಂತ್ಯದಿಂದ ತಯಾರಿಸಿದ ಎಣ್ಣೆ. ನೈಸರ್ಗಿಕ ಬೆಳವಣಿಗೆ ನಿಯಂತ್ರಕ ಗುಣಗಳು. ಹೀರುವ ಕೀಟಗಳ ವಿರುದ್ಧ ಪರಿಣಾಮಕಾರಿ. ಬೀಜ ಮೊಳಕೆಯೊಡೆಯುವಿಕೆ ಸುಧಾರಿಸುತ್ತದೆ.',
            usage_instructions: 'Mix 3-4 ml per liter of water. Apply during vegetative growth stage for best results. Spray on both upper and lower leaf surfaces. Compatible with most organic inputs. Avoid application during flowering to prevent interference with pollination.',
            usage_instructions_kn: 'ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 3-4 ಮಿಲಿ ಬೆರೆಸಿ. ಸಸ್ಯದ ಬೆಳವಣಿಗೆಯ ಹಂತದಲ್ಲಿ ಬಳಸಿ. ಹೂವಿನ ಸಮಯದಲ್ಲಿ ಬಳಸಬೇಡಿ.'
        },
        {
            id: 10,
            name_kn: 'ಕರಿ ಬೇವು ಎಣ್ಣೆ',
            description: 'Curry leaf oil rich in carbazole compounds with strong insecticidal and antimicrobial properties. Traditional remedy for controlling various garden pests and diseases. Provides natural fragrance that repels many insects while being safe for beneficial organisms.',
            description_kn: 'ಕರಿಬೇವಿನ ಎಣ್ಣೆ ಕೀಟನಾಶಕ ಮತ್ತು ರೋಗನಾಶಕ ಗುಣಗಳು. ಸಾಂಪ್ರದಾಯಿಕ ನೈಸರ್ಗಿಕ ಔಷಧಿ. ಲಾಭಕಾರಿ ಕೀಟಗಳಿಗೆ ಸುರಕ್ಷಿತ.',
            usage_instructions: 'Dilute 4-5 ml per liter of water. Add natural emulsifier for better mixing. Apply weekly during pest active periods. Most effective against soft-bodied insects and early stage caterpillars. Store in cool, dark place.',
            usage_instructions_kn: 'ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 4-5 ಮಿಲಿ ಬೆರೆಸಿ. ಕೀಟಗಳ ಸಕ್ರಿಯ ಅವಧಿಯಲ್ಲಿ ವಾರಕ್ಕೊಮ್ಮೆ ಸಿಂಪಡಿಸಿ. ತಂಪಾದ ಸ್ಥಳದಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ.'
        },
        {
            id: 11,
            name_kn: 'ಎರಡು ಮೆಣಸಿನ ಮಿಶ್ರಣ',
            description: 'Hot pepper spray made from various chili varieties, effective organic pest deterrent. Contains capsaicin which irritates soft-bodied pests and mammals. Natural alternative to chemical repellents for protecting crops from various herbivorous pests and animals.',
            description_kn: 'ವಿವಿಧ ಮೆಣಸಿನಕಾಯಿಗಳಿಂದ ತಯಾರಿಸಿದ ಮಿಶ್ರಣ. ಕ್ಯಾಪ್ಸೈಸಿನ್ ಇರುವುದರಿಂದ ಕೀಟಗಳನ್ನು ಓಡಿಸುತ್ತದೆ. ಪ್ರಾಣಿಗಳ ಆಕ್ರಮಣದಿಂದ ರಕ್ಷಿಸುತ್ತದೆ.',
            usage_instructions: 'Blend peppers with water, strain and dilute 1:5. Add few drops of liquid soap. Wear gloves and avoid contact with eyes. Apply around crop borders and on affected plants. Reapply after rain or heavy irrigation.',
            usage_instructions_kn: 'ಮೆಣಸಿನಕಾಯಿಗಳನ್ನು ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ 1:5 ಅನುಪಾತದಲ್ಲಿ ದ್ರವೀಕರಿಸಿ. ಕೈಗವಸು ಧರಿಸಿ ಬಳಸಿ. ಮಳೆಯ ನಂತರ ಮರುಸಿಂಪಡಣೆ ಮಾಡಿ.'
        },
        {
            id: 12,
            name_kn: 'ಸಾವಯವ ಸಲ್ಫರ್',
            description: 'Organic sulfur compound for controlling powdery mildew, rust, and other fungal diseases. Essential micronutrient that improves plant metabolism and oil content in crops. Provides both nutritional and protective benefits with minimal environmental impact.',
            description_kn: 'ಸಾವಯವ ಸಲ್ಫರ್ ಪುಡಿಮುಸಿ, ತುಕ್ಕು ಮತ್ತು ಇತರ ಶಿಲೀಂಧ್ರ ರೋಗಗಳ ವಿರುದ್ಧ ಪರಿಣಾಮಕಾರಿ. ಸಸ್ಯದ ಚಯಾಪಚಯ ಸುಧಾರಿಸುತ್ತದೆ. ಪೋಷಕ ಮತ್ತು ರಕ್ಷಣಾತ್ಮಕ ಪ್ರಯೋಜನಗಳು.',
            usage_instructions: 'Dust 15-20 kg per hectare or mix 3-4 grams per liter for spray application. Apply during dry weather conditions. Most effective as preventive treatment. Can be combined with other organic fungicides for enhanced control.',
            usage_instructions_kn: 'ಹೆಕ್ಟೇರಿಗೆ 15-20 ಕೆಜಿ ಧೂಳಿಸಿ ಅಥವಾ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 3-4 ಗ್ರಾಂ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ. ಶುಷ್ಕ ವಾತಾವರಣದಲ್ಲಿ ಬಳಸಿ.'
        },
        {
            id: 13,
            name_kn: 'ಶುಂಠಿ ಸಾರ',
            description: 'Ginger extract with natural antimicrobial and growth promoting properties. Contains gingerol and other bioactive compounds that help control soil-borne diseases and enhance root development. Improves plant tolerance to various stress conditions.',
            description_kn: 'ಶುಂಠಿಯಿಂದ ತಯಾರಿಸಿದ ಸಾರ. ರೋಗನಾಶಕ ಮತ್ತು ಬೆಳವಣಿಗೆ ಉತ್ತೇಜಕ ಗುಣಗಳು. ಮಣ್ಣಿನ ರೋಗಗಳ ವಿರುದ್ಧ ಪರಿಣಾಮಕಾರಿ. ಬೇರಿನ ಬೆಳವಣಿಗೆ ಸುಧಾರಿಸುತ್ತದೆ.',
            usage_instructions: 'Grind fresh ginger and extract juice, dilute 1:20 with water. Apply as soil drench around root zone. Most effective during seedling stage and early vegetative growth. Apply every 15 days during monsoon season.',
            usage_instructions_kn: 'ಶುಂಠಿ ಜ್ಯೂಸ್ ಅನ್ನು 1:20 ಅನುಪಾತದಲ್ಲಿ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ. ಬೇರಿನ ಸುತ್ತ ಸಿಂಪಡಿಸಿ. ಮಳೆಗಾಲದಲ್ಲಿ 15 ದಿನಗಳಿಗೊಮ್ಮೆ ಬಳಸಿ.'
        },
        {
            id: 14,
            name_kn: 'ಅಶ್ವಗಂಧ ಪುಡಿ',
            description: 'Ashwagandha root powder with adaptogenic properties for plants. Helps crops adapt to environmental stress, improves root development, and enhances natural immunity. Traditional ayurvedic plant medicine adapted for agricultural use with proven stress management benefits.',
            description_kn: 'ಅಶ್ವಗಂಧದ ಬೇರಿನ ಪುಡಿ. ಸಸ್ಯಗಳ ಪರಿಸರ ಒತ್ತಡಕ್ಕೆ ಹೊಂದಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಬೇರಿನ ಬೆಳವಣಿಗೆ ಮತ್ತು ನೈಸರ್ಗಿಕ ರೋಗ ನಿರೋಧಕತೆ ಹೆಚ್ಚಿಸುತ್ತದೆ.',
            usage_instructions: 'Mix 2-3 grams per liter of water. Soak overnight and use the filtered solution. Apply during stress periods like drought, transplanting, or extreme weather. Enhances recovery from pest or disease damage.',
            usage_instructions_kn: 'ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 2-3 ಗ್ರಾಂ ಬೆರೆಸಿ. ರಾತ್ರಿಯಿಡೀ ನೆನೆಸಿ ಶೋಧಿಸಿ ಬಳಸಿ. ಒತ್ತಡದ ಸಮಯದಲ್ಲಿ ಮತ್ತು ನಾಟಿ ಬದಲಾವಣೆ ಸಮಯದಲ್ಲಿ ಬಳಸಿ.'
        },
        {
            id: 15,
            name_kn: 'ಗೋಮೂತ್ರ ಮಿಶ್ರಣ',
            description: 'Fermented cow urine preparation rich in natural hormones, enzymes, and minerals. Traditional organic input that enhances plant growth, improves soil fertility, and provides natural pest control. Contains growth regulators and immunity boosters for healthy plant development.',
            description_kn: 'ಹುದುಗಿದ ಗೋಮೂತ್ರ ಮಿಶ್ರಣ. ನೈಸರ್ಗಿಕ ಹಾರ್ಮೋನ್‌ಗಳು ಮತ್ತು ಖನಿಜಗಳಿಂದ ಭರಪೂರ. ಸಸ್ಯ ಬೆಳವಣಿಗೆ, ಮಣ್ಣಿನ ಫಲವತ್ತತೆ ಮತ್ತು ಕೀಟ ನಿಯಂತ್ರಣಕ್ಕೆ ಸಹಾಯಕ.',
            usage_instructions: 'Ferment for 15 days before use. Dilute 1:10 with water for foliar spray. Apply every 15-20 days during growing season. Strain well before application. Best applied during early morning or evening hours.',
            usage_instructions_kn: 'ಬಳಕೆಯ ಮೊದಲು 15 ದಿನ ಹುದುಗಿಸಿ. 1:10 ಅನುಪಾತದಲ್ಲಿ ನೀರು ಸೇರಿಸಿ. ಬೆಳವಣಿಗೆಯ ಅವಧಿಯಲ್ಲಿ 15-20 ದಿನಗಳಿಗೊಮ್ಮೆ ಬಳಸಿ.'
        },
        {
            id: 16,
            name_kn: 'ಕ್ಯಾಸ್ಟರ್ ಎಣ್ಣೆ',
            description: 'Castor oil derived from castor beans, effective against various soil pests and nematodes. Contains ricin compounds that provide natural pest control. Also acts as growth promoter and helps in better nutrient uptake by plants. Environmentally safe organic input.',
            description_kn: 'ಹರಳು ಎಣ್ಣೆ ಮಣ್ಣಿನ ಕೀಟಗಳು ಮತ್ತು ನೆಮಟೋಡ್‌ಗಳ ವಿರುದ್ಧ ಪರಿಣಾಮಕಾರಿ. ನೈಸರ್ಗಿಕ ಕೀಟ ನಿಯಂತ್ರಣ ಮತ್ತು ಬೆಳವಣಿಗೆ ಉತ್ತೇಜನೆ. ಪೋಷಕಾಂಶ ಹೀರಿಕೊಳ್ಳುವಿಕೆ ಸುಧಾರಿಸುತ್ತದೆ.',
            usage_instructions: 'Apply 2-3 ml per liter for foliar spray or 5-10 ml per plant as soil drench. Mix with water and natural emulsifier. Most effective against root-knot nematodes and soil grubs. Apply during soil preparation or early crop stage.',
            usage_instructions_kn: 'ಎಲೆ ಸಿಂಪಡಣೆಗೆ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 2-3 ಮಿಲಿ. ಮಣ್ಣಿಗೆ ಪ್ರತಿ ಸಸ್ಯಕ್ಕೆ 5-10 ಮಿಲಿ. ಮಣ್ಣಿನ ಸಿದ್ಧತೆಯ ಸಮಯದಲ್ಲಿ ಬಳಸಿ.'
        },
        {
            id: 17,
            name_kn: 'ನೇರಳೆ ಹೂವಿನ ಸಾರ',
            description: 'Purple flower extract with natural coloring agents and bioactive compounds. Contains anthocyanins and other antioxidants that help plants combat oxidative stress. Traditional remedy used for improving plant health and enhancing natural defense mechanisms.',
            description_kn: 'ನೇರಳೆ ಹೂವಿನ ಸಾರ ನೈಸರ್ಗಿಕ ಬಣ್ಣ ಮತ್ತು ಜೈವಿಕ ಸಕ್ರಿಯ ಸಂಯುಕ್ತಗಳು. ಆಂಥೋಸೈನಿನ್‌ಗಳು ಮತ್ತು ಆ್ಯಂಟಿಆಕ್ಸಿಡೆಂಟ್‌ಗಳಿಂದ ಭರಪೂರ. ಸಸ್ಯ ಆರೋಗ್ಯ ಸುಧಾರಿಸುತ್ತದೆ.',
            usage_instructions: 'Extract fresh flower juice and dilute 1:15 with water. Apply as foliar spray during vegetative growth phase. Helps improve plant pigmentation and stress tolerance. Use freshly prepared solution for best results.',
            usage_instructions_kn: 'ಹೊಸ ಹೂವಿನ ಜ್ಯೂಸ್ ಅನ್ನು 1:15 ಅನುಪಾತದಲ್ಲಿ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ. ಸಸ್ಯದ ಬೆಳವಣಿಗೆಯ ಹಂತದಲ್ಲಿ ಸಿಂಪಡಿಸಿ. ಹೊಸದಾಗಿ ತಯಾರಿಸಿದ್ದನ್ನು ಬಳಸಿ.'
        },
        {
            id: 18,
            name_kn: 'ಚಿನ್ನದ ಎಲೆ ಸಾರ',
            description: 'Golden leaf extract from specific medicinal plants containing natural growth hormones and stress resistance compounds. Helps plants adapt to environmental changes and promotes healthy growth. Traditional preparation used in sustainable agriculture practices.',
            description_kn: 'ಚಿನ್ನದ ಎಲೆಗಳಿಂದ ತಯಾರಿಸಿದ ಸಾರ. ನೈಸರ್ಗಿಕ ಬೆಳವಣಿಗೆ ಹಾರ್ಮೋನ್‌ಗಳು ಮತ್ತು ಒತ್ತಡ ನಿರೋಧಕ ಸಂಯುಕ್ತಗಳು. ಪರಿಸರ ಬದಲಾವಣೆಗೆ ಹೊಂದಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
            usage_instructions: 'Prepare extract by crushing fresh leaves and soaking in water for 24 hours. Filter and dilute 1:8 with water. Apply bi-weekly during active growing season. Store filtered extract in cool place for up to 3 days.',
            usage_instructions_kn: 'ಹೊಸ ಎಲೆಗಳನ್ನು ಪುಡಿಮಾಡಿ 24 ಗಂಟೆ ನೀರಿನಲ್ಲಿ ನೆನೆಸಿ. ಶೋಧಿಸಿ 1:8 ಅನುಪಾತದಲ್ಲಿ ದ್ರವೀಕರಿಸಿ. ಬೆಳವಣಿಗೆಯ ಅವಧಿಯಲ್ಲಿ ಹದಿನೈದು ದಿನಗಳಿಗೊಮ್ಮೆ ಬಳಸಿ.'
        },
        {
            id: 19,
            name_kn: 'ಮರದ ತೊಗಟೆ ಸಾರ',
            description: 'Tree bark extract containing tannins and other bioactive compounds with natural antimicrobial properties. Effective against various plant pathogens and helps strengthen plant cell walls. Traditional organic input for disease management in crops.',
            description_kn: 'ಮರದ ತೊಗಟೆಯಿಂದ ತಯಾರಿಸಿದ ಸಾರ. ಟ್ಯಾನಿನ್‌ಗಳು ಮತ್ತು ರೋಗನಾಶಕ ಗುಣಗಳು. ಸಸ್ಯ ರೋಗಕಾರಕಗಳ ವಿರುದ್ಧ ಪರಿಣಾಮಕಾರಿ. ಸಸ್ಯ ಕೋಶ ಗೋಡೆಗಳನ್ನು ಬಲಪಡಿಸುತ್ತದೆ.',
            usage_instructions: 'Boil tree bark in water for 30 minutes, cool and filter. Dilute the concentrated extract 1:12 with water. Apply as preventive spray every 10-12 days. Most effective during humid conditions when disease pressure is high.',
            usage_instructions_kn: 'ಮರದ ತೊಗಟೆಯನ್ನು 30 ನಿಮಿಷ ಕುದಿಸಿ ತಂಪಾಗಿಸಿ ಶೋಧಿಸಿ. 1:12 ಅನುಪಾತದಲ್ಲಿ ದ್ರವೀಕರಿಸಿ. ತೇವಾಂಶ ಹೆಚ್ಚಿರುವಾಗ 10-12 ದಿನಗಳಿಗೊಮ್ಮೆ ಸಿಂಪಡಿಸಿ.'
        },
        {
            id: 20,
            name_kn: 'ಪುದೀನ ಸಾರ',
            description: 'Mint extract containing menthol and essential oils with natural insect repellent properties. Effective against ants, aphids, and other small insects. Also provides cooling effect to plants during hot weather and improves overall plant vigor.',
            description_kn: 'ಪುದೀನದಿಂದ ತಯಾರಿಸಿದ ಸಾರ. ಮೆಂಥಾಲ್ ಮತ್ತು ಸಾರಭೂತ ತೈಲಗಳು. ಕೀಟಗಳನ್ನು ಓಡಿಸುವ ನೈಸರ್ಗಿಕ ಗುಣ. ಬಿಸಿಲಿನ ಸಮಯದಲ್ಲಿ ಸಸ್ಯಗಳಿಗೆ ತಂಪು ಒದಗಿಸುತ್ತದೆ.',
            usage_instructions: 'Crush fresh mint leaves and soak in water for 12 hours. Strain and dilute 1:6 with water. Spray during cooler hours to prevent leaf burn. Effective companion planting natural extract for pest management.',
            usage_instructions_kn: 'ಹೊಸ ಪುದೀನ ಎಲೆಗಳನ್ನು ಪುಡಿಮಾಡಿ 12 ಗಂಟೆ ನೀರಿನಲ್ಲಿ ನೆನೆಸಿ. 1:6 ಅನುಪಾತದಲ್ಲಿ ದ್ರವೀಕರಿಸಿ. ತಂಪಾದ ಸಮಯದಲ್ಲಿ ಸಿಂಪಡಿಸಿ.'
        },
        {
            id: 21,
            name_kn: 'ಮಧು ಮಿಶ್ರಣ',
            description: 'Honey-based organic solution containing natural sugars, enzymes, and antimicrobial compounds. Acts as natural growth enhancer and provides energy to beneficial microorganisms in soil. Helps improve fruit setting and enhances plant immunity naturally.',
            description_kn: 'ಜೇನುತುಪ್ಪದಿಂದ ತಯಾರಿಸಿದ ಸಾವಯವ ಮಿಶ್ರಣ. ನೈಸರ್ಗಿಕ ಸಕ್ಕರೆ, ಕಿಣ್ವಗಳು ಮತ್ತು ರೋಗನಾಶಕ ಸಂಯುಕ್ತಗಳು. ಬೆಳವಣಿಗೆ ಉತ್ತೇಜಕ ಮತ್ತು ಹಣ್ಣು ಬಿಡುವಿಕೆ ಸುಧಾರಿಸುತ್ತದೆ.',
            usage_instructions: 'Mix 5-8 ml honey per liter of water. Add during early morning or evening hours. Most effective during flowering and fruit development stages. Do not apply during peak sunshine to prevent attracting unwanted insects.',
            usage_instructions_kn: 'ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 5-8 ಮಿಲಿ ಜೇನುತುಪ್ಪ ಬೆರೆಸಿ. ಹೂವು ಮತ್ತು ಹಣ್ಣಿನ ಬೆಳವಣಿಗೆಯ ಸಮಯದಲ್ಲಿ ಪರಿಣಾಮಕಾರಿ. ಬಿಸಿಲಿನ ಸಮಯದಲ್ಲಿ ಬಳಸಬೇಡಿ.'
        },
        {
            id: 22,
            name_kn: 'ನಾರಿಯಲ್ ಎಣ್ಣೆ',
            description: 'Virgin coconut oil with natural fatty acids and antimicrobial properties. Effective against soft-bodied insects and provides protective coating on plant surfaces. Contains lauric acid which has antifungal and antibacterial properties beneficial for plant health.',
            description_kn: 'ನಾರಿಯಲ್ ಎಣ್ಣೆ ನೈಸರ್ಗಿಕ ಕೊಬ್ಬಿನ ಆಮ್ಲಗಳು ಮತ್ತು ರೋಗನಾಶಕ ಗುಣಗಳು. ಮೃದು ಕೀಟಗಳ ವಿರುದ್ಧ ಪರಿಣಾಮಕಾರಿ. ಲಾರಿಕ್ ಆಮ್ಲವು ಶಿಲೀಂಧ್ರ ಮತ್ತು ಬ್ಯಾಕ್ಟೀರಿಯಾ ವಿರೋಧಿ ಗುಣಗಳು.',
            usage_instructions: 'Warm oil slightly and mix 2-3 ml per liter of water with natural emulsifier. Spray on affected plant parts during cooler hours. Effective against scale insects, mealybugs, and certain fungal infections.',
            usage_instructions_kn: 'ಎಣ್ಣೆಯನ್ನು ಸ್ವಲ್ಪ ಬೆಚ್ಚಗಾಗಿಸಿ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 2-3 ಮಿಲಿ ಬೆರೆಸಿ. ಸ್ಕೇಲ್ ಕೀಟಗಳು ಮತ್ತು ಶಿಲೀಂಧ್ರ ಸೋಂಕಿನ ವಿರುದ್ಧ ಪರಿಣಾಮಕಾರಿ.'
        },
        {
            id: 23,
            name_kn: 'ಅಡಿಕೆ ಸಾರ',
            description: 'Betel nut extract containing alkaloids and tannins with natural pest control properties. Traditional organic input used for controlling various chewing and sucking pests. Also helps in strengthening plant tissues and improving disease resistance.',
            description_kn: 'ಅಡಿಕೆಯಿಂದ ತಯಾರಿಸಿದ ಸಾರ. ಅಲ್ಕಲಾಯ್ಡ್‌ಗಳು ಮತ್ತು ಟ್ಯಾನಿನ್‌ಗಳು. ನೈಸರ್ಗಿಕ ಕೀಟ ನಿಯಂತ್ರಣ ಗುಣಗಳು. ಸಸ್ಯ ಅಂಗಾಂಶಗಳನ್ನು ಬಲಪಡಿಸುತ್ತದೆ ಮತ್ತು ರೋಗ ನಿರೋಧಕತೆ ಸುಧಾರಿಸುತ್ತದೆ.',
            usage_instructions: 'Grind betel nuts and soak in water for 24 hours. Filter and dilute 1:10 with water. Apply every 15 days during pest active periods. Avoid use during harvesting period due to residual alkaloids.',
            usage_instructions_kn: 'ಅಡಿಕೆಯನ್ನು ಪುಡಿಮಾಡಿ 24 ಗಂಟೆ ನೀರಿನಲ್ಲಿ ನೆನೆಸಿ. 1:10 ಅನುಪಾತದಲ್ಲಿ ದ್ರವೀಕರಿಸಿ. ಕೀಟಗಳ ಸಕ್ರಿಯ ಅವಧಿಯಲ್ಲಿ 15 ದಿನಗಳಿಗೊಮ್ಮೆ ಬಳಸಿ.'
        },
        {
            id: 24,
            name_kn: 'ಏಲಕ್ಕಿ ಸಾರ',
            description: 'Cardamom extract containing volatile oils and aromatic compounds with natural repellent properties. Effective against stored grain pests and certain field insects. Provides pleasant fragrance while protecting crops from various pest infestations.',
            description_kn: 'ಏಲಕ್ಕಿಯಿಂದ ತಯಾರಿಸಿದ ಸಾರ. ಬಾಷ್ಪಶೀಲ ತೈಲಗಳು ಮತ್ತು ಸುಗಂಧ ಸಂಯುಕ್ತಗಳು. ಕೀಟಗಳನ್ನು ಓಡಿಸುವ ನೈಸರ್ಗಿಕ ಗುಣ. ಧಾನ್ಯ ಸಂಗ್ರಹ ಕೀಟಗಳ ವಿರುದ್ಧ ಪರಿಣಾಮಕಾರಿ.',
            usage_instructions: 'Crush cardamom pods and extract oil-rich solution. Dilute 1:20 with water for foliar application. Most effective when used in storage areas or as border spray. Apply weekly during storage pest active seasons.',
            usage_instructions_kn: 'ಏಲಕ್ಕಿ ಪುಡಿಮಾಡಿ ಎಣ್ಣೆಯುಕ್ತ ದ್ರಾವಣ ತಯಾರಿಸಿ. 1:20 ಅನುಪಾತದಲ್ಲಿ ದ್ರವೀಕರಿಸಿ. ಸಂಗ್ರಹ ಪ್ರದೇಶಗಳಲ್ಲಿ ಅಥವಾ ಗಡಿ ಸಿಂಪಡಣೆಯಾಗಿ ಪರಿಣಾಮಕಾರಿ.'
        },
        {
            id: 25,
            name_kn: 'ಬೆಲ್ಲದ ಮಿಶ್ರಣ',
            description: 'Jaggery solution containing natural sugars and minerals that support beneficial microorganisms in soil and on plant surfaces. Enhances microbial activity, improves soil health, and provides energy for natural biocontrol agents in the ecosystem.',
            description_kn: 'ಬೆಲ್ಲದಿಂದ ತಯಾರಿಸಿದ ಮಿಶ್ರಣ. ನೈಸರ್ಗಿಕ ಸಕ್ಕರೆ ಮತ್ತು ಖನಿಜಗಳು. ಮಣ್ಣಿನ ಲಾಭಕಾರಿ ಸೂಕ್ಷ್ಮಜೀವಿಗಳಿಗೆ ಸಹಾಯಕ. ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಮತ್ತು ಸೂಕ್ಷ್ಮಜೀವಿ ಚಟುವಟಿಕೆ ಸುಧಾರಿಸುತ್ತದೆ.',
            usage_instructions: 'Dissolve 10-15 grams jaggery per liter of water. Allow fermentation for 2-3 days before use. Apply as soil drench around root zone. Most effective when combined with other organic inputs for enhanced microbial activity.',
            usage_instructions_kn: 'ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 10-15 ಗ್ರಾಂ ಬೆಲ್ಲ ಕರಗಿಸಿ. ಬಳಕೆಯ ಮೊದಲು 2-3 ದಿನ ಹುದುಗಿಸಿ. ಬೇರಿನ ಸುತ್ತ ಮಣ್ಣಿಗೆ ಸಿಂಪಡಿಸಿ. ಇತರ ಸಾವಯವ ಮಿಶ್ರಣಗಳೊಂದಿಗೆ ಬೆರೆಸಿದಾಗ ಪರಿಣಾಮಕಾರಿ.'
        },
        {
            id: 26,
            name_kn: 'ಉಸ್ಸೆ ಸಾರ',
            description: 'Neem cake extract rich in nitrogen and natural pest control compounds. Slow-release organic fertilizer with additional pest deterrent properties. Improves soil structure, enhances water retention, and provides long-term protection against soil-borne pests and diseases.',
            description_kn: 'ಬೇವಿನ ಉಸ್ಸೆಯಿಂದ ತಯಾರಿಸಿದ ಸಾರ. ಸಾರಜನಕ ಮತ್ತು ನೈಸರ್ಗಿಕ ಕೀಟ ನಿಯಂತ್ರಣ ಸಂಯುಕ್ತಗಳು. ಮಣ್ಣಿನ ರಚನೆ ಸುಧಾರಿಸುತ್ತದೆ, ನೀರಿನ ಧಾರಣ ಹೆಚ್ಚಿಸುತ್ತದೆ.',
            usage_instructions: 'Soak neem cake in water for 48 hours, stir occasionally. Filter and dilute the concentrate 1:5 with water. Apply as soil drench or foliar spray. Provides both nutrition and pest control benefits for sustainable farming.',
            usage_instructions_kn: 'ಬೇವಿನ ಉಸ್ಸೆಯನ್ನು 48 ಗಂಟೆ ನೀರಿನಲ್ಲಿ ನೆನೆಸಿ ಶೋಧಿಸಿ. 1:5 ಅನುಪಾತದಲ್ಲಿ ದ್ರವೀಕರಿಸಿ. ಪೋಷಣೆ ಮತ್ತು ಕೀಟ ನಿಯಂತ್ರಣ ಎರಡೂ ಪ್ರಯೋಜನಗಳು ಒದಗಿಸುತ್ತದೆ.'
        }
    ];

    for (const update of medicineUpdates) {
        await db
            .update(medicines)
            .set({
                name_kn: update.name_kn,
                description: update.description,
                description_kn: update.description_kn,
                usage_instructions: update.usage_instructions,
                usage_instructions_kn: update.usage_instructions_kn
            })
            .where(eq(medicines.id, update.id));
    }

    console.log('✅ Medicines update seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});