import { useEffect, useState } from "react";
import { newsData } from "../data/newsData";
import { FaSearch } from "react-icons/fa";

function LatestAtEGov() {
  const [activeCategory, setActiveCategory] = useState("What's New");
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    "What's New",
    "Articles",
    "Whitepapers",
    "Case Studies",
    "Strategy Papers",
    "News & Media",
    "Videos",
    "Newsletter",
  ];

  // category filter
  const categoryFilteredCards = newsData.newsCards.filter(
    (item) => item.category === activeCategory
  );

  // search filter
  const filteredCards = categoryFilteredCards.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [activeCategory, searchTerm]);

  return (
    <section className="bg-[#f3f3f3] py-20">
      <div className="max-w-6xl mx-auto px-4">
        
        <h2 className="text-[1.8rem] lg:text-[2.5rem] max-md:text-center font-light text-[#16246b]">
          Latest at <span className="font-bold">eGov</span>
        </h2>
        
        <div className="mt-10 max-w-md relative">
            <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-[#16246b] rounded-full px-6 py-3 pr-12 outline-none text-[#16246b]"
            />

            <FaSearch className="absolute right-5 top-1/2 -translate-y-1/2 text-[#16246b]" />
        </div>
        <div className="flex flex-wrap gap-3 lg:gap-5 mt-10">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => {
                setActiveCategory(category);
                setSearchTerm("");
              }}
              className={`px-4 py-1 lg:px-8 lg:py-3 rounded-full border text-[0.8rem] lg:text-[1.2rem] font-medium transition-all duration-300
                ${
                  activeCategory === category
                    ? "bg-[#14b8c9] text-white border-[#14b8c9]"
                    : "bg-transparent text-[#16246b] border-[#16246b] hover:bg-[#16246b] hover:text-white"
                }`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
          {loading ? (
            <div className="col-span-full flex justify-center items-center min-h-[400px]">
              <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filteredCards.length > 0 ? (
            filteredCards.map((item) => (
              <div
                key={item.id}
                className="rounded-[28px] overflow-hidden bg-[#dfe8ef]"
              >
                {/* image */}
                <div>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-[250px] object-cover"
                  />
                </div>

                {/* content */}
                <div className="p-7">
                  <h3 className="text-[20px] font-semibold text-[#16246b] leading-[1.4] min-h-[90px]">
                    {item.title}
                  </h3>

                  <ul className="list-disc flex flex-wrap items-center gap-8 text-[#3d4d8d] text-[15px] mt-8">
                    <li>{item.authors}</li>
                    <li>{item.date}</li>
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {item.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-sm px-3 py-1 rounded-full border border-[#16246b] text-[#16246b]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full flex flex-col justify-center items-center min-h-[300px]">
              <h3 className="text-2xl font-semibold text-[#16246b]">
                No Results Found
              </h3>
              <p className="text-gray-500 mt-2">
                Try searching with a different keyword.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default LatestAtEGov;