import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import LandingListCard from "./LandingListCard";


const mockData = [
  {
    id: "1",
    title: "Best Coffee Shops in Downtown",
    published_at: "2024-01-15",
    description: "<p>A curated list of the most amazing coffee shops with great ambiance and excellent brews. Perfect for remote work or casual meetings.</p>",
    reactions: 145,
    saves: 89,
    shares: 23,
    location: { city: "New York", country: "USA" },
    category: "Food & Drink",
    is_pinned: false,
    is_saved: true,
    is_liked: true,
    is_followed: false,
    account: {
      id: "user1",
      name: "Sarah Johnson",
      profile_image: null,
    },
  },
  {
    id: "2",
    title: "Top 10 Hiking Trails for Beginners",
    published_at: "2024-01-20",
    description: "<p>Discover easy and scenic hiking trails perfect for beginners. Each trail offers stunning views without requiring advanced hiking skills.</p>",
    reactions: 234,
    saves: 156,
    shares: 45,
    location: { city: "Denver", country: "USA" },
    category: "Outdoor & Nature",
    is_pinned: false,
    is_saved: false,
    is_liked: false,
    is_followed: true,
    account: {
      id: "user2",
      name: "Mike Anderson",
      profile_image: "https://i.pravatar.cc/150?img=12",
    },
  },
  {
    id: "3",
    title: "Hidden Gems: Boutique Bookstores",
    published_at: "2024-02-01",
    description: "<p>Explore charming independent bookstores that offer unique collections and cozy reading nooks. A book lover's paradise!</p>",
    reactions: 198,
    saves: 267,
    shares: 67,
    location: { city: "Portland", country: "USA" },
    category: "Books & Literature",
    is_pinned: true,
    is_saved: true,
    is_liked: true,
    is_followed: false,
    account: {
      id: "user3",
      name: "Emma Davis",
      profile_image: "https://i.pravatar.cc/150?img=5",
    },
  },
  {
    id: "4",
    title: "Must-Visit Art Galleries in Europe",
    published_at: "2024-02-10",
    description: "<p>From contemporary art to classical masterpieces, discover the most inspiring art galleries across European cities.</p>",
    reactions: 312,
    saves: 421,
    shares: 89,
    location: { city: "Paris", country: "France" },
    category: "Art & Culture",
    is_pinned: false,
    is_saved: false,
    is_liked: true,
    is_followed: true,
    account: {
      id: "user4",
      name: "Lucas Martin",
      profile_image: null,
    },
  },
  {
    id: "5",
    title: "Weekend Brunch Spots Worth The Wait",
    published_at: "2024-02-15",
    description: "<p>The ultimate guide to brunch destinations that justify the queue. Exceptional food, creative cocktails, and Instagram-worthy presentations.</p>",
    reactions: 456,
    saves: 389,
    shares: 112,
    location: { city: "Los Angeles", country: "USA" },
    category: "Food & Drink",
    is_pinned: false,
    is_saved: true,
    is_liked: false,
    is_followed: false,
    account: {
      id: "user5",
      name: "Olivia Chen",
      profile_image: "https://i.pravatar.cc/150?img=9",
    },
  },
  {
    id: "6",
    title: "Coworking Spaces for Digital Nomads",
    published_at: "2024-02-20",
    description: "<p>Find the perfect workspace while traveling. These coworking spaces offer fast WiFi, comfortable seating, and vibrant communities.</p>",
    reactions: 278,
    saves: 534,
    shares: 156,
    location: { city: "Bali", country: "Indonesia" },
    category: "Work & Productivity",
    is_pinned: false,
    is_saved: false,
    is_liked: true,
    is_followed: true,
    account: {
      id: "user6",
      name: "James Wilson",
      profile_image: "https://i.pravatar.cc/150?img=14",
    },
  },
];

const ListCardSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth <= 767 : false
);
  const [isTablet, setIsTablet] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 767 && window.innerWidth <= 1280 : false
);
const [isLaptop, setIsLaptop] = useState<boolean>(() =>
  typeof window !== "undefined" ? window.innerWidth > 1280 && window.innerWidth <= 1440 : false
);

useEffect(() => {
  if (typeof window === "undefined") return;

  const handleResize = () => {
    const width = window.innerWidth;
    setIsMobile(width <= 767);
    setIsTablet(width > 767 && width <= 1280);
    setIsLaptop(width > 1280 && width <= 1440);
  };

  handleResize();

  window.addEventListener("resize", handleResize);
  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);

const cardsPerPage = (() => {
  switch (true) {
    case isMobile:
      return 1;
    case isTablet:
      return 2;
    case isLaptop:
      return 3;
    default:
      return 4;
  }
})();
const maxIndex = mockData.length - cardsPerPage;

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mq = window.matchMedia("(max-width: 767px)");
    const handleChange = (evt: MediaQueryList | MediaQueryListEvent) => {
      setIsMobile(Boolean(evt.matches));
    };


    setIsMobile(mq.matches);

  
    if ("addEventListener" in mq) {

      mq.addEventListener("change", handleChange);
    } else if ("addListener" in mq) {
      // @ts-ignore
      mq.addListener(handleChange);
    }

    return () => {
      if ("removeEventListener" in mq) {
        // @ts-ignore
        mq.removeEventListener("change", handleChange);
      } else if ("removeListener" in mq) {
        // @ts-ignore
        mq.removeListener(handleChange);
      }
    };
  }, []);

  const handleNext = () => {
    if (currentIndex < maxIndex) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="mt-18">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-900">What lists look Like</h2>
        <div className="flex gap-3">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`py-4 px-2.5 rounded-lg border transition-all ${
              currentIndex === 0
                ? "border-gray-200 text-gray-300 cursor-not-allowed"
                : "border-gray-700 text-primary hover:text-primary"
            }`}
          >
            <Icon icon="weui:arrow-outlined" className="w-5 h-5 rotate-180" />
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
            className={`py-4 px-2.5 rounded-lg border transition-all ${
              currentIndex >= maxIndex
                ? "border-gray-200 text-gray-300 cursor-not-allowed"
                : "border-gray-700 text-primary hover:text-primary"
            }`}
          >
            <Icon icon="weui:arrow-outlined" className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden pb-3">
        <div
          className="flex transition-transform duration-500 ease-in-out gap-6 mt-6"
          style={{
            transform: `translateX(-${currentIndex * (100 / cardsPerPage + 2)}%)`,
          }}
        >
          {mockData.map((card) => (
            <div
              key={card.id}
              className="flex-shrink-0"
              style={{ width: `calc(${100 / cardsPerPage}%)` }}
            >
              <LandingListCard {...card} />
            </div>
          ))}
        </div>
      </div>

      {/* Dots indicator */}
      <div className="flex justify-center gap-2 mt-6">
        {Array.from({ length: maxIndex + 1 }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all ${
              currentIndex === index
                ? "w-8 bg-primary"
                : "w-2 bg-gray-300 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ListCardSlider;