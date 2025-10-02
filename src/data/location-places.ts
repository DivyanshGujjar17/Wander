export interface Place {
  name: string;
  type: 'attraction' | 'hotel' | 'restaurant';
  description: string;
  rating?: number;
}

export const locationPlaces: Record<string, Place[]> = {
  "Jaipur": [
    { name: "Hawa Mahal", type: "attraction", description: "Palace of Winds - Iconic pink facade", rating: 4.8 },
    { name: "Amber Fort", type: "attraction", description: "Majestic hilltop fort with stunning architecture", rating: 4.9 },
    { name: "City Palace", type: "attraction", description: "Royal residence with museums and courtyards", rating: 4.7 },
    { name: "Jal Mahal", type: "attraction", description: "Water Palace in the middle of Man Sagar Lake", rating: 4.6 },
    { name: "Taj Rambagh Palace", type: "hotel", description: "5-star heritage hotel, former royal residence", rating: 4.9 },
    { name: "The Oberoi Rajvilas", type: "hotel", description: "Luxury resort with traditional Rajasthani architecture", rating: 4.8 },
    { name: "Hotel Pearl Palace", type: "hotel", description: "Budget-friendly boutique hotel in the heart of city", rating: 4.5 },
    { name: "Laxmi Mishthan Bhandar", type: "restaurant", description: "Famous for traditional Rajasthani sweets and snacks", rating: 4.6 },
  ],
  "Udaipur": [
    { name: "City Palace", type: "attraction", description: "Palatial complex overlooking Lake Pichola", rating: 4.8 },
    { name: "Lake Pichola", type: "attraction", description: "Scenic lake with boat rides and sunset views", rating: 4.9 },
    { name: "Jag Mandir", type: "attraction", description: "Island palace on Lake Pichola", rating: 4.7 },
    { name: "Taj Lake Palace", type: "hotel", description: "Luxury floating palace hotel", rating: 5.0 },
    { name: "The Oberoi Udaivilas", type: "hotel", description: "Grand heritage resort on Lake Pichola", rating: 4.9 },
    { name: "Hotel Udai Kothi", type: "hotel", description: "Rooftop restaurant with lake views", rating: 4.6 },
  ],
  "Jodhpur": [
    { name: "Mehrangarh Fort", type: "attraction", description: "Massive hilltop fort with museum", rating: 4.9 },
    { name: "Umaid Bhawan Palace", type: "attraction", description: "Royal palace and museum", rating: 4.8 },
    { name: "Jaswant Thada", type: "attraction", description: "White marble memorial", rating: 4.6 },
    { name: "Taj Umaid Bhawan Palace", type: "hotel", description: "Heritage palace hotel", rating: 4.9 },
    { name: "Raas Jodhpur", type: "hotel", description: "Boutique hotel near Mehrangarh Fort", rating: 4.7 },
  ],
  "Kochi": [
    { name: "Fort Kochi", type: "attraction", description: "Historic area with colonial architecture", rating: 4.7 },
    { name: "Chinese Fishing Nets", type: "attraction", description: "Iconic fishing nets at sunset", rating: 4.5 },
    { name: "Mattancherry Palace", type: "attraction", description: "Dutch Palace with murals", rating: 4.6 },
    { name: "Brunton Boatyard", type: "hotel", description: "Heritage hotel on the waterfront", rating: 4.8 },
    { name: "The Malabar House", type: "hotel", description: "Boutique heritage hotel", rating: 4.7 },
  ],
  "Munnar": [
    { name: "Tea Gardens", type: "attraction", description: "Endless tea plantations", rating: 4.8 },
    { name: "Eravikulam National Park", type: "attraction", description: "Home to Nilgiri Tahr", rating: 4.7 },
    { name: "Mattupetty Dam", type: "attraction", description: "Scenic dam and lake", rating: 4.5 },
    { name: "The Windermere Estate", type: "hotel", description: "Colonial-era plantation bungalow", rating: 4.8 },
    { name: "Blanket Hotel & Spa", type: "hotel", description: "Luxury resort in tea estates", rating: 4.7 },
  ],
  "Alleppey": [
    { name: "Backwaters", type: "attraction", description: "Houseboat cruises through canals", rating: 4.9 },
    { name: "Alappuzha Beach", type: "attraction", description: "Scenic beach with pier", rating: 4.5 },
    { name: "Luxury Houseboats", type: "hotel", description: "Traditional Kerala houseboats with modern amenities", rating: 4.8 },
    { name: "Emerald Isle Heritage Villa", type: "hotel", description: "Heritage property on backwaters", rating: 4.7 },
  ],
  "Manali": [
    { name: "Rohtang Pass", type: "attraction", description: "High mountain pass with snow", rating: 4.8 },
    { name: "Solang Valley", type: "attraction", description: "Adventure sports hub", rating: 4.7 },
    { name: "Hidimba Devi Temple", type: "attraction", description: "Ancient wooden temple in cedar forest", rating: 4.6 },
    { name: "The Himalayan", type: "hotel", description: "Luxury resort with mountain views", rating: 4.8 },
    { name: "Manu Allaya Resort", type: "hotel", description: "Riverside luxury resort", rating: 4.7 },
    { name: "Hotel Snow Valley", type: "hotel", description: "Budget-friendly hotel near Mall Road", rating: 4.4 },
  ],
  "Shimla": [
    { name: "The Ridge", type: "attraction", description: "Open space in the heart of Shimla", rating: 4.6 },
    { name: "Mall Road", type: "attraction", description: "Shopping and dining promenade", rating: 4.5 },
    { name: "Jakhu Temple", type: "attraction", description: "Hilltop Hanuman temple", rating: 4.7 },
    { name: "Wildflower Hall", type: "hotel", description: "Oberoi luxury resort in pine forests", rating: 4.9 },
    { name: "The Oberoi Cecil", type: "hotel", description: "Colonial-era heritage hotel", rating: 4.8 },
    { name: "Hotel Combermere", type: "hotel", description: "Heritage hotel on Mall Road", rating: 4.5 },
  ],
  "Dharamshala": [
    { name: "McLeod Ganj", type: "attraction", description: "Tibetan culture and Dalai Lama residence", rating: 4.8 },
    { name: "Triund Trek", type: "attraction", description: "Popular trekking destination", rating: 4.9 },
    { name: "Namgyal Monastery", type: "attraction", description: "Dalai Lama's monastery", rating: 4.7 },
    { name: "Fortune Park Moksha", type: "hotel", description: "Resort with valley views", rating: 4.6 },
    { name: "The Pavilion Hotel", type: "hotel", description: "British-era hotel in McLeod Ganj", rating: 4.5 },
  ],
  "North Goa": [
    { name: "Baga Beach", type: "attraction", description: "Popular beach with water sports", rating: 4.5 },
    { name: "Fort Aguada", type: "attraction", description: "17th-century Portuguese fort", rating: 4.7 },
    { name: "Calangute Beach", type: "attraction", description: "Queen of Beaches", rating: 4.4 },
    { name: "Taj Fort Aguada Resort", type: "hotel", description: "Luxury beachfront resort", rating: 4.8 },
    { name: "W Goa", type: "hotel", description: "Contemporary luxury resort", rating: 4.7 },
    { name: "Hotel Baga Marina", type: "hotel", description: "Beach hotel near Baga", rating: 4.3 },
  ],
  "South Goa": [
    { name: "Palolem Beach", type: "attraction", description: "Crescent-shaped peaceful beach", rating: 4.8 },
    { name: "Cabo de Rama Fort", type: "attraction", description: "Ancient fort with ocean views", rating: 4.6 },
    { name: "Butterfly Beach", type: "attraction", description: "Secluded beach accessible by boat", rating: 4.7 },
    { name: "The Leela Goa", type: "hotel", description: "Luxury beach resort", rating: 4.8 },
    { name: "Alila Diwa Goa", type: "hotel", description: "Contemporary resort in rice fields", rating: 4.7 },
  ],
  "Chennai": [
    { name: "Marina Beach", type: "attraction", description: "World's second-longest urban beach", rating: 4.5 },
    { name: "Kapaleeshwarar Temple", type: "attraction", description: "Ancient Shiva temple", rating: 4.7 },
    { name: "Fort St. George", type: "attraction", description: "First English fortress in India", rating: 4.4 },
    { name: "ITC Grand Chola", type: "hotel", description: "Luxury hotel inspired by Chola dynasty", rating: 4.8 },
    { name: "The Raintree Hotel", type: "hotel", description: "Boutique hotel near Marina Beach", rating: 4.6 },
  ],
  "Madurai": [
    { name: "Meenakshi Temple", type: "attraction", description: "Historic Hindu temple with intricate architecture", rating: 4.9 },
    { name: "Thirumalai Nayakkar Palace", type: "attraction", description: "17th-century palace", rating: 4.6 },
    { name: "Gandhi Memorial Museum", type: "attraction", description: "Museum on Gandhi's life", rating: 4.5 },
    { name: "Heritage Madurai", type: "hotel", description: "Luxury hotel near Meenakshi Temple", rating: 4.7 },
    { name: "The Gateway Hotel Pasumalai", type: "hotel", description: "Hilltop resort with city views", rating: 4.6 },
  ],
  "Ooty": [
    { name: "Botanical Gardens", type: "attraction", description: "Historic gardens with rare plants", rating: 4.7 },
    { name: "Ooty Lake", type: "attraction", description: "Scenic lake with boating", rating: 4.5 },
    { name: "Nilgiri Mountain Railway", type: "attraction", description: "UNESCO heritage toy train", rating: 4.8 },
    { name: "Taj Savoy Hotel", type: "hotel", description: "Colonial-era heritage hotel", rating: 4.8 },
    { name: "Sterling Ooty Elk Hill", type: "hotel", description: "Resort with valley views", rating: 4.5 },
  ],
  "Rishikesh": [
    { name: "Laxman Jhula", type: "attraction", description: "Iconic suspension bridge over Ganga", rating: 4.7 },
    { name: "Triveni Ghat", type: "attraction", description: "Sacred bathing ghat with evening aarti", rating: 4.8 },
    { name: "Beatles Ashram", type: "attraction", description: "Abandoned ashram with street art", rating: 4.6 },
    { name: "Ananda in the Himalayas", type: "hotel", description: "Luxury wellness retreat", rating: 4.9 },
    { name: "Aloha on the Ganges", type: "hotel", description: "Riverside resort", rating: 4.6 },
  ],
  "Nainital": [
    { name: "Naini Lake", type: "attraction", description: "Pear-shaped lake in the heart of town", rating: 4.7 },
    { name: "Naina Devi Temple", type: "attraction", description: "Sacred temple on lake shore", rating: 4.6 },
    { name: "Snow View Point", type: "attraction", description: "Panoramic Himalayan views", rating: 4.8 },
    { name: "The Manu Maharani", type: "hotel", description: "Luxury hotel with lake views", rating: 4.7 },
    { name: "Shervani Hilltop", type: "hotel", description: "Resort with valley views", rating: 4.5 },
  ],
  "Haridwar": [
    { name: "Har Ki Pauri", type: "attraction", description: "Sacred ghat with evening Ganga Aarti", rating: 4.9 },
    { name: "Mansa Devi Temple", type: "attraction", description: "Hilltop temple accessible by cable car", rating: 4.7 },
    { name: "Chandi Devi Temple", type: "attraction", description: "Ancient temple on Neel Parvat", rating: 4.6 },
    { name: "Haveli Hari Ganga", type: "hotel", description: "Heritage hotel on Ganga banks", rating: 4.7 },
    { name: "Ganga Lahari", type: "hotel", description: "Hotel with river views", rating: 4.5 },
  ],
};

export function getPlacesByLocation(locationName: string): Place[] {
  return locationPlaces[locationName] || [];
}
