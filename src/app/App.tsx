import { useState, useRef, useEffect } from "react";
import {
  Hotel, UtensilsCrossed, Waves, Car, X, Star, MapPin, Calendar,
  Clock, Users, ChevronDown, Menu, ArrowRight, Phone, Mail, Instagram,
  Facebook, Wind, Anchor, Fish, Sunset, ShoppingBag, Trash2,
  CheckCircle2, UserCircle, LogOut, Eye, EyeOff, Lock, AlertCircle,
  Ticket, ChevronRight, ChevronLeft, Info, Package, Clock3, BadgeCheck,
  Shield, Globe, Home as HomeIcon, ClipboardList, Filter, ChevronUp,
  Building2, Search,
} from "lucide-react";

/* ═══════════════════════════════════════════════
   TYPES
═══════════════════════════════════════════════ */
type Category = "hotels" | "restaurants" | "activites" | "taxi";
type Page = "home" | "category";

interface Listing {
  id: number;
  name: string;
  location: string;
  island: string;
  rating: number;
  reviews: number;
  price: string;
  priceNum: number;
  priceUnit: string;
  image: string;
  tags: string[];
  description: string;
}

interface Booking { listing: Listing; category: Category; }

interface CartItem {
  cartId: number;
  listing: Listing;
  category: Category;
  date: string;
  time: string;
  guests: number;
}

interface User {
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  initials: string;
}

type OrderStatus = "pending" | "confirmed" | "rejected";

interface Order {
  ref: string;
  items: CartItem[];
  user: User;
  total: number;
  status: OrderStatus;
  createdAt: string;
  note?: string;
}

/* ═══════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════ */
const img = (id: string, w = 800, h = 560) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format`;

const HOTELS: Listing[] = [
  // Tahiti
  { id: 1, name: "InterContinental Tahiti Resort", location: "Faa'a, Tahiti", island: "Tahiti", rating: 4.8, reviews: 2140, price: "€ 320", priceNum: 320, priceUnit: "/ nuit", image: img("1652842183703-47c2f7bb8c3c"), tags: ["Plage privée", "Spa", "Piscine"], description: "Resort iconique face au lagon de Moorea. Bungalows sur pilotis, restaurants gastronomiques et spa de 1 500 m²." },
  { id: 2, name: "Manava Suite Resort Tahiti", location: "Punaauia, Tahiti", island: "Tahiti", rating: 4.6, reviews: 978, price: "€ 215", priceNum: 215, priceUnit: "/ nuit", image: img("1589806036187-fcbc6a7a23b6"), tags: ["Suite", "Vue mer", "Breakfast"], description: "Suites spacieuses dominant le lagon de Moorea. Ambiance polynésienne authentique, cuisine locale et accès direct à la plage." },
  { id: 3, name: "Hôtel Le Royal Tahitien", location: "Pirae, Tahiti", island: "Tahiti", rating: 4.4, reviews: 654, price: "€ 145", priceNum: 145, priceUnit: "/ nuit", image: img("1672812407183-001d3533f49a"), tags: ["Jardin", "Piscine", "Central"], description: "Hôtel historique au cœur de l'île. Jardins tropicaux luxuriants, piscine et chambres au style colonial raffiné." },
  // Bora Bora
  { id: 4, name: "Le Meridien Bora Bora", location: "Motu Piti Aau, Bora Bora", island: "Bora Bora", rating: 4.9, reviews: 842, price: "€ 890", priceNum: 890, priceUnit: "/ nuit", image: img("1520451020015-dce5223e9a75"), tags: ["Bungalow sur l'eau", "Spa", "Plongée"], description: "Bungalows overwater exclusifs sur un motu privé. Butler personnel, spa 5 étoiles et accès au récif corallien." },
  { id: 5, name: "Conrad Bora Bora Nui", location: "Anau, Bora Bora", island: "Bora Bora", rating: 4.9, reviews: 1023, price: "€ 1 100", priceNum: 1100, priceUnit: "/ nuit", image: img("1754745442968-b746b74340dd"), tags: ["Ultra-luxe", "Overwater", "Butler"], description: "L'adresse la plus exclusive de Bora Bora. Villas overwater avec piscine privée, vue sur le Mont Otemanu et service de conciergerie 24h/24." },
  { id: 6, name: "Sofitel Bora Bora Private Island", location: "Motu, Bora Bora", island: "Bora Bora", rating: 4.8, reviews: 611, price: "€ 750", priceNum: 750, priceUnit: "/ nuit", image: img("1618272180148-f004c3dc857d"), tags: ["Île privée", "Infinity Pool", "Premium"], description: "Resort sur île privée avec seulement 30 bungalows. Intimité totale, restaurant gastronomique et sports nautiques inclus." },
  { id: 7, name: "The Brando Resort", location: "Atoll de Tetiaroa", island: "Tetiaroa", rating: 5.0, reviews: 389, price: "€ 3 200", priceNum: 3200, priceUnit: "/ nuit", image: img("1662283804757-ef81acd5471e"), tags: ["Éco-luxe", "Atoll privé", "Ultra-premium"], description: "L'unique resort sur l'atoll privé de Marlon Brando. Villas de 2 chambres, cuisine biologique et engagement écologique exemplaire." },
  // Moorea
  { id: 8, name: "Sofitel Moorea Ia Ora Beach", location: "Maharepa, Moorea", island: "Moorea", rating: 4.8, reviews: 1203, price: "€ 620", priceNum: 620, priceUnit: "/ nuit", image: img("1738762932370-468a90e0ff68"), tags: ["Vue lagon", "Infinity Pool", "Plage"], description: "Resort de luxe niché entre mer et montagne. Piscine à débordement panoramique et activités nautiques illimitées." },
  { id: 9, name: "Hilton Moorea Lagoon Resort", location: "Tiahura, Moorea", island: "Moorea", rating: 4.7, reviews: 1876, price: "€ 480", priceNum: 480, priceUnit: "/ nuit", image: img("1520451020015-dce5223e9a75"), tags: ["Bungalow", "Lagon", "Snorkeling"], description: "Bungalows sur pilotis et sur plage face au plus beau lagon de Moorea. Accès direct au récif pour snorkeling et plongée." },
  { id: 10, name: "Club Bali Hai Moorea", location: "Paopao, Moorea", island: "Moorea", rating: 4.5, reviews: 734, price: "€ 260", priceNum: 260, priceUnit: "/ nuit", image: img("1589806036187-fcbc6a7a23b6"), tags: ["Vue baie Cook", "Piscine", "Charme"], description: "Charmant resort dominant la baie de Cook. Ambiance décontractée, appartements bien équipés et excursions en bateau." },
  // Raiatea
  { id: 11, name: "Hawaiki Nui Hotel", location: "Uturoa, Raiatea", island: "Raiatea", rating: 4.5, reviews: 412, price: "€ 280", priceNum: 280, priceUnit: "/ nuit", image: img("1672812407183-001d3533f49a"), tags: ["Bord de lagon", "Marina", "Plongée"], description: "Hotel intimiste au bord du lagon sacré de Raiatea. Point de départ idéal pour explorer Taha'a et les îles Sous-le-Vent." },
  { id: 12, name: "Sunset Beach Hotel Raiatea", location: "Avera, Raiatea", island: "Raiatea", rating: 4.3, reviews: 287, price: "€ 175", priceNum: 175, priceUnit: "/ nuit", image: img("1738762932370-468a90e0ff68"), tags: ["Coucher de soleil", "Plage", "Tranquille"], description: "Petit hôtel familial face au coucher de soleil sur Taha'a. Atmosphère authentique et accueil polynésien chaleureux." },
  // Huahine
  { id: 13, name: "Te Tiare Beach Resort", location: "Fare, Huahine", island: "Huahine", rating: 4.7, reviews: 356, price: "€ 390", priceNum: 390, priceUnit: "/ nuit", image: img("1618272180148-f004c3dc857d"), tags: ["Adults only", "Plage privée", "Romantique"], description: "Refuge romantique sur l'île la plus authentique de Polynésie. Bungalows sur pilotis, spa et piscine en pleine nature tropicale." },
  // Rangiroa
  { id: 14, name: "Kia Ora Resort & Spa", location: "Avatoru, Rangiroa", island: "Rangiroa", rating: 4.8, reviews: 524, price: "€ 520", priceNum: 520, priceUnit: "/ nuit", image: img("1652842183703-47c2f7bb8c3c"), tags: ["Plongée", "Atoll", "Spa"], description: "Le seul resort de luxe sur l'atoll de Rangiroa. Bungalows sur lagon, accès direct aux deux passes mythiques pour plongeurs." },
  // Fakarava
  { id: 15, name: "Motu Aito Paradise", location: "Rotoava, Fakarava", island: "Fakarava", rating: 4.6, reviews: 198, price: "€ 310", priceNum: 310, priceUnit: "/ nuit", image: img("1754745442968-b746b74340dd"), tags: ["UNESCO", "Plongée", "Isolé"], description: "Lodge de charme sur biosphère UNESCO. Accès exclusif au pass sud de Fakarava, considéré comme le meilleur spot de plongée en Polynésie." },
];

const RESTAURANTS: Listing[] = [
  { id: 101, name: "Le Lotus – InterContinental", location: "Faa'a, Tahiti", island: "Tahiti", rating: 4.9, reviews: 1243, price: "€ 120", priceNum: 120, priceUnit: "/ personne", image: img("1755493872646-5b64e70d6077"), tags: ["Gastronomique", "Vue lagon", "Overwater"], description: "Table gastronomique sur pilotis au-dessus du lagon. Menu dégustation de 7 plats fusion polynésien-français, cave de 300 références." },
  { id: 102, name: "Le Carré Restaurant", location: "Papeete, Tahiti", island: "Tahiti", rating: 4.7, reviews: 876, price: "€ 75", priceNum: 75, priceUnit: "/ personne", image: img("1608956905586-adaad6346779"), tags: ["Français", "Terrasse", "Vins"], description: "Cuisine française contemporaine au cœur de Papeete. Belle terrasse ombragée, service impeccable et cave à vins de 400 références." },
  { id: 103, name: "Le Rudy's", location: "Punaauia, Tahiti", island: "Tahiti", rating: 4.6, reviews: 1540, price: "€ 45", priceNum: 45, priceUnit: "/ personne", image: img("1617137210872-d15faddcebb6"), tags: ["Fusion", "Panoramique", "Vue mer"], description: "Cuisine fusion polynésienne avec vue imprenable sur Moorea. Le rendez-vous des locaux pour les couchers de soleil et le poisson cru." },
  { id: 104, name: "La Romana", location: "Papeete, Tahiti", island: "Tahiti", rating: 4.5, reviews: 932, price: "€ 40", priceNum: 40, priceUnit: "/ personne", image: img("1781436459219-146b6e605572"), tags: ["Italien", "Pizzas", "Décontracté"], description: "La meilleure pizza de l'île cuite au feu de bois. Ambiance méditerranéenne, pâtes fraîches et belle sélection de vins italiens." },
  { id: 105, name: "Bloody Mary's", location: "Vaitape, Bora Bora", island: "Bora Bora", rating: 4.8, reviews: 2841, price: "€ 65", priceNum: 65, priceUnit: "/ personne", image: img("1608956905586-adaad6346779"), tags: ["Poissons frais", "Fruits de mer", "Légendaire"], description: "Institution mythique de Polynésie depuis 1979. Poissons et crustacés choisis sur glace en direct, grillés à la plancha." },
  { id: 106, name: "La Villa Mahana", location: "Vaitape, Bora Bora", island: "Bora Bora", rating: 4.9, reviews: 673, price: "€ 140", priceNum: 140, priceUnit: "/ personne", image: img("1755493872646-5b64e70d6077"), tags: ["Gastronomique", "6 couverts", "Table d'hôtes"], description: "Seule table d'hôtes gastronomique de Bora Bora. Menu dégustation intimiste de 6 plats dans une villa privée — réservation mois en avance." },
  { id: 107, name: "Fare Hoa Restaurant", location: "Anau, Bora Bora", island: "Bora Bora", rating: 4.6, reviews: 415, price: "€ 55", priceNum: 55, priceUnit: "/ personne", image: img("1617137210872-d15faddcebb6"), tags: ["Terrasse", "Lagon", "Poisson cru"], description: "Restaurant romantique avec vue directe sur le mont Otemanu. Spécialité de poisson cru au lait de coco et langouste grillée." },
  { id: 108, name: "Chez Loulou", location: "Cook's Bay, Moorea", island: "Moorea", rating: 4.7, reviews: 918, price: "€ 35", priceNum: 35, priceUnit: "/ personne", image: img("1781436459219-146b6e605572"), tags: ["Cuisine locale", "Lagon", "Familial"], description: "Restaurant familial authentique. Mahi-mahi grillé, poisson cru et poe à la banane dans un cadre enchanteur au bord du lagon." },
  { id: 109, name: "Snack Mahana", location: "Haapiti, Moorea", island: "Moorea", rating: 4.4, reviews: 567, price: "€ 20", priceNum: 20, priceUnit: "/ personne", image: img("1608956905586-adaad6346779"), tags: ["Street food", "Vue mer", "Abordable"], description: "La meilleure adresse street food de Moorea. Sandwichs au thon, poisson cru express et jus de fruits frais. Vue mer panoramique." },
  { id: 110, name: "Le Quai des Pêcheurs", location: "Uturoa, Raiatea", island: "Raiatea", rating: 4.5, reviews: 389, price: "€ 38", priceNum: 38, priceUnit: "/ personne", image: img("1755493872646-5b64e70d6077"), tags: ["Poissons", "Port", "Authentique"], description: "Restaurant du port de Raiatea. Pêche du jour cuisinée simplement, vue sur les voiliers en escale et ambiance marina détendue." },
  { id: 111, name: "Chez Tara Huahine", location: "Fare, Huahine", island: "Huahine", rating: 4.6, reviews: 243, price: "€ 42", priceNum: 42, priceUnit: "/ personne", image: img("1617137210872-d15faddcebb6"), tags: ["Terrasse", "Local", "Crevettes"], description: "Petite paillote au bord de l'eau. Crevettes de Huahine à la plancha, poisson cru maison et ambiance polynésienne inoubliable." },
];

const ACTIVITIES: Listing[] = [
  { id: 201, name: "Plongée Récif Bora Bora", location: "Lagon, Bora Bora", island: "Bora Bora", rating: 4.9, reviews: 1284, price: "€ 95", priceNum: 95, priceUnit: "/ personne", image: img("1583364512105-951b6f7080ae"), tags: ["Snorkeling", "Raies manta", "Requin"], description: "Immersion dans le lagon avec instructeur PADI. Nage avec raies manta, requins à pointe noire et tortues marines dans un cadre idyllique." },
  { id: 202, name: "Safari Lagon Bora Bora", location: "Bora Bora", island: "Bora Bora", rating: 4.8, reviews: 2103, price: "€ 120", priceNum: 120, priceUnit: "/ personne", image: img("1746252000399-8af3d8375b78"), tags: ["Hors-bord", "Motu privé", "Pique-nique"], description: "Journée complète en hors-bord : motus privés, snorkeling au jardin de corail, pique-nique plage et nage avec les raies." },
  { id: 203, name: "Parachute Ascensionnel", location: "Bora Bora", island: "Bora Bora", rating: 4.7, reviews: 641, price: "€ 85", priceNum: 85, priceUnit: "/ personne", image: img("1652842183703-47c2f7bb8c3c"), tags: ["Sensations fortes", "Vue aérienne", "Unique"], description: "Vol en parachute au-dessus du lagon de Bora Bora. Vue aérienne exceptionnelle sur l'île, le Mont Otemanu et les motus." },
  { id: 204, name: "Jet Ski Tour Bora Bora", location: "Bora Bora", island: "Bora Bora", rating: 4.6, reviews: 823, price: "€ 110", priceNum: 110, priceUnit: "/ jet-ski", image: img("1618272180148-f004c3dc857d"), tags: ["Jet ski", "Tour île", "Adrénaline"], description: "Circumnavigation de Bora Bora en jet-ski. 1h30 de sensations fortes avec arrêts baignade et photos souvenir sur les plus beaux spots." },
  { id: 205, name: "Randonnée Belvédère Moorea", location: "Moorea", island: "Moorea", rating: 4.7, reviews: 952, price: "€ 55", priceNum: 55, priceUnit: "/ personne", image: img("1642963044078-c79b72603a12"), tags: ["Randonnée", "Vue panoramique", "Nature"], description: "Ascension avec guide local au point de vue Belvédère. Panorama sur les deux baies de Moorea et la montagne Rotui." },
  { id: 206, name: "Nage avec les Dauphins", location: "Moorea", island: "Moorea", rating: 4.9, reviews: 1876, price: "€ 140", priceNum: 140, priceUnit: "/ personne", image: img("1746252000399-8af3d8375b78"), tags: ["Dauphins", "Observation", "Snorkeling"], description: "Rencontre avec les dauphins sauvages dans le lagon de Moorea. Snorkeling avec dauphins, baleines à bosse (juil-nov) et raies." },
  { id: 207, name: "Safari Requins Rangiroa", location: "Pass Tiputa, Rangiroa", island: "Rangiroa", rating: 5.0, reviews: 543, price: "€ 130", priceNum: 130, priceUnit: "/ personne", image: img("1583364512105-951b6f7080ae"), tags: ["Requins", "Plongée", "Expert"], description: "Plongée dans le pass des Tiputa, l'un des 10 meilleurs spots mondiaux. Centaines de requins, dauphins et thons dans un courant spectaculaire." },
  { id: 208, name: "Plongée Pass Sud Fakarava", location: "Fakarava Sud", island: "Fakarava", rating: 5.0, reviews: 328, price: "€ 115", priceNum: 115, priceUnit: "/ personne", image: img("1642963044078-c79b72603a12"), tags: ["UNESCO", "Groupers", "Courant"], description: "Le wall du pass sud de Fakarava, site UNESCO. 700 requins gris en meute lors de la saison de ponte des mérous — expérience unique au monde." },
  { id: 209, name: "Surf Teahupo'o Tahiti", location: "Teahupo'o, Tahiti", island: "Tahiti", rating: 4.8, reviews: 412, price: "€ 180", priceNum: 180, priceUnit: "/ personne", image: img("1621078069866-d49192043ab3"), tags: ["Surf", "Vague mythique", "JO 2024"], description: "Observation ou surf encadré à Teahupo'o, vague mythique des JO Paris 2024. Bateau à fond de verre pour les spectateurs, coaching pour les surfeurs." },
  { id: 210, name: "Randonnée Cascade Fautaua", location: "Papeete, Tahiti", island: "Tahiti", rating: 4.5, reviews: 687, price: "€ 45", priceNum: 45, priceUnit: "/ personne", image: img("1583364512105-951b6f7080ae"), tags: ["Cascade", "Trekking", "Nature"], description: "Randonnée à travers la végétation tropicale jusqu'à la cascade de Fautaua (50m de haut). Baignade dans la piscine naturelle incluse." },
];

const TAXI: Listing[] = [
  { id: 301, name: "Transfer VIP Aéroport Faa'a", location: "Faa'a, Tahiti", island: "Tahiti", rating: 4.9, reviews: 3210, price: "€ 45", priceNum: 45, priceUnit: "/ trajet", image: img("1672812407183-001d3533f49a"), tags: ["Limousine", "Aéroport", "Accueil nominatif"], description: "Transfert en berline premium depuis/vers l'aéroport Faa'a. Chauffeur bilingue, accueil avec panneau nominatif, aide aux bagages." },
  { id: 302, name: "Tour Panoramique Tahiti 4x4", location: "Papeete, Tahiti", island: "Tahiti", rating: 4.8, reviews: 1876, price: "€ 95", priceNum: 95, priceUnit: "/ véhicule", image: img("1589806036187-fcbc6a7a23b6"), tags: ["4x4", "Tour d'île", "Guide"], description: "Circumnavigation de Tahiti en 4x4 climatisé avec guide. Cascades de Faarumai, souffleurs d'Arahoho, musée de Tahiti." },
  { id: 303, name: "Taxi Collectif Papeete", location: "Papeete, Tahiti", island: "Tahiti", rating: 4.3, reviews: 2140, price: "€ 15", priceNum: 15, priceUnit: "/ personne", image: img("1652842183703-47c2f7bb8c3c"), tags: ["Économique", "Ville", "Immédiat"], description: "Navette collective au départ et à l'arrivée de Papeete. Solution économique et pratique pour se déplacer en ville ou vers les hôtels du bord de mer." },
  { id: 304, name: "Taxi Nautique Bora Bora", location: "Bora Bora", island: "Bora Bora", rating: 5.0, reviews: 428, price: "€ 35", priceNum: 35, priceUnit: "/ trajet", image: img("1618272180148-f004c3dc857d"), tags: ["Hors-bord", "Motu", "24h/24"], description: "Transferts en hors-bord entre les resorts, motus et le village. Disponible sur appel 24h/24, idéal pour rejoindre restaurants et excursions." },
  { id: 305, name: "Tour 4x4 Bora Bora", location: "Bora Bora", island: "Bora Bora", rating: 4.7, reviews: 763, price: "€ 75", priceNum: 75, priceUnit: "/ personne", image: img("1662283804757-ef81acd5471e"), tags: ["4x4", "Blockhaus WWII", "Panorama"], description: "Tour de l'île en 4x4 découverte. Blockhaus de la Seconde Guerre mondiale, points de vue sur le lagon et visite d'une vanillerie artisanale." },
  { id: 306, name: "Navette Ferry Moorea", location: "Papeete → Moorea", island: "Moorea", rating: 4.6, reviews: 4521, price: "€ 18", priceNum: 18, priceUnit: "/ personne", image: img("1754745442968-b746b74340dd"), tags: ["Ferry", "30 min", "Traversée"], description: "Traversée rapide Papeete – Moorea en 30 minutes. Ferry climatisé avec terrasse panoramique, départs toutes les heures." },
  { id: 307, name: "Transfer Privé Moorea", location: "Moorea", island: "Moorea", rating: 4.8, reviews: 612, price: "€ 55", priceNum: 55, priceUnit: "/ trajet", image: img("1589806036187-fcbc6a7a23b6"), tags: ["Privé", "VIP", "Flexible"], description: "Transfert privé en véhicule climatisé entre l'aéroport de Moorea et votre resort. Ponctualité garantie, bagages inclus." },
  { id: 308, name: "Navette Inter-Îles Premium", location: "Îles Sous-le-Vent", island: "Raiatea", rating: 4.7, reviews: 689, price: "€ 75", priceNum: 75, priceUnit: "/ personne", image: img("1672812407183-001d3533f49a"), tags: ["Bateau rapide", "Inter-îles", "Confort"], description: "Navette maritime premium entre Raiatea, Taha'a, Huahine et Bora Bora. Sièges inclinables, boissons et collations à bord." },
];

/* ═══════════════════════════════════════════════
   CONFIGS
═══════════════════════════════════════════════ */
const CATEGORY_CONFIG = {
  hotels:      { label: "Hôtels",           icon: Hotel,           data: HOTELS,      hero: "1520451020015-dce5223e9a75", tagline: "Des adresses d'exception sur chaque île" },
  restaurants: { label: "Restaurants",      icon: UtensilsCrossed, data: RESTAURANTS,  hero: "1755493872646-5b64e70d6077", tagline: "Gastronomie polynésienne authentique" },
  activites:   { label: "Activités",        icon: Waves,           data: ACTIVITIES,   hero: "1583364512105-951b6f7080ae", tagline: "Aventures & découvertes marines" },
  taxi:        { label: "Taxi & Transfers", icon: Car,             data: TAXI,         hero: "1662283804757-ef81acd5471e", tagline: "Transferts confortables & circuits guidés" },
} as const;

// Build island list per category with counts
function getIslands(data: Listing[]) {
  const map: Record<string, number> = {};
  data.forEach((l) => { map[l.island] = (map[l.island] || 0) + 1; });
  return Object.entries(map).sort((a, b) => b[1] - a[1]);
}

/* ═══════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════ */
function formatDate(d: string) {
  if (!d) return "";
  const [y, m, day] = d.split("-");
  return `${day}/${m}/${y}`;
}

/* ═══════════════════════════════════════════════
   AUTH MODAL
═══════════════════════════════════════════════ */
function AuthModal({ onClose, onLogin }: { onClose: () => void; onLogin: (u: User) => void }) {
  const [tab, setTab] = useState<"email" | "phone">("email");
  const [step, setStep] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpSent, setOtpSent] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError("");
    if (!email.includes("@")) { setEmailError("Adresse email invalide."); return; }
    if (password.length < 6) { setEmailError("Mot de passe trop court (6 caractères min)."); return; }
    const fn = step === "register" ? firstName : email.split("@")[0];
    const ln = step === "register" ? lastName : "";
    const name = `${fn} ${ln}`.trim() || "Voyageur";
    onLogin({ name, firstName: fn, lastName: ln, email, phone: "", address: "", city: "", postalCode: "", country: "Polynésie Française", initials: fn[0]?.toUpperCase() || "V" });
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneError("");
    if (phone.replace(/\D/g, "").length < 8) { setPhoneError("Numéro invalide."); return; }
    setOtpSent(true);
    setTimeout(() => otpRefs.current[0]?.focus(), 80);
  };

  const handleOtpChange = (i: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp]; next[i] = val; setOtp(next);
    if (val && i < 5) otpRefs.current[i + 1]?.focus();
    if (next.every(Boolean)) setTimeout(() => onLogin({ name: "Voyageur", firstName: "Voyageur", lastName: "", email: "", phone, address: "", city: "", postalCode: "", country: "Polynésie Française", initials: "V" }), 300);
  };

  const handleOtpKey = (i: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) otpRefs.current[i - 1]?.focus();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full sm:max-w-md bg-card rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl border border-border">
        <div className="relative h-28 overflow-hidden">
          <img src={img("1652842183703-47c2f7bb8c3c", 800, 300)} alt="Polynésie" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card" />
          <button onClick={onClose} className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-black/40 text-foreground hover:bg-black/60 transition-colors"><X size={16} /></button>
          <div className="absolute bottom-3 left-5">
            <p className="text-xs font-mono text-primary uppercase tracking-widest mb-0.5">MoanaGo</p>
            <h3 className="text-foreground font-bold" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem" }}>
              {step === "register" ? "Créer un compte" : "Connexion"}
            </h3>
          </div>
        </div>

        <div className="p-5">
          {/* tabs */}
          <div className="flex rounded-xl bg-secondary border border-border p-1 mb-5">
            {([["email", "Email", Mail], ["phone", "Téléphone", Phone]] as const).map(([key, label, Icon]) => (
              <button key={key} onClick={() => { setTab(key); setOtpSent(false); setOtp(["","","","","",""]); setEmailError(""); setPhoneError(""); }}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-all ${tab === key ? "bg-card text-foreground shadow-sm border border-border" : "text-muted-foreground hover:text-foreground"}`}>
                <Icon size={13} />{label}
              </button>
            ))}
          </div>

          {tab === "email" && (
            <form onSubmit={handleEmailSubmit} className="space-y-3">
              {step === "register" && (
                <div className="grid grid-cols-2 gap-3">
                  {[["Prénom", firstName, setFirstName, "Tiare"], ["Nom", lastName, setLastName, "Mareva"]].map(([lbl, val, setter, ph]) => (
                    <div key={lbl as string}>
                      <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block mb-1">{lbl as string}</label>
                      <input value={val as string} onChange={e => (setter as (v: string) => void)(e.target.value)} required placeholder={ph as string}
                        className="w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/40" />
                    </div>
                  ))}
                </div>
              )}
              <div>
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block mb-1">Email</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="vous@exemple.com"
                    className="w-full bg-secondary border border-border rounded-lg pl-9 pr-3 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/40" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block mb-1">Mot de passe</label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input type={showPwd ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••"
                    className="w-full bg-secondary border border-border rounded-lg pl-9 pr-9 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/40" />
                  <button type="button" onClick={() => setShowPwd(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPwd ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
              {emailError && <div className="flex items-center gap-2 text-red-400 text-xs bg-red-400/10 rounded-lg px-3 py-2 border border-red-400/20"><AlertCircle size={12} className="shrink-0" />{emailError}</div>}
              {step === "login" && <div className="text-right"><button type="button" className="text-xs text-primary hover:underline font-mono">Mot de passe oublié ?</button></div>}
              <button type="submit" className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity">
                {step === "login" ? "Se connecter" : "Créer mon compte"}
              </button>
              <div className="flex items-center gap-3"><div className="flex-1 h-px bg-border" /><span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">ou</span><div className="flex-1 h-px bg-border" /></div>
              <div className="grid grid-cols-2 gap-2">
                {[["Google", <span className="font-bold text-blue-400 text-sm">G</span>], ["Apple", <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>]].map(([name, icon]) => (
                  <button key={name as string} type="button" className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-border bg-secondary text-foreground text-sm hover:border-primary/40 transition-colors">
                    {icon}{name as string}
                  </button>
                ))}
              </div>
              <p className="text-center text-xs text-muted-foreground pt-1">
                {step === "login" ? "Pas encore de compte ? " : "Déjà inscrit ? "}
                <button type="button" onClick={() => { setStep(step === "login" ? "register" : "login"); setEmailError(""); }} className="text-primary hover:underline font-medium">
                  {step === "login" ? "Créer un compte" : "Se connecter"}
                </button>
              </p>
            </form>
          )}

          {tab === "phone" && (
            !otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div>
                  <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block mb-1">Numéro de téléphone</label>
                  <div className="flex gap-2">
                    <div className="relative shrink-0">
                      <select className="appearance-none bg-secondary border border-border rounded-lg pl-3 pr-7 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary">
                        {[["🇵🇫","+689"],["🇫🇷","+33"],["🇺🇸","+1"],["🇬🇧","+44"],["🇦🇺","+61"],["🇳🇿","+64"]].map(([flag, code]) => (
                          <option key={code} value={code}>{flag} {code}</option>
                        ))}
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    </div>
                    <div className="relative flex-1">
                      <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} required placeholder="40 12 34 56"
                        className="w-full bg-secondary border border-border rounded-lg pl-9 pr-3 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/40" />
                    </div>
                  </div>
                </div>
                {phoneError && <div className="flex items-center gap-2 text-red-400 text-xs bg-red-400/10 rounded-lg px-3 py-2 border border-red-400/20"><AlertCircle size={12} className="shrink-0" />{phoneError}</div>}
                <button type="submit" className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity">Envoyer le code SMS</button>
                <p className="text-center text-xs text-muted-foreground">Un code à 6 chiffres sera envoyé par SMS.</p>
              </form>
            ) : (
              <div className="space-y-5">
                <div>
                  <p className="text-sm text-foreground font-medium mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Code envoyé au {phone}</p>
                  <p className="text-xs text-muted-foreground">Entrez le code à 6 chiffres reçu par SMS.</p>
                </div>
                <div className="flex gap-2 justify-center">
                  {otp.map((digit, i) => (
                    <input key={i} ref={el => { otpRefs.current[i] = el; }} type="text" inputMode="numeric" maxLength={1} value={digit}
                      onChange={e => handleOtpChange(i, e.target.value)} onKeyDown={e => handleOtpKey(i, e)}
                      className="w-11 h-12 text-center text-lg font-bold font-mono bg-secondary border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all" />
                  ))}
                </div>
                <div className="text-center space-x-3">
                  <button type="button" onClick={() => { setOtpSent(false); setOtp(["","","","","",""]); }} className="text-xs text-primary hover:underline font-mono">← Changer de numéro</button>
                  <span className="text-muted-foreground text-xs">·</span>
                  <button type="button" className="text-xs text-muted-foreground hover:text-foreground font-mono">Renvoyer</button>
                </div>
              </div>
            )
          )}

          <p className="text-center text-[10px] text-muted-foreground mt-4 leading-relaxed">
            En continuant, vous acceptez nos <a href="#" className="text-primary hover:underline">CGU</a> et notre <a href="#" className="text-primary hover:underline">Politique de confidentialité</a>.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ACCOUNT DROPDOWN
═══════════════════════════════════════════════ */
function AccountDropdown({ user, onLogout, onClose }: { user: User; onLogout: () => void; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) onClose(); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [onClose]);

  return (
    <div ref={ref} className="absolute top-full right-0 mt-2 w-64 bg-card border border-border rounded-2xl shadow-2xl overflow-hidden z-50">
      <div className="px-4 py-4 border-b border-border bg-secondary flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
          <span className="text-primary-foreground font-bold text-sm font-mono">{user.initials}</span>
        </div>
        <div className="min-w-0">
          <p className="text-foreground font-semibold text-sm truncate" style={{ fontFamily: "'Playfair Display', serif" }}>{user.name}</p>
          <p className="text-muted-foreground text-xs truncate font-mono">{user.email || user.phone}</p>
        </div>
      </div>
      <div className="py-1.5">
        {[{ icon: UserCircle, label: "Mon profil" }, { icon: Ticket, label: "Mes réservations" }, { icon: ShoppingBag, label: "Historique" }].map(({ icon: Icon, label }) => (
          <button key={label} onClick={onClose} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors text-left">
            <Icon size={14} className="text-primary shrink-0" />{label}<ChevronRight size={12} className="ml-auto opacity-40" />
          </button>
        ))}
      </div>
      <div className="border-t border-border py-1.5">
        <button onClick={() => { onLogout(); onClose(); }} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-red-400/10 transition-colors text-left">
          <LogOut size={14} className="shrink-0" />Se déconnecter
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   BOOKING MODAL
═══════════════════════════════════════════════ */
function BookingModal({ booking, onClose, onAddToCart }: {
  booking: Booking; onClose: () => void; onAddToCart: (item: Omit<CartItem, "cartId">) => void;
}) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [added, setAdded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart({ listing: booking.listing, category: booking.category, date, time, guests });
    setAdded(true);
  };

  const catLabel = CATEGORY_CONFIG[booking.category].label;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full sm:max-w-lg bg-card rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl border border-border">
        <div className="relative h-40 overflow-hidden">
          <img src={booking.listing.image} alt={booking.listing.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
          <button onClick={onClose} className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-black/40 text-foreground hover:bg-black/60 transition-colors"><X size={16} /></button>
          <div className="absolute bottom-3 left-4">
            <p className="text-xs font-mono text-primary uppercase tracking-widest mb-0.5">{catLabel}</p>
            <h3 className="text-foreground font-bold leading-tight" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem" }}>{booking.listing.name}</h3>
          </div>
        </div>

        {added ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={28} className="text-primary" />
            </div>
            <h4 className="text-xl text-foreground mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Ajouté au panier !</h4>
            <p className="text-muted-foreground text-sm mb-1">{booking.listing.name}</p>
            <p className="text-muted-foreground text-sm font-mono">{formatDate(date)} · {time} · {guests} pers.</p>
            <div className="flex gap-3 mt-6">
              <button onClick={onClose} className="flex-1 py-3 rounded-xl border border-border text-foreground font-semibold text-sm hover:bg-secondary transition-colors">Continuer</button>
              <button onClick={onClose} className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                <ShoppingBag size={14} /> Voir le panier
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={11} className={i < Math.floor(booking.listing.rating) ? "text-primary fill-primary" : "text-muted-foreground"} />
                ))}
                <span className="text-xs text-muted-foreground ml-1">{booking.listing.rating} ({booking.listing.reviews.toLocaleString("fr-FR")} avis)</span>
              </div>
              <span className="text-primary font-semibold text-sm font-mono">{booking.listing.price} <span className="text-muted-foreground font-normal text-xs">{booking.listing.priceUnit}</span></span>
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs text-muted-foreground uppercase tracking-widest mb-1.5 font-mono"><Calendar size={12} /> Date</label>
              <input type="date" required value={date} onChange={e => setDate(e.target.value)} min={new Date().toISOString().split("T")[0]}
                className="w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs text-muted-foreground uppercase tracking-widest mb-1.5 font-mono"><Clock size={12} /> Heure</label>
              <div className="relative">
                <select required value={time} onChange={e => setTime(e.target.value)}
                  className="w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary appearance-none pr-8">
                  <option value="">Choisir un horaire</option>
                  {["07:00","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00"].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs text-muted-foreground uppercase tracking-widest mb-1.5 font-mono"><Users size={12} /> Personnes</label>
              <div className="flex items-center gap-3 bg-secondary border border-border rounded-lg px-3 py-2">
                <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))} className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors">−</button>
                <span className="flex-1 text-center text-foreground text-sm font-mono font-semibold">{guests} personne{guests > 1 ? "s" : ""}</span>
                <button type="button" onClick={() => setGuests(Math.min(20, guests + 1))} className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors">+</button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div>
                <p className="text-xs text-muted-foreground">Prix indicatif</p>
                <p className="text-primary font-bold font-mono text-lg">{booking.listing.price} <span className="text-xs font-normal text-muted-foreground">{booking.listing.priceUnit}</span></p>
              </div>
              <button type="submit" className="flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity">
                <ShoppingBag size={14} /> Ajouter au panier
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   CART DRAWER
═══════════════════════════════════════════════ */
function CartDrawer({ items, onRemove, onClose, onCheckout, isLoggedIn }: {
  items: CartItem[]; onRemove: (id: number) => void; onClose: () => void; onCheckout: () => void; isLoggedIn: boolean;
}) {
  const total = items.reduce((s, i) => s + i.listing.priceNum, 0);
  const catIcon: Record<Category, React.ElementType> = { hotels: Hotel, restaurants: UtensilsCrossed, activites: Waves, taxi: Car };

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[430px] bg-card border-l border-border flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={18} className="text-primary" />
            <h2 className="text-foreground font-semibold" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem" }}>Mon panier</h2>
            {items.length > 0 && <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold font-mono flex items-center justify-center">{items.length}</span>}
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"><X size={16} /></button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4"><ShoppingBag size={24} className="text-muted-foreground" /></div>
              <p className="text-foreground font-medium mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Votre panier est vide</p>
              <p className="text-muted-foreground text-sm">Ajoutez des prestations pour composer votre séjour idéal.</p>
            </div>
          ) : items.map((item) => {
            const CatIcon = catIcon[item.category];
            return (
              <div key={item.cartId} className="flex gap-3 bg-secondary rounded-xl p-3 border border-border hover:border-primary/30 transition-colors">
                <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-muted">
                  <img src={item.listing.image.replace("w=800&h=560", "w=128&h=128")} alt={item.listing.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1 mb-1">
                    <div>
                      <span className="text-[10px] font-mono text-primary uppercase tracking-widest flex items-center gap-1 mb-0.5">
                        <CatIcon size={10} />{CATEGORY_CONFIG[item.category].label}
                      </span>
                      <p className="text-foreground text-sm font-medium leading-snug line-clamp-1" style={{ fontFamily: "'Playfair Display', serif" }}>{item.listing.name}</p>
                    </div>
                    <button onClick={() => onRemove(item.cartId)} className="w-6 h-6 flex items-center justify-center rounded-full text-muted-foreground hover:text-red-400 hover:bg-red-400/10 transition-colors shrink-0">
                      <Trash2 size={12} />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {[
                      [Calendar, formatDate(item.date)],
                      [Clock, item.time],
                      [Users, `${item.guests} pers.`],
                    ].map(([Icon, text], i) => (
                      <span key={i} className="inline-flex items-center gap-1 text-[10px] font-mono text-muted-foreground bg-background rounded-full px-2 py-0.5 border border-border">
                        {/* @ts-ignore */}
                        <Icon size={9} />{text}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="shrink-0 text-right flex flex-col justify-between items-end pl-1">
                  <p className="text-primary font-bold font-mono text-sm">{item.listing.price}</p>
                  <p className="text-muted-foreground text-[10px] font-mono">{item.listing.priceUnit}</p>
                </div>
              </div>
            );
          })}
        </div>

        {items.length > 0 && (
          <div className="px-5 py-4 border-t border-border space-y-3">
            {/* price disclaimer */}
            <div className="flex items-start gap-2 bg-secondary rounded-xl p-3 border border-border">
              <Info size={13} className="text-primary shrink-0 mt-0.5" />
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Les prix affichés sont <span className="text-foreground font-medium">indicatifs</span>. Le montant final peut varier en fonction des taxes locales, des frais de service et des tarifs transmis par les prestataires.
              </p>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">{items.length} prestation{items.length > 1 ? "s" : ""}</span>
              <div className="text-right">
                <p className="text-xs text-muted-foreground font-mono">Total estimé</p>
                <p className="text-primary font-bold" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem" }}>
                  € {total.toLocaleString("fr-FR")}
                </p>
              </div>
            </div>

            <button onClick={onCheckout} className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              <CheckCircle2 size={15} /> Valider mon séjour
            </button>

            {!isLoggedIn && (
              <div className="flex items-center gap-2 text-[11px] text-muted-foreground bg-secondary rounded-lg px-3 py-2 border border-border">
                <UserCircle size={13} className="text-primary shrink-0" />
                Une connexion sera requise pour finaliser la réservation.
              </div>
            )}

            <p className="text-center text-[10px] text-muted-foreground font-mono">Paiement sécurisé · Annulation gratuite 48h avant</p>
          </div>
        )}
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════
   PROFILE COMPLETION MODAL
═══════════════════════════════════════════════ */
function ProfileModal({ user, onSave, onClose }: {
  user: User;
  onSave: (updated: User) => void;
  onClose: () => void;
}) {
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.address);
  const [city, setCity] = useState(user.city);
  const [postalCode, setPostalCode] = useState(user.postalCode);
  const [country, setCountry] = useState(user.country || "Polynésie Française");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!firstName || !lastName) { setError("Prénom et nom requis."); return; }
    if (!email.includes("@")) { setError("Email invalide."); return; }
    if (!phone) { setError("Numéro de téléphone requis."); return; }
    if (!address || !city || !postalCode) { setError("Adresse complète requise."); return; }
    const name = `${firstName} ${lastName}`;
    onSave({ ...user, name, firstName, lastName, email, phone, address, city, postalCode, country, initials: firstName[0]?.toUpperCase() || "V" });
  };

  const countries = ["Polynésie Française", "France", "États-Unis", "Canada", "Australie", "Nouvelle-Zélande", "Japon", "Royaume-Uni", "Allemagne", "Espagne", "Italie", "Belgique", "Suisse", "Autre"];

  return (
    <div className="fixed inset-0 z-[65] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full sm:max-w-lg bg-card rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl border border-border">
        {/* header */}
        <div className="px-6 pt-6 pb-4 border-b border-border">
          <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"><X size={16} /></button>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <UserCircle size={18} className="text-primary" />
            </div>
            <div>
              <h3 className="text-foreground font-bold" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem" }}>Complétez votre profil</h3>
              <p className="text-muted-foreground text-xs">Ces informations permettent l'envoi de votre devis.</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* identity */}
          <div>
            <p className="text-[10px] font-mono text-primary uppercase tracking-widest mb-3">Identité</p>
            <div className="grid grid-cols-2 gap-3">
              {[["Prénom *", firstName, setFirstName, "Tiare"], ["Nom *", lastName, setLastName, "Mareva"]].map(([lbl, val, setter, ph]) => (
                <div key={lbl as string}>
                  <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block mb-1">{lbl as string}</label>
                  <input value={val as string} onChange={e => (setter as (v: string) => void)(e.target.value)}
                    placeholder={ph as string}
                    className="w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/40" />
                </div>
              ))}
            </div>
          </div>

          {/* contact */}
          <div>
            <p className="text-[10px] font-mono text-primary uppercase tracking-widest mb-3">Coordonnées de contact</p>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block mb-1">Email *</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="vous@exemple.com"
                    className="w-full bg-secondary border border-border rounded-lg pl-9 pr-3 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/40" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block mb-1">Téléphone *</label>
                <div className="relative">
                  <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+689 40 12 34 56"
                    className="w-full bg-secondary border border-border rounded-lg pl-9 pr-3 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/40" />
                </div>
              </div>
            </div>
          </div>

          {/* address */}
          <div>
            <p className="text-[10px] font-mono text-primary uppercase tracking-widest mb-3">Adresse postale</p>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block mb-1">Rue & numéro *</label>
                <div className="relative">
                  <HomeIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input value={address} onChange={e => setAddress(e.target.value)} placeholder="12, rue des Cocotiers"
                    className="w-full bg-secondary border border-border rounded-lg pl-9 pr-3 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/40" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block mb-1">Code postal *</label>
                  <input value={postalCode} onChange={e => setPostalCode(e.target.value)} placeholder="98714"
                    className="w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/40" />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block mb-1">Ville *</label>
                  <input value={city} onChange={e => setCity(e.target.value)} placeholder="Papeete"
                    className="w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/40" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block mb-1">Pays</label>
                <div className="relative">
                  <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <select value={country} onChange={e => setCountry(e.target.value)}
                    className="w-full bg-secondary border border-border rounded-lg pl-9 pr-8 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary appearance-none">
                    {countries.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-400 text-xs bg-red-400/10 rounded-lg px-3 py-2 border border-red-400/20">
              <AlertCircle size={12} className="shrink-0" />{error}
            </div>
          )}

          <div className="flex items-start gap-2 bg-secondary rounded-xl p-3 border border-border">
            <Shield size={13} className="text-primary shrink-0 mt-0.5" />
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Vos informations sont utilisées <span className="text-foreground font-medium">uniquement</span> par l'équipe MoanaGo pour l'établissement de votre devis et le règlement. Elles ne sont jamais transmises à des tiers.
            </p>
          </div>

          <button type="submit" className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
            <CheckCircle2 size={15} /> Confirmer et valider le panier
          </button>
        </form>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ADMIN PANEL
═══════════════════════════════════════════════ */
const ADMIN_EMAIL = "admin@moana-go.pf";
const ADMIN_PASSWORD = "Admin2026!";

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; bg: string; dot: string }> = {
  pending:   { label: "En attente",  color: "text-amber-400",  bg: "bg-amber-400/10 border-amber-400/30",  dot: "bg-amber-400" },
  confirmed: { label: "Confirmée",   color: "text-green-400",  bg: "bg-green-400/10 border-green-400/30",  dot: "bg-green-400" },
  rejected:  { label: "Refusée",     color: "text-red-400",    bg: "bg-red-400/10 border-red-400/30",      dot: "bg-red-400" },
};

function AdminPanel({ orders, onUpdateOrder, onClose }: {
  orders: Order[];
  onUpdateOrder: (ref: string, status: OrderStatus, note?: string) => void;
  onClose: () => void;
}) {
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPwd, setAdminPwd] = useState("");
  const [showAdminPwd, setShowAdminPwd] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | OrderStatus>("all");
  const [search, setSearch] = useState("");
  const [expandedRef, setExpandedRef] = useState<string | null>(null);
  const [noteInput, setNoteInput] = useState<Record<string, string>>({});

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminEmail === ADMIN_EMAIL && adminPwd === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
    } else {
      setLoginError("Identifiants administrateur incorrects.");
    }
  };

  const filtered = orders.filter(o => {
    const matchStatus = filterStatus === "all" || o.status === filterStatus;
    const q = search.toLowerCase();
    const matchSearch = !q || o.ref.toLowerCase().includes(q) || o.user.name.toLowerCase().includes(q) || o.user.email.toLowerCase().includes(q) || o.user.phone.includes(q);
    return matchStatus && matchSearch;
  });

  const counts = { all: orders.length, pending: orders.filter(o => o.status === "pending").length, confirmed: orders.filter(o => o.status === "confirmed").length, rejected: orders.filter(o => o.status === "rejected").length };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={onClose} />
        <div className="relative w-full max-w-sm bg-card rounded-2xl border border-border shadow-2xl overflow-hidden">
          <div className="bg-secondary px-6 py-5 border-b border-border flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Shield size={18} className="text-primary" />
            </div>
            <div>
              <h3 className="text-foreground font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Espace Administrateur</h3>
              <p className="text-muted-foreground text-xs">Accès réservé à l'équipe MoanaGo</p>
            </div>
            <button onClick={onClose} className="ml-auto w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"><X size={15} /></button>
          </div>
          <form onSubmit={handleAdminLogin} className="p-6 space-y-4">
            <div>
              <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block mb-1.5">Email administrateur</label>
              <div className="relative">
                <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input type="email" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required placeholder="admin@moana-go.pf"
                  className="w-full bg-secondary border border-border rounded-lg pl-9 pr-3 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/40" />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block mb-1.5">Mot de passe</label>
              <div className="relative">
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input type={showAdminPwd ? "text" : "password"} value={adminPwd} onChange={e => setAdminPwd(e.target.value)} required placeholder="••••••••"
                  className="w-full bg-secondary border border-border rounded-lg pl-9 pr-9 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/40" />
                <button type="button" onClick={() => setShowAdminPwd(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showAdminPwd ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>
            {loginError && <div className="flex items-center gap-2 text-red-400 text-xs bg-red-400/10 rounded-lg px-3 py-2 border border-red-400/20"><AlertCircle size={12} className="shrink-0" />{loginError}</div>}
            <button type="submit" className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              <Shield size={14} /> Accéder au panneau admin
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[70] flex flex-col bg-background overflow-hidden">
      {/* admin nav */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-border bg-card shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center"><Sunset size={13} className="text-primary-foreground" /></div>
          <div>
            <span className="text-foreground font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>MoanaGo</span>
            <span className="text-muted-foreground text-xs font-mono ml-2">/ Admin</span>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          {/* stat badges */}
          <div className="hidden sm:flex items-center gap-2">
            {(["pending","confirmed","rejected"] as OrderStatus[]).map(s => {
              const { label, color, bg } = STATUS_CONFIG[s];
              return (
                <span key={s} className={`inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full border ${bg} ${color}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${STATUS_CONFIG[s].dot}`} />
                  {counts[s]} {label.toLowerCase()}
                </span>
              );
            })}
          </div>
          <button onClick={onClose} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-muted-foreground border border-border hover:text-foreground hover:border-primary transition-colors">
            <X size={14} /> Quitter
          </button>
        </div>
      </div>

      {/* toolbar */}
      <div className="px-4 sm:px-6 py-3 border-b border-border bg-card/50 shrink-0">
        <div className="flex flex-col sm:flex-row gap-3 max-w-6xl mx-auto">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher par nom, email, téléphone, référence…"
              className="w-full bg-secondary border border-border rounded-lg pl-9 pr-3 py-2 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/40" />
          </div>
          <div className="flex gap-1.5">
            {([
              { key: "all",       label: "Toutes",     dot: "" },
              { key: "pending",   ...STATUS_CONFIG.pending },
              { key: "confirmed", ...STATUS_CONFIG.confirmed },
              { key: "rejected",  ...STATUS_CONFIG.rejected },
            ] as { key: string; label: string; dot: string }[]).map(({ key, label, dot }) => (
              <button key={key} onClick={() => setFilterStatus(key as "all" | OrderStatus)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors flex items-center gap-1.5 ${filterStatus === key ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:text-foreground hover:border-primary/40"}`}>
                {dot && <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />}
                {label} <span className="opacity-60">({counts[key as keyof typeof counts]})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* orders list */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5">
        <div className="max-w-6xl mx-auto space-y-3">
          {filtered.length === 0 && (
            <div className="text-center py-20">
              <ClipboardList size={32} className="text-muted-foreground mx-auto mb-3" />
              <p className="text-foreground font-medium" style={{ fontFamily: "'Playfair Display', serif" }}>Aucune commande trouvée</p>
              <p className="text-muted-foreground text-sm mt-1">{search ? "Modifiez votre recherche." : "Les commandes validées apparaîtront ici."}</p>
            </div>
          )}

          {filtered.map(order => {
            const isExpanded = expandedRef === order.ref;
            const { label, color, bg, dot } = STATUS_CONFIG[order.status];

            return (
              <div key={order.ref} className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-colors">
                {/* order header */}
                <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 cursor-pointer" onClick={() => setExpandedRef(isExpanded ? null : order.ref)}>
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-secondary border border-border flex items-center justify-center shrink-0">
                      <span className="text-primary font-bold font-mono text-sm">{order.user.initials}</span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-foreground font-semibold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{order.user.name}</p>
                        <span className={`inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full border ${bg} ${color}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${dot} ${order.status === "pending" ? "animate-pulse" : ""}`} />{label}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-xs font-mono">{order.ref} · {order.createdAt} · {order.items.length} prestation{order.items.length > 1 ? "s" : ""}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <p className="text-primary font-bold font-mono">€ {order.total.toLocaleString("fr-FR")}</p>
                    {isExpanded ? <ChevronUp size={16} className="text-muted-foreground" /> : <ChevronDown size={16} className="text-muted-foreground" />}
                  </div>
                </div>

                {/* expanded detail */}
                {isExpanded && (
                  <div className="border-t border-border px-5 py-5 space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {/* client info */}
                      <div className="bg-secondary rounded-xl p-4 border border-border space-y-3">
                        <p className="text-[10px] font-mono text-primary uppercase tracking-widest">Informations client</p>
                        {[
                          [UserCircle, "Nom complet", `${order.user.firstName} ${order.user.lastName}`],
                          [Mail, "Email", order.user.email || "—"],
                          [Phone, "Téléphone", order.user.phone || "—"],
                          [HomeIcon, "Adresse", order.user.address ? `${order.user.address}, ${order.user.postalCode} ${order.user.city}` : "—"],
                          [Globe, "Pays", order.user.country || "—"],
                        ].map(([Icon, lbl, val]) => (
                          <div key={lbl as string} className="flex items-start gap-2.5">
                            {/* @ts-ignore */}
                            <Icon size={13} className="text-primary shrink-0 mt-0.5" />
                            <div>
                              <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">{lbl as string}</p>
                              <p className="text-foreground text-sm font-medium">{val as string}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* prestations */}
                      <div className="bg-secondary rounded-xl p-4 border border-border">
                        <p className="text-[10px] font-mono text-primary uppercase tracking-widest mb-3">Prestations réservées</p>
                        <div className="space-y-2.5">
                          {order.items.map(item => (
                            <div key={item.cartId} className="flex gap-2.5">
                              <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-muted">
                                <img src={item.listing.image.replace("w=800&h=560", "w=80&h=80")} alt={item.listing.name} className="w-full h-full object-cover" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-foreground text-xs font-medium truncate">{item.listing.name}</p>
                                <p className="text-muted-foreground text-[10px] font-mono">{formatDate(item.date)} · {item.time} · {item.guests} pers.</p>
                              </div>
                              <p className="text-primary text-xs font-mono font-bold shrink-0">{item.listing.price}</p>
                            </div>
                          ))}
                          <div className="border-t border-border pt-2 flex justify-between items-center">
                            <span className="text-xs text-muted-foreground font-mono">Total estimé</span>
                            <span className="text-primary font-bold font-mono">€ {order.total.toLocaleString("fr-FR")}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* note interne */}
                    <div>
                      <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block mb-1.5">Note interne (optionnelle)</label>
                      <textarea
                        value={noteInput[order.ref] ?? order.note ?? ""}
                        onChange={e => setNoteInput(n => ({ ...n, [order.ref]: e.target.value }))}
                        rows={2}
                        placeholder="Commentaire visible uniquement par l'équipe..."
                        className="w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/40 resize-none"
                      />
                    </div>

                    {/* action buttons */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      <a href={`mailto:${order.user.email}?subject=Devis MoanaGo - ${order.ref}&body=Bonjour ${order.user.firstName},%0A%0AVoici votre devis pour la référence ${order.ref}.`}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-secondary border border-border text-sm text-foreground hover:border-primary transition-colors">
                        <Mail size={13} /> Envoyer le devis
                      </a>
                      {order.status !== "confirmed" && (
                        <button onClick={() => onUpdateOrder(order.ref, "confirmed", noteInput[order.ref])}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-sm hover:bg-green-500/20 transition-colors">
                          <BadgeCheck size={13} /> Confirmer
                        </button>
                      )}
                      {order.status !== "rejected" && (
                        <button onClick={() => onUpdateOrder(order.ref, "rejected", noteInput[order.ref])}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm hover:bg-red-500/20 transition-colors">
                          <X size={13} /> Refuser
                        </button>
                      )}
                      {order.status !== "pending" && (
                        <button onClick={() => onUpdateOrder(order.ref, "pending", noteInput[order.ref])}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm hover:bg-amber-500/20 transition-colors">
                          <Clock3 size={13} /> Remettre en attente
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   CONFIRMATION SCREEN
═══════════════════════════════════════════════ */
function ConfirmationScreen({ order, onClose }: { order: Order; onClose: () => void }) {
  const steps = [
    { icon: Package, label: "Commande reçue", done: true },
    { icon: Clock3, label: "En attente de validation MoanaGo", done: true, active: true },
    { icon: BadgeCheck, label: "Confirmation & devis final", done: false },
    { icon: Mail, label: "Règlement par email", done: false },
  ];

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 overflow-y-auto">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
      <div className="relative w-full max-w-lg bg-card rounded-2xl border border-border shadow-2xl overflow-hidden my-4">
        {/* header */}
        <div className="relative bg-secondary px-6 pt-8 pb-6 text-center border-b border-border">
          <div className="w-16 h-16 rounded-full bg-primary/15 border-2 border-primary/30 flex items-center justify-center mx-auto mb-4">
            <Clock3 size={28} className="text-primary" />
          </div>
          <p className="text-xs font-mono text-primary uppercase tracking-[0.2em] mb-2">MoanaGo</p>
          <h2 className="text-foreground mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem" }}>
            Demande envoyée avec succès
          </h2>
          <p className="text-muted-foreground text-sm">
            Votre séjour est en cours de traitement par notre équipe.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-1.5">
            <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-amber-400 text-xs font-mono font-semibold tracking-widest uppercase">En attente de validation</span>
          </div>
          <p className="text-[11px] font-mono text-muted-foreground mt-2">Réf. {order.ref}</p>
        </div>

        <div className="px-6 py-5 space-y-5">
          {/* timeline */}
          <div className="space-y-0">
            {steps.map(({ icon: Icon, label, done, active }, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                    active ? "bg-amber-500/20 border-amber-500/50" : done ? "bg-primary/20 border-primary/40" : "bg-secondary border-border"
                  }`}>
                    <Icon size={14} className={active ? "text-amber-400" : done ? "text-primary" : "text-muted-foreground"} />
                  </div>
                  {i < steps.length - 1 && <div className={`w-px flex-1 my-1 ${done ? "bg-primary/30" : "bg-border"}`} style={{ minHeight: "20px" }} />}
                </div>
                <div className="pb-4 pt-1">
                  <p className={`text-sm font-medium ${active ? "text-amber-400" : done && !active ? "text-foreground" : "text-muted-foreground"}`}>{label}</p>
                  {active && <p className="text-[11px] text-muted-foreground mt-0.5">Notre équipe examine votre demande sous 24h ouvrées.</p>}
                </div>
              </div>
            ))}
          </div>

          {/* items summary */}
          <div className="bg-secondary rounded-xl border border-border p-4 space-y-2">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-3">Récapitulatif de votre séjour</p>
            {order.items.map((item) => (
              <div key={item.cartId} className="flex items-start justify-between gap-2 text-sm">
                <div className="flex-1 min-w-0">
                  <p className="text-foreground font-medium truncate">{item.listing.name}</p>
                  <p className="text-muted-foreground text-xs font-mono">{formatDate(item.date)} · {item.time} · {item.guests} pers.</p>
                </div>
                <span className="text-primary font-mono text-sm shrink-0">{item.listing.price}</span>
              </div>
            ))}
            <div className="border-t border-border pt-3 mt-2 flex justify-between items-center">
              <span className="text-xs text-muted-foreground font-mono">Total estimé</span>
              <span className="text-primary font-bold font-mono text-base">€ {order.total.toLocaleString("fr-FR")}</span>
            </div>
          </div>

          {/* price disclaimer */}
          <div className="flex items-start gap-3 bg-secondary rounded-xl border border-amber-500/20 p-3">
            <Info size={14} className="text-amber-400 shrink-0 mt-0.5" />
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              <span className="text-foreground font-medium">Prix susceptible de varier.</span> Le montant final sera précisé dans votre devis officiel, en fonction des taxes locales (TVA 13%), frais de service et tarifs en vigueur communiqués par les prestataires.
            </p>
          </div>

          {/* email notification */}
          <div className="flex items-start gap-3 bg-primary/8 rounded-xl border border-primary/20 p-4">
            <Mail size={16} className="text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-foreground text-sm font-semibold mb-0.5">Email de règlement en cours de préparation</p>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Dès validation par notre équipe, vous recevrez un email à{" "}
                <span className="text-primary font-mono">{order.user.email || order.user.phone}</span> avec le devis définitif et les instructions de paiement sécurisé.
              </p>
            </div>
          </div>

          <button onClick={onClose} className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity">
            Retour à l'accueil
          </button>

          <p className="text-center text-[10px] text-muted-foreground font-mono">Questions ? contact@moana-go.pf · +689 40 12 34 56</p>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   LISTING CARD
═══════════════════════════════════════════════ */
function ListingCard({ listing, category, onBook }: { listing: Listing; category: Category; onBook: (b: Booking) => void }) {
  return (
    <div className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 transition-all duration-300 hover:-translate-y-0.5">
      <div className="relative h-48 overflow-hidden bg-secondary">
        <img src={listing.image} alt={listing.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          {listing.tags.slice(0, 2).map(tag => (
            <span key={tag} className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 bg-black/50 backdrop-blur-sm text-primary rounded-full border border-primary/30">{tag}</span>
          ))}
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
          <Star size={10} className="text-primary fill-primary" />
          <span className="text-xs font-mono text-foreground font-semibold">{listing.rating}</span>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="text-foreground font-semibold leading-snug" style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.95rem" }}>{listing.name}</h3>
          <div className="text-right shrink-0">
            <p className="text-primary font-bold font-mono text-sm leading-none">{listing.price}</p>
            <p className="text-muted-foreground text-[10px] font-mono">{listing.priceUnit}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 mb-3">
          <MapPin size={11} className="text-muted-foreground shrink-0" />
          <span className="text-muted-foreground text-xs">{listing.location}</span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">{listing.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground font-mono">{listing.reviews.toLocaleString("fr-FR")} avis</span>
          <button onClick={() => onBook({ listing, category })} className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity">
            Réserver <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   CATEGORY PAGE (island-filtered)
═══════════════════════════════════════════════ */
function CategoryPage({ category, onBack, onBook }: { category: Category; onBack: () => void; onBook: (b: Booking) => void }) {
  const { label, icon: Icon, data, hero, tagline } = CATEGORY_CONFIG[category];
  const islands = [["Toutes les îles", data.length], ...getIslands(data)];
  const [selectedIsland, setSelectedIsland] = useState("Toutes les îles");

  const filtered = selectedIsland === "Toutes les îles" ? data : data.filter(l => l.island === selectedIsland);

  return (
    <div className="min-h-screen bg-background">
      {/* page hero */}
      <div className="relative h-56 sm:h-72 overflow-hidden">
        <img src={img(hero, 1600, 600)} alt={label} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-4 sm:px-6 lg:px-12 pb-8">
          <button onClick={onBack} className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground text-sm mb-4 transition-colors">
            <ChevronLeft size={16} /> Retour à l'accueil
          </button>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center">
              <Icon size={14} className="text-primary" />
            </div>
            <span className="text-xs font-mono text-primary uppercase tracking-widest">{label}</span>
          </div>
          <h1 className="text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 4vw, 2.8rem)", lineHeight: 1.1 }}>{tagline}</h1>
        </div>
      </div>

      {/* island tabs */}
      <div className="sticky top-16 z-30 bg-card/90 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex overflow-x-auto gap-0 py-0" style={{ scrollbarWidth: "none" }}>
            {islands.map(([isle, count]) => (
              <button
                key={isle as string}
                onClick={() => setSelectedIsland(isle as string)}
                className={`flex items-center gap-1.5 px-4 sm:px-5 py-4 text-sm whitespace-nowrap border-b-2 transition-all shrink-0 ${
                  selectedIsland === isle ? "border-primary text-primary font-semibold" : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {isle as string}
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${selectedIsland === isle ? "bg-primary/15 text-primary" : "bg-secondary text-muted-foreground"}`}>
                  {count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* listings */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10">
        {selectedIsland !== "Toutes les îles" && (
          <div className="flex items-center gap-3 mb-8">
            <MapPin size={16} className="text-primary" />
            <div>
              <h2 className="text-foreground font-semibold" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem" }}>
                {selectedIsland}
              </h2>
              <p className="text-muted-foreground text-sm">
                {filtered.length} {label.toLowerCase()} disponible{filtered.length > 1 ? "s" : ""} sur cette île
              </p>
            </div>
          </div>
        )}

        {selectedIsland === "Toutes les îles" ? (
          // grouped by island
          Object.entries(
            data.reduce<Record<string, Listing[]>>((acc, l) => {
              if (!acc[l.island]) acc[l.island] = [];
              acc[l.island].push(l);
              return acc;
            }, {})
          ).map(([isle, listings]) => (
            <div key={isle} className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-px h-8 bg-primary" />
                <div>
                  <h3 className="text-foreground font-semibold" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem" }}>{isle}</h3>
                  <p className="text-muted-foreground text-xs font-mono">{listings.length} {label.toLowerCase()}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {listings.map(l => <ListingCard key={l.id} listing={l} category={category} onBook={onBook} />)}
              </div>
            </div>
          ))
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map(l => <ListingCard key={l.id} listing={l} category={category} onBook={onBook} />)}
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   HOME CATEGORY CARD
═══════════════════════════════════════════════ */
function HomeCatCard({ category, onClick }: { category: Category; onClick: () => void }) {
  const { label, icon: Icon, data, hero, tagline } = CATEGORY_CONFIG[category];
  const islands = getIslands(data);
  const totalIslands = islands.length;

  return (
    <button
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl border border-border hover:border-primary/50 transition-all duration-500 text-left h-64 sm:h-72"
    >
      <img src={img(hero, 600, 400)} alt={label} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/10 group-hover:from-background/90 transition-all duration-500" />
      <div className="absolute inset-0 p-5 flex flex-col justify-end">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
            <Icon size={14} className="text-primary" />
          </div>
          <span className="text-xs font-mono text-primary uppercase tracking-widest">{label}</span>
        </div>
        <h3 className="text-foreground font-bold mb-1.5 leading-snug" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem" }}>{tagline}</h3>
        <div className="flex items-center justify-between">
          <div className="flex gap-3">
            <span className="text-xs text-muted-foreground font-mono">{data.length} établissements</span>
            <span className="text-xs text-muted-foreground font-mono">{totalIslands} île{totalIslands > 1 ? "s" : ""}</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300">
            <ArrowRight size={14} className="text-primary group-hover:text-primary-foreground transition-colors" />
          </div>
        </div>
      </div>
    </button>
  );
}

/* ═══════════════════════════════════════════════
   APP
═══════════════════════════════════════════════ */
export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [activeCat, setActiveCat] = useState<Category>("hotels");
  const [booking, setBooking] = useState<Booking | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [nextCartId, setNextCartId] = useState(1);
  const [user, setUser] = useState<User | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [pendingCheckout, setPendingCheckout] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const [profileOpen, setProfileOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const isProfileComplete = (u: User) => !!(u.email && u.phone && u.address && u.city && u.postalCode);

  const addToCart = (item: Omit<CartItem, "cartId">) => {
    setCartItems(prev => [...prev, { ...item, cartId: nextCartId }]);
    setNextCartId(n => n + 1);
  };

  const createOrder = (u: User, items: CartItem[]) => {
    const ref = "MG-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const total = items.reduce((s, i) => s + i.listing.priceNum, 0);
    const now = new Date();
    const createdAt = `${now.toLocaleDateString("fr-FR")} à ${now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}`;
    const newOrder: Order = { ref, items: [...items], user: u, total, status: "pending", createdAt };
    setAllOrders(prev => [newOrder, ...prev]);
    setOrder(newOrder);
    setCartItems([]);
    setCartOpen(false);
  };

  const handleCheckout = () => {
    if (!user) { setPendingCheckout(true); setCartOpen(false); setAuthOpen(true); return; }
    if (!isProfileComplete(user)) { setCartOpen(false); setProfileOpen(true); return; }
    createOrder(user, cartItems);
  };

  const handleLogin = (loggedUser: User) => {
    setUser(loggedUser);
    setAuthOpen(false);
    if (pendingCheckout) {
      setPendingCheckout(false);
      if (!isProfileComplete(loggedUser)) { setProfileOpen(true); return; }
      setTimeout(() => createOrder(loggedUser, cartItems), 400);
    }
  };

  const handleProfileSave = (updatedUser: User) => {
    setUser(updatedUser);
    setProfileOpen(false);
    createOrder(updatedUser, cartItems);
  };

  const handleUpdateOrder = (ref: string, status: OrderStatus, note?: string) => {
    setAllOrders(prev => prev.map(o => o.ref === ref ? { ...o, status, ...(note !== undefined ? { note } : {}) } : o));
  };

  const navigateTo = (cat: Category) => {
    setActiveCat(cat);
    setPage("category");
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMenuOpen(false);
  };

  const goHome = () => { setPage("home"); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const cats = Object.entries(CATEGORY_CONFIG) as [Category, typeof CATEGORY_CONFIG[Category]][];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-40 border-b border-border/50 backdrop-blur-md bg-background/85">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-16 flex items-center justify-between">
          <button onClick={goHome} className="flex items-center gap-2.5 select-none">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Sunset size={15} className="text-primary-foreground" />
            </div>
            <span className="text-foreground font-bold tracking-tight" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem" }}>MoanaGo</span>
          </button>

          {/* desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {cats.map(([key, { label, icon: Icon }]) => (
              <button key={key} onClick={() => navigateTo(key)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors ${activeCat === key && page === "category" ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`}>
                <Icon size={13} />{label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* cart */}
            <button onClick={() => setCartOpen(true)} className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border hover:border-primary text-muted-foreground hover:text-primary transition-colors">
              <ShoppingBag size={15} />
              <span className="hidden sm:inline text-sm">Panier</span>
              {cartItems.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold font-mono flex items-center justify-center">{cartItems.length}</span>
              )}
            </button>

            {/* account */}
            <div className="relative">
              {user ? (
                <button onClick={() => setAccountOpen(o => !o)} className="flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-lg border border-primary/40 hover:border-primary text-foreground transition-colors">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground text-[10px] font-bold font-mono">{user.initials}</span>
                  </div>
                  <span className="hidden sm:inline text-sm truncate max-w-[80px]">{user.name.split(" ")[0]}</span>
                </button>
              ) : (
                <button onClick={() => setAuthOpen(true)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border hover:border-primary text-muted-foreground hover:text-primary transition-colors">
                  <UserCircle size={15} />
                  <span className="hidden sm:inline text-sm">Connexion</span>
                </button>
              )}
              {accountOpen && user && <AccountDropdown user={user} onLogout={() => setUser(null)} onClose={() => setAccountOpen(false)} />}
            </div>

            <button className="md:hidden w-8 h-8 flex items-center justify-center text-foreground" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-card border-t border-border px-4 py-3 space-y-1">
            {cats.map(([key, { label, icon: Icon }]) => (
              <button key={key} onClick={() => navigateTo(key)} className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors text-left">
                <Icon size={14} />{label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── CATEGORY PAGE ── */}
      {page === "category" ? (
        <div className="pt-16">
          <CategoryPage category={activeCat} onBack={goHome} onBook={setBooking} />
        </div>
      ) : (
        /* ── HOME PAGE ── */
        <>
          {/* HERO */}
          <section className="relative min-h-screen flex items-center overflow-hidden">
            <div className="absolute inset-0 bg-secondary">
              <img src={img("1652842183703-47c2f7bb8c3c", 1600, 900)} alt="Lagon de Bora Bora" className="w-full h-full object-cover opacity-50" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

            <div className="absolute top-32 right-12 hidden lg:flex flex-col gap-4 items-center opacity-40">
              <div className="w-px h-24 bg-primary" /><Anchor size={16} className="text-primary" /><Wind size={14} className="text-primary" /><Fish size={16} className="text-primary" /><div className="w-px h-24 bg-primary" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-24 pb-20">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-px bg-primary" />
                  <span className="text-xs font-mono text-primary uppercase tracking-[0.25em]">Polynésie Française</span>
                </div>
                <h1 className="text-foreground mb-6 leading-[1.05]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}>
                  Le paradis<br /><em className="text-primary">vous attend</em>
                </h1>
                <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-lg">
                  Hôtels de rêve, tables gastronomiques, excursions inoubliables et transferts sur mesure à travers les 118 îles de Polynésie.
                </p>
                <div className="flex flex-wrap gap-6 mb-10">
                  {[{ n: "118", label: "Îles & atolls" }, { n: "4.8", label: "Note moyenne" }, { n: "12K+", label: "Voyageurs satisfaits" }].map(({ n, label }) => (
                    <div key={label}>
                      <p className="text-primary font-bold" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", lineHeight: 1 }}>{n}</p>
                      <p className="text-muted-foreground text-xs font-mono uppercase tracking-wider mt-0.5">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  {cats.map(([key, { label, icon: Icon }]) => (
                    <button key={key} onClick={() => navigateTo(key)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-primary/40 text-sm text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200">
                      <Icon size={14} />{label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
              <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">Découvrir</span>
              <div className="w-px h-8 bg-border animate-pulse" />
            </div>
          </section>

          {/* CATEGORY CARDS */}
          <section className="py-20 px-4 sm:px-6 lg:px-12">
            <div className="max-w-7xl mx-auto">
              <div className="mb-10">
                <p className="text-xs font-mono text-primary uppercase tracking-[0.25em] mb-3">Explorer par catégorie</p>
                <h2 className="text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
                  Composez votre séjour
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {cats.map(([key]) => <HomeCatCard key={key} category={key} onClick={() => navigateTo(key)} />)}
              </div>
            </div>
          </section>

          {/* HIGHLIGHT BANNER */}
          <section className="relative py-24 px-4 sm:px-6 lg:px-12 overflow-hidden">
            <div className="absolute inset-0">
              <img src={img("1754745442968-b746b74340dd", 1600, 600)} alt="Bungalows au coucher de soleil" className="w-full h-full object-cover opacity-30" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background" />
            <div className="relative max-w-7xl mx-auto text-center">
              <p className="text-xs font-mono text-primary uppercase tracking-[0.25em] mb-4">Offre exclusive</p>
              <h2 className="text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>Séjour sur mesure</h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8">Notre équipe de concierges polynésiens compose pour vous un séjour 100 % personnalisé — hôtels, restauration, excursions et logistique entièrement pris en charge.</p>
              <a href="mailto:contact@moana-go.pf" className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold hover:opacity-90 transition-opacity">
                <Mail size={15} /> Nous contacter
              </a>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="border-t border-border px-4 sm:px-6 lg:px-12 py-12">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
                <div className="col-span-1 sm:col-span-2 lg:col-span-1">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center"><Sunset size={13} className="text-primary-foreground" /></div>
                    <span className="text-foreground font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>MoanaGo</span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">Votre partenaire de voyage en Polynésie française depuis 2008. Réservations, gastronomie, activités et transferts.</p>
                  <div className="flex gap-3">
                    {[Instagram, Facebook].map((Icon, i) => (
                      <a key={i} href="#" className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"><Icon size={14} /></a>
                    ))}
                  </div>
                </div>
                {[
                  { title: "Explorer", links: ["Hôtels", "Restaurants", "Activités", "Transfers"] },
                  { title: "Destinations", links: ["Bora Bora", "Moorea", "Tahiti", "Raiatea", "Rangiroa"] },
                  { title: "Contact", links: ["+689 40 12 34 56", "contact@moana-go.pf", "Papeete, Tahiti", "Ouvert 7j/7"] },
                ].map(({ title, links }) => (
                  <div key={title}>
                    <h4 className="text-xs font-mono text-primary uppercase tracking-widest mb-4">{title}</h4>
                    <ul className="space-y-2">{links.map(l => <li key={l}><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{l}</a></li>)}</ul>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-muted-foreground font-mono">© 2026 MoanaGo — Tous droits réservés</p>
                <div className="flex items-center gap-4">
                  {["Confidentialité", "CGU", "Mentions légales"].map(l => (
                    <a key={l} href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{l}</a>
                  ))}
                  <button onClick={() => setAdminOpen(true)} className="flex items-center gap-1 text-xs text-muted-foreground/50 hover:text-primary transition-colors">
                    <Shield size={11} /> Admin
                  </button>
                </div>
              </div>
            </div>
          </footer>
        </>
      )}

      {/* ── BOOKING MODAL ── */}
      {booking && (
        <BookingModal booking={booking} onClose={() => setBooking(null)} onAddToCart={item => { addToCart(item); setBooking(null); setCartOpen(true); }} />
      )}

      {/* ── CART DRAWER ── */}
      {cartOpen && (
        <CartDrawer items={cartItems} onRemove={id => setCartItems(p => p.filter(i => i.cartId !== id))} onClose={() => setCartOpen(false)} onCheckout={handleCheckout} isLoggedIn={!!user} />
      )}

      {/* ── AUTH MODAL ── */}
      {authOpen && <AuthModal onClose={() => { setAuthOpen(false); setPendingCheckout(false); }} onLogin={handleLogin} />}

      {/* ── PROFILE MODAL ── */}
      {profileOpen && user && <ProfileModal user={user} onSave={handleProfileSave} onClose={() => setProfileOpen(false)} />}

      {/* ── CONFIRMATION SCREEN ── */}
      {order && <ConfirmationScreen order={order} onClose={() => { setOrder(null); goHome(); }} />}

      {/* ── ADMIN PANEL ── */}
      {adminOpen && <AdminPanel orders={allOrders} onUpdateOrder={handleUpdateOrder} onClose={() => setAdminOpen(false)} />}
    </div>
  );
}
