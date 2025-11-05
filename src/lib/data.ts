export type MarketPrice = {
  commodity: string;
  mandiPrice: number;
  retailPrice: number;
  date: string;
};

export const marketPrices: MarketPrice[] = [
  {
    commodity: "Banana",
    mandiPrice: 300,
    retailPrice: 800,
    date: "Today",
  },
  {
    commodity: "Pomegranate",
    mandiPrice: 8000,
    retailPrice: 12000,
    date: "Today",
  },
  {
    commodity: "Grapes",
    mandiPrice: 4500,
    retailPrice: 7000,
    date: "Today",
  },
  {
    commodity: "Orange",
    mandiPrice: 3500,
    retailPrice: 6000,
    date: "Today",
  },
];

export type Listing = {
  id: string;
  farmerName: string;
  farmerAvatarUrl: string;
  crop: string;
  grade: "A" | "B" | "C";
  quantity: number;
  price: number;
  location: string;
  imageUrl: string;
  imageHint: string;
};

export const listings: Listing[] = [
  {
    id: "1",
    farmerName: "Ramesh Patil",
    farmerAvatarUrl: "https://picsum.photos/seed/farmer1/100/100",
    crop: "Banana",
    grade: "A",
    quantity: 1000,
    price: 350,
    location: "Jalgaon, MH",
    imageUrl: "https://picsum.photos/seed/banana1/600/400",
    imageHint: "banana plantation"
  },
  {
    id: "2",
    farmerName: "Suresh Kumar",
    farmerAvatarUrl: "https://picsum.photos/seed/farmer2/100/100",
    crop: "Banana",
    grade: "B",
    quantity: 2500,
    price: 300,
    location: "Bhusawal, MH",
    imageUrl: "https://picsum.photos/seed/banana2/600/400",
    imageHint: "banana fruit"
  },
  {
    id: "3",
    farmerName: "Gita Deshmukh",
    farmerAvatarUrl: "https://picsum.photos/seed/farmer3/100/100",
    crop: "Banana",
    grade: "A",
    quantity: 500,
    price: 380,
    location: "Raver, MH",
    imageUrl: "https://picsum.photos/seed/banana3/600/400",
    imageHint: "banana hand"
  },
  {
    id: "4",
    farmerName: "Vikram Singh",
    farmerAvatarUrl: "https://picsum.photos/seed/farmer4/100/100",
    crop: "Banana",
    grade: "C",
    quantity: 5000,
    price: 250,
    location: "Yawal, MH",
    imageUrl: "https://picsum.photos/seed/banana4/600/400",
    imageHint: "banana farm"
  },
];
