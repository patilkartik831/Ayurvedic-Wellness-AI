
import { DoshaType, Question, Doctor, Medicine } from './types';

export const MEDICINES: Medicine[] = [
  {
    id: 1,
    name: "Ashwagandha Churna",
    category: "Vitality",
    price: 450,
    description: "Pure organic Ashwagandha root powder for stress relief and energy.",
    benefits: "Reduces Vata imbalance, improves sleep, and boosts immunity.",
    imageUrl: "https://images.unsplash.com/photo-1615485290382-441e4d0c9cb5?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Triphala Tablets",
    category: "Digestion",
    price: 320,
    description: "A powerful blend of Amla, Haritaki, and Bibhitaki.",
    benefits: "Excellent for detoxing, improving digestion, and balancing all three doshas.",
    imageUrl: "https://images.unsplash.com/photo-1547922657-b370d199b93d?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Brahmi Vati",
    category: "Brain Health",
    price: 580,
    description: "Ayurvedic supplement for memory and cognitive function.",
    benefits: "Calms Pitta, sharpens memory, and reduces mental fatigue.",
    imageUrl: "https://images.unsplash.com/photo-1626716493137-b67fe9501e76?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Chyawanprash Special",
    category: "Immunity",
    price: 850,
    description: "Ancient herbal jam rich in Vitamin C and antioxidant herbs.",
    benefits: "Rejuvenates the body, protects against seasonal infections.",
    imageUrl: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Giloy Immunity Kada",
    category: "Kada",
    price: 290,
    description: "A potent decoction of Giloy (Guduchi) stems for fever and immunity.",
    benefits: "Reduces chronic fever, purifies blood, and manages Kapha-Pitta disorders.",
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "Organic Tulsi Leaves",
    category: "Herb",
    price: 150,
    description: "Sun-dried holy basil leaves for respiratory wellness.",
    benefits: "Natural relief for cough, cold, and seasonal allergies. Balances Kapha.",
    imageUrl: "https://images.unsplash.com/photo-1627440315758-963bb3009581?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 7,
    name: "Dashmoolarishta",
    category: "Kada",
    price: 420,
    description: "Fermented liquid herbal tonic made from ten roots.",
    benefits: "Highly effective for post-natal recovery and general Vata weakness.",
    imageUrl: "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 8,
    name: "Haridra (Turmeric) Powder",
    category: "Herb",
    price: 180,
    description: "High-curcumin organic turmeric powder for inflammation.",
    benefits: "Natural antibiotic, skin healer, and detoxifies the liver.",
    imageUrl: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 9,
    name: "Ayush Kwath Powder",
    category: "Kada",
    price: 240,
    description: "Traditional Ministry of Ayush formulation for respiratory protection.",
    benefits: "Balances Kapha, prevents congestion, and improves lung capacity.",
    imageUrl: "https://images.unsplash.com/photo-1594750801314-b8664188383a?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 10,
    name: "Neem Purifying Tablets",
    category: "Herb",
    price: 350,
    description: "Concentrated Neem leaf extract for blood purification.",
    benefits: "Clears acne, manages Pitta-related skin issues, and kills gut parasites.",
    imageUrl: "https://images.unsplash.com/photo-1606757389100-2476cc7872aa?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 11,
    name: "Arjuna Heart Tonic",
    category: "Medicine",
    price: 480,
    description: "Bark extract of the Terminalia Arjuna tree for cardiovascular health.",
    benefits: "Strengthens heart muscles and maintains healthy blood pressure.",
    imageUrl: "https://images.unsplash.com/photo-1502741126161-b048400d085d?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 12,
    name: "Kanchanar Guggulu",
    category: "Medicine",
    price: 520,
    description: "Powerful detoxifier for the lymphatic system and glands.",
    benefits: "Reduces Kapha swellings and supports healthy thyroid function.",
    imageUrl: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 13,
    name: "Shatavari Capsules",
    category: "Vitality",
    price: 490,
    description: "Asparagus racemosus extract for hormonal balance.",
    benefits: "Rejuvenating tonic for women's health and Pitta cooling.",
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&auto=format&fit=crop"
  }
];

export const MOCK_PATIENTS = [
  { 
    id: 101, 
    name: "Rahul Khanna", 
    age: 28, 
    dosha: DoshaType.Vata, 
    status: "Waiting", 
    time: "10:30 AM",
    scores: { [DoshaType.Vata]: 65, [DoshaType.Pitta]: 20, [DoshaType.Kapha]: 15 },
    concerns: "Persistent insomnia, dry skin, and digestive gas."
  },
  { 
    id: 102, 
    name: "Priya Sharma", 
    age: 34, 
    dosha: DoshaType.Pitta, 
    status: "Next", 
    time: "11:15 AM",
    scores: { [DoshaType.Vata]: 15, [DoshaType.Pitta]: 70, [DoshaType.Kapha]: 15 },
    concerns: "Hyperacidity and skin rashes after spicy food."
  }
];

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "How would you describe your body frame?",
    category: "Physical",
    options: [
      { text: "Thin, bony, or very tall/short", dosha: DoshaType.Vata },
      { text: "Medium, muscular, well-proportioned", dosha: DoshaType.Pitta },
      { text: "Large, sturdy, or broad-shouldered", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 2,
    text: "How easily do you gain or lose weight?",
    category: "Physical",
    options: [
      { text: "Hard to gain weight, stay thin easily", dosha: DoshaType.Vata },
      { text: "Easy to gain, easy to lose", dosha: DoshaType.Pitta },
      { text: "Gain weight easily, hard to lose", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 3,
    text: "Describe your skin texture.",
    category: "Physical",
    options: [
      { text: "Dry, rough, cool, or cracked", dosha: DoshaType.Vata },
      { text: "Warm, oily, sensitive, or prone to acne", dosha: DoshaType.Pitta },
      { text: "Thick, smooth, cool, moist, or pale", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 4,
    text: "What is your hair naturally like?",
    category: "Physical",
    options: [
      { text: "Dry, brittle, frizzy, or curly", dosha: DoshaType.Vata },
      { text: "Fine, soft, straight, or early graying", dosha: DoshaType.Pitta },
      { text: "Thick, wavy, lustrous, or strong", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 5,
    text: "How would you describe your eyes?",
    category: "Physical",
    options: [
      { text: "Small, dry, active, or sunken", dosha: DoshaType.Vata },
      { text: "Sharp, penetrating, sensitive to light", dosha: DoshaType.Pitta },
      { text: "Large, pleasant, thick-lashed, or calm", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 6,
    text: "How is your appetite usually?",
    category: "Digestion",
    options: [
      { text: "Irregular, variable, or easily distracted", dosha: DoshaType.Vata },
      { text: "Strong, sharp, unbearable if delayed", dosha: DoshaType.Pitta },
      { text: "Steady, low, can easily skip meals", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 7,
    text: "What digestive issues do you face most?",
    category: "Digestion",
    options: [
      { text: "Gas, bloating, or constipation", dosha: DoshaType.Vata },
      { text: "Acidity, heartburn, or inflammation", dosha: DoshaType.Pitta },
      { text: "Slow digestion, heaviness after eating", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 8,
    text: "How much do you typically sweat?",
    category: "Physical",
    options: [
      { text: "Scanty, minimal, or odorless", dosha: DoshaType.Vata },
      { text: "Profuse, warm, with strong odor", dosha: DoshaType.Pitta },
      { text: "Moderate, steady, or pleasant smell", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 9,
    text: "How is your sleep pattern?",
    category: "Lifestyle",
    options: [
      { text: "Light, interrupted, or difficulty falling asleep", dosha: DoshaType.Vata },
      { text: "Moderate, sound, but can wake up early", dosha: DoshaType.Pitta },
      { text: "Deep, heavy, hard to wake up in morning", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 10,
    text: "How do you typically speak?",
    category: "Behavior",
    options: [
      { text: "Fast, talkative, or jumping between topics", dosha: DoshaType.Vata },
      { text: "Sharp, precise, logical, or argumentative", dosha: DoshaType.Pitta },
      { text: "Slow, thoughtful, calm, or minimal", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 11,
    text: "How is your mental activity?",
    category: "Mind",
    options: [
      { text: "Restless, creative, imaginative, anxious", dosha: DoshaType.Vata },
      { text: "Intellectual, aggressive, focused, angry", dosha: DoshaType.Pitta },
      { text: "Calm, steady, stable, sometimes lethargic", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 12,
    text: "Describe your memory.",
    category: "Mind",
    options: [
      { text: "Learn fast, forget fast", dosha: DoshaType.Vata },
      { text: "Good comprehension, long-term focus", dosha: DoshaType.Pitta },
      { text: "Slow to learn, but never forget", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 13,
    text: "How do you react under stress?",
    category: "Behavior",
    options: [
      { text: "Fear, worry, anxiety, or nervousness", dosha: DoshaType.Vata },
      { text: "Anger, irritability, frustration, heat", dosha: DoshaType.Pitta },
      { text: "Withdrawal, depression, or avoidant", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 14,
    text: "What are your financial habits?",
    category: "Behavior",
    options: [
      { text: "Spend money impulsively on small things", dosha: DoshaType.Vata },
      { text: "Spend money on luxury or planned goals", dosha: DoshaType.Pitta },
      { text: "Save money consistently, rarely spend", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 15,
    text: "How do you make decisions?",
    category: "Behavior",
    options: [
      { text: "Indecisive, change mind frequently", dosha: DoshaType.Vata },
      { text: "Decisive, logical, and firm", dosha: DoshaType.Pitta },
      { text: "Slow, cautious, considers all feelings", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 16,
    text: "How is your physical activity level?",
    category: "Lifestyle",
    options: [
      { text: "Very active, always on the move, restless", dosha: DoshaType.Vata },
      { text: "Moderate, competitive, results-oriented", dosha: DoshaType.Pitta },
      { text: "Slow, steady, prefers sitting/relaxing", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 17,
    text: "What weather do you prefer?",
    category: "Lifestyle",
    options: [
      { text: "Warm and humid (dislike cold/dry)", dosha: DoshaType.Vata },
      { text: "Cool and dry (dislike heat)", dosha: DoshaType.Pitta },
      { text: "Warm and dry (dislike cold/damp)", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 18,
    text: "Describe your moods.",
    category: "Mind",
    options: [
      { text: "Changeable, energetic, enthusiastic", dosha: DoshaType.Vata },
      { text: "Focused, determined, passionate", dosha: DoshaType.Pitta },
      { text: "Patient, compassionate, loyal", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 19,
    text: "How do you walk?",
    category: "Physical",
    options: [
      { text: "Fast, light, short steps", dosha: DoshaType.Vata },
      { text: "Determined, medium pace, steady stride", dosha: DoshaType.Pitta },
      { text: "Slow, graceful, heavy, rhythmic", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 20,
    text: "How is your physical stamina?",
    category: "Physical",
    options: [
      { text: "Low, tire easily, energy in bursts", dosha: DoshaType.Vata },
      { text: "Moderate, steady energy", dosha: DoshaType.Pitta },
      { text: "High, can work for long hours, slow start", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 21,
    text: "How would you describe your beliefs?",
    category: "Mind",
    options: [
      { text: "Changeable, open to everything, scattered", dosha: DoshaType.Vata },
      { text: "Convincing, strong, logical, leadership-oriented", dosha: DoshaType.Pitta },
      { text: "Steady, loyal, faithful, hard to change", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 22,
    text: "How is your focus and concentration?",
    category: "Mind",
    options: [
      { text: "Short-lived, easily distracted", dosha: DoshaType.Vata },
      { text: "Intense, penetrating, narrow-focused", dosha: DoshaType.Pitta },
      { text: "Steady, long-term, hard to start", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 23,
    text: "Reaction to strong coffee/stimulants?",
    category: "Lifestyle",
    options: [
      { text: "Makes me jittery, anxious, or keeps me awake", dosha: DoshaType.Vata },
      { text: "Increases focus, but may cause acidity", dosha: DoshaType.Pitta },
      { text: "Makes me feel energetic and alive", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 24,
    text: "How do you maintain friendships?",
    category: "Behavior",
    options: [
      { text: "Many casual friends, change circles often", dosha: DoshaType.Vata },
      { text: "Selected friends, can be competitive or critical", dosha: DoshaType.Pitta },
      { text: "Few deep, life-long friends, very loyal", dosha: DoshaType.Kapha }
    ]
  },
  {
    id: 25,
    text: "What is your dominant negative emotion?",
    category: "Mind",
    options: [
      { text: "Fear or Worry", dosha: DoshaType.Vata },
      { text: "Anger or Irritation", dosha: DoshaType.Pitta },
      { text: "Greed or Attachment", dosha: DoshaType.Kapha }
    ]
  }
];

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: 1,
    name: "Dr. Rajesh Sharma",
    specialty: "Panchakarma Specialist",
    location: "Mumbai, India",
    experience: 15,
    rating: 4.8,
    imageUrl: "https://picsum.photos/100/100?random=1",
    available: true,
    availableSlots: [
      { date: "Oct 24", times: ["10:00 AM", "11:30 AM", "04:00 PM"] },
      { date: "Oct 25", times: ["09:00 AM", "02:00 PM", "05:00 PM"] }
    ]
  },
  {
    id: 2,
    name: "Dr. Ananya Iyer",
    specialty: "Ayurvedic Nutritionist",
    location: "Bangalore, India",
    experience: 8,
    rating: 4.9,
    imageUrl: "https://picsum.photos/100/100?random=2",
    available: true,
    availableSlots: [
      { date: "Oct 24", times: ["12:00 PM", "01:30 PM"] },
      { date: "Oct 26", times: ["10:00 AM", "03:00 PM"] }
    ]
  },
  {
    id: 10,
    name: "Dr. Tushar Varma",
    specialty: "Nadi Pariksha Specialist",
    location: "Pune, India",
    experience: 12,
    rating: 4.9,
    imageUrl: "https://picsum.photos/100/100?random=10",
    available: true,
    availableSlots: [
      { date: "Oct 25", times: ["10:00 AM", "12:00 PM", "04:00 PM"] },
      { date: "Oct 26", times: ["09:00 AM", "11:00 AM"] }
    ]
  }
];

export const DOSHA_DETAILS = {
  [DoshaType.Vata]: {
    element: "Air + Ether",
    qualities: "Dry, light, cold, rough, subtle, mobile, clear",
    strengths: "Creative, quick learner, energetic, flexible, enthusiastic, imaginative",
    weaknesses: "Anxiety, dry skin, constipation, insomnia, poor circulation, fear",
    diet: "Warm, cooked foods (soups, stews), sweet/sour/salty tastes. Use ghee and warming spices like ginger. Avoid raw foods and cold drinks.",
    yoga: "Grounding poses (Mountain, Tree, Warrior), slow flow, restorative yoga, meditation for calming the mind."
  },
  [DoshaType.Pitta]: {
    element: "Fire + Water",
    qualities: "Oily, sharp, hot, light, fleshy smell, spreading, liquid",
    strengths: "Intelligent, strong digestion, good leader, precise, courageous, ambitious",
    weaknesses: "Anger, inflammation, acidity, skin rashes, heartburn, perfectionism",
    diet: "Cooling foods, sweet/bitter/astringent tastes. Eat salads, green veggies, coconut. Avoid spicy, fried, and fermented foods.",
    yoga: "Cooling poses (Moon salutation), forward bends, twists, shoulder stands. Practice in a cool environment, avoid overheating."
  },
  [DoshaType.Kapha]: {
    element: "Earth + Water",
    qualities: "Heavy, slow, cool, oily, smooth, dense, soft, stable",
    strengths: "Calm, loyal, strong stamina, good memory, compassionate, patient, stable",
    weaknesses: "Lethargy, weight gain, congestion, depression, greed, attachment",
    diet: "Light, dry, warm foods, pungent/bitter/astringent tastes. Eat spicy foods, legumes. Avoid dairy, heavy sweets, and oily foods.",
    yoga: "Stimulating poses (Sun salutation), backbends, vigorous flow, chest openers. Practice with energy and heat."
  },
  [DoshaType.Tridosha]: {
    element: "Balanced Elements",
    qualities: "Balanced combination of all elements",
    strengths: "Excellent health, longevity, balanced mind, adaptability",
    weaknesses: "Rarely ill but needs to maintain balance of all three",
    diet: "Balanced diet according to season. Eat according to the aggravated dosha of the season.",
    yoga: "Balanced practice incorporating grounding, cooling, and stimulating poses."
  }
};
