import React from 'react';

const FilterBar = ({ activeFilter, setActiveFilter, types }) => {
  return (
    <div className="flex flex-wrap gap-4 justify-center mb-12">
      <button
        onClick={() => setActiveFilter('All')}
        className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
          activeFilter === 'All'
            ? 'bg-accent text-white shadow-lg'
            : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
        }`}
      >
        All Professionals
      </button>
      
      {types.map((type) => (
        <button
          key={type}
          onClick={() => setActiveFilter(type)}
          className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
            activeFilter === type
              ? 'bg-accent text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
          }`}
        >
          {type}s
        </button>
      ))}
    </div>
  );
};

export default FilterBar;