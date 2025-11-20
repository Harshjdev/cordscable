import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SearchPopup.css";
import { IoCloseCircle } from "react-icons/io5";

const SearchPopup = ({ tagsData, categoryData, showRecentandSearch, setShowPopup }) => {
    const [recentSearches, setRecentSearches] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [showAll, setShowAll] = useState(false);
    const navigate = useNavigate();

    // Load recent searches from localStorage when component mounts
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("recentSearches")) || [];
        setRecentSearches(saved);  // Fetch all recent searches on mount
    }, []);

    const clearSearches = (e) => {
        e.stopPropagation();
        localStorage.removeItem("recentSearches");
        setRecentSearches([]);  // Clear the recent searches state
    };

    // Handle tag click and close the popup
    const handleTagClick = (tagId) => {
        navigate(`/product?tag=${tagId}`);
        setShowPopup(false);
    };

    // Handle category click and close the popup
    const handleCategoryClick = (categoryId) => {
        navigate(`/product?category_id=${categoryId}&per_page=15`);
        setShowPopup(false);
    };

    // Handle recent search item click and close the popup
    const handleRecentClick = (query) => {
        navigate(`/product?search=${encodeURIComponent(query)}`);
        setShowPopup(false);
    };

    const addRecentSearch = (newSearchTerm) => {
        // Retrieve the current list directly from localStorage to ensure latest state
        const savedSearches = JSON.parse(localStorage.getItem("recentSearches")) || [];
        const updatedSearches = [...savedSearches, newSearchTerm];
        localStorage.setItem("recentSearches", JSON.stringify(updatedSearches));
        setRecentSearches(updatedSearches);
    };



    const tagListRaw = Array.isArray(tagsData)
        ? tagsData
        : Array.isArray(tagsData?.data)
            ? tagsData.data
            : [];

    const tagList = [...tagListRaw]
        .sort((a, b) => b.used_count - a.used_count)
        .slice(0, 8);

    const categoryList = Array.isArray(categoryData)
        ? categoryData.slice(0, 8)
        : Array.isArray(categoryData?.data)
            ? categoryData.data.slice(0, 8)
            : [];

    // Add new search term when the user submits the search
    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (!searchTerm.trim()) return;

        // Add the new search term to the recent searches in localStorage and state
        addRecentSearch(searchTerm);

        // Navigate to the search results page
        navigate(`/product?search=${encodeURIComponent(searchTerm)}`);
        setShowPopup(false);  // Close the modal after search
    };

    console.log(recentSearches, "recent")

    return (
        <div className="search-popup">
            {showRecentandSearch && (
                <div className="search-section">
                    <div className="recent">
                        <div className="recent-buttons">
                            {recentSearches.length > 0 && (
                                <button className="clear-btn" onClick={clearSearches}>
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Display all recent searches from localStorage */}
                    <ul className="recentlist">
                        {(showAll ? recentSearches : recentSearches.slice(0, 5)).map((item, index) => (
                            <li key={index} className="recent-item">
                                <span onClick={() => handleRecentClick(item)}>{item}</span>
                                <button
                                    className="remove-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const updated = recentSearches.filter((search) => search !== item);
                                        setRecentSearches(updated);
                                        localStorage.setItem("recentSearches", JSON.stringify(updated));
                                    }}
                                    aria-label="Remove"
                                >
                                    &times;
                                </button>
                            </li>
                        ))}
                    </ul>

                    {/* Show/Hide toggle */}
                    {recentSearches.length > 5 && (
                        <button
                            className="read-more-btn"
                            onClick={() => setShowAll(!showAll)}
                        >
                            {showAll ? "Less" : "More"}
                        </button>
                    )}
                </div>
            )}

            <button onClick={() => setShowPopup(false)} className="closesearch">
                <IoCloseCircle />
            </button>

            {/* Top Searches */}
            {showRecentandSearch && (
                <div className="search-section">
                    <h4>Top Tags</h4>
                    <div className="tags-list">
                        {tagList.length > 0 ? (
                            tagList.map((tag) => (
                                <span
                                    key={tag.id}
                                    className="tag-item"
                                    onClick={() => handleTagClick(tag.id)}
                                >
                                    {tag.title}
                                </span>
                            ))
                        ) : (
                            <p>No tags found.</p>
                        )}
                    </div>
                </div>
            )}

            {/* Top Categories */}
            <div className="search-section">
                <h4>Top Categories</h4>
                <div className="category-grid">
                    {categoryList.length > 0 ? (
                        categoryList.map((cat) => (
                            <div
                                key={cat.id}
                                className="category-card"
                                onClick={() => handleCategoryClick(cat.id)}
                            >
                                <img
                                    src={cat.image_url}
                                    alt={cat.title || cat.category_name}
                                    className="category-card-image"
                                />
                                <div className="category-card-title">
                                    {cat.title || cat.category_name}
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>No categories found.</p>
                    )}
                </div>
                <button className="viewallcat">View All Categories</button>
            </div>
        </div>
    );
};

export default SearchPopup;
