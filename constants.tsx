
import { Material } from './types';

export const APP_NAME = "Ethio Material";

export const MATERIALS: Material[] = [
  {
    id: '1',
    nameEn: 'Hagere-Sabs Teak Timber',
    nameAm: 'ሀገረ-ሰብ የቲክ እንጨት',
    category: 'Wood',
    priceRange: '2,800 - 4,000 ETB/sqm',
    region: 'Addis Ababa',
    verified: true,
    photo: 'https://www.ptkwood.com/wp-content/uploads/2019/12/teak-sawn-timber-1.jpg',
    descriptionEn: 'Sustainably sourced Grade-A teak timber. Exceptional grain patterns and high moisture resistance, ideal for premium Ethiopian interiors.',
    descriptionAm: 'ዘላቂነት ያለው የአንደኛ ደረጃ የቲክ እንጨት። ልዩ የሆነ የእንጨት ቅርፅ ያለው እና እርጥበትን የመቋቋም አቅሙ ከፍተኛ በመሆኑ ለላቀ የውስጥ ማስጌጫዎች ተመራጭ ነው።',
    specs: {
      density: '670 kg/m³',
      fireRating: 'Class B-s1',
      thickness: '20mm',
      origin: 'Beni-Shangul, Ethiopia'
    }
  },
  {
    id: '2',
    nameEn: 'Ambo Polished Sandstone',
    nameAm: 'አምቦ የተወለወለ የአሸዋ ድንጋይ',
    category: 'Stone',
    priceRange: '1,400 - 1,900 ETB/sqm',
    region: 'Oromia',
    verified: true,
    photo: 'https://shaleqa.com/wp-content/uploads/2021/04/Ambo-Stone-15x15x40.jpg',
    descriptionEn: 'Classic Ambo Sandstone with a contemporary polished finish. Durable, heat-resistant, and aesthetically versatile for facades and floors.',
    descriptionAm: 'ክላሲክ የአምቦ አሸዋ ድንጋይ ከዘመናዊ አጨራረስ ጋር። ጠንካራ፣ ሙቀትን የሚቋቋም እና ለውጫዊ ግድግዳዎች እንዲሁም ለወለል ተስማሚ ነው።',
    specs: {
      density: '2400 kg/m³',
      fireRating: 'Class A1 (Non-combustible)',
      thickness: '30mm',
      origin: 'Ambo, Ethiopia'
    }
  },
  {
    id: '3',
    nameEn: 'Industrial Gray Concrete Panels',
    nameAm: 'ኢንዱስትሪ ኮንክሪት ፓነል',
    category: 'Concrete',
    priceRange: '950 - 1,400 ETB/unit',
    region: 'Dire Dawa',
    verified: true,
    photo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf2e6VWSp2KA1heEeJ1LJp-8x1nxCNWiEZVw&s',
    descriptionEn: 'High-strength pre-cast concrete panels. Perfect for modern minimalist architecture and rapid commercial construction.',
    descriptionAm: 'ከፍተኛ ጥንካሬ ያላቸው የኮንክሪት ፓነሎች። ለዘመናዊ አነስተኛ ዲዛይኖች እና ፈጣን ለሆኑ የንግድ ህንፃዎች ግንባታ ፍጹም ናቸው።',
    specs: {
      density: '2500 kg/m³',
      fireRating: 'Class A1',
      thickness: '50mm',
      origin: 'Dire Dawa Industry Zone'
    }
  },
  {
    id: '4',
    nameEn: 'Royal Lalibela Basalt',
    nameAm: 'የላሊበላ ባዛልት ድንጋይ',
    category: 'Stone',
    priceRange: '3,200 - 4,500 ETB/sqm',
    region: 'Amhara',
    verified: true,
    photo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqwL3jlglsofsKtx89HNial6gNbtzsOFK7Mg&s',
    descriptionEn: 'Extremely durable volcanic basalt from the highlands. Used for high-traffic luxury flooring and architectural statement walls.',
    descriptionAm: 'በከፍተኛ ደረጃ ጠንካራ የሆነ የእሳተ ገሞራ ባዛልት ድንጋይ። ለከፍተኛ ትራፊክ ወለሎች እና ለህንፃ ውጫዊ ውበት የሚያገለግል።',
    specs: {
      density: '3000 kg/m³',
      fireRating: 'A1 Thermal Resistance',
      thickness: '25mm',
      origin: 'Wollo, Ethiopia'
    }
  }
];

export const CATEGORIES = ['All', 'Wood', 'Stone', 'Tiles', 'Concrete', 'Glass', 'Metal'];
export const REGIONS = ['All', 'Addis Ababa', 'Oromia', 'Amhara', 'Tigray', 'Sidama', 'Dire Dawa'];
