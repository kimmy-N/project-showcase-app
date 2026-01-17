function SearchBar({ searchQuery, onSearchChange }) {
    return (
        <div className="mb-6">
            <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Projects"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition shadow-sm"
            />
        </div>
    );
}

export default SearchBar;
