import { useState } from "react";

function App() {
  // Price range state
  const [priceRange, setPriceRange] = useState({
    lessThan300: false,
    between300And600: false,
    greaterThan600: false,
  });

  // Sort option state
  const [sortBy, setSortBy] = useState("relevance");

  // Price options
  const priceOptions = [
    { key: "lessThan300", label: "Less than Rs. 300" },
    { key: "between300And600", label: "Rs.300 - Rs.600" },
    { key: "greaterThan600", label: "Greater than Rs. 600" },
  ];

  // Sort options
  const sortOptions = [
    { value: "relevance", label: "Relevance (Default)" },
    { value: "delivery", label: "Delivery Time" },
    { value: "rating", label: "Rating" },
    { value: "costLowHigh", label: "Cost: Low to High" },
    { value: "costHighLow", label: "Cost: High to Low" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Price Range Section */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Price Range</h2>
          {priceOptions.map((option) => (
            <label key={option.key} className="flex items-center gap-3 mb-4 cursor-pointer">
              <input
                type="checkbox"
                checked={priceRange[option.key]}
                onChange={() =>
                  setPriceRange((prev) => ({ ...prev, [option.key]: !prev[option.key] }))
                }
                className="w-5 h-5 cursor-pointer accent-gray-600"
              />
              <span className="text-gray-700">{option.label}</span>
            </label>
          ))}
        </div>

        {/* Sort By Section */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Sort By</h2>
          {sortOptions.map((option) => (
            <label key={option.value} className="flex items-center gap-3 mb-4 cursor-pointer">
              <input
                type="radio"
                name="sortBy"
                value={option.value}
                checked={sortBy === option.value}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-5 h-5 cursor-pointer accent-orange-500"
              />
              <span className="text-gray-700">{option.label}</span>
            </label>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;
