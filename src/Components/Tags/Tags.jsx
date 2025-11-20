import "./Tags.css";
import { useNavigate } from "react-router-dom";
import { useState, useMemo } from "react";

const Tags = ({ tagsData, limit = 30, enableShowMore = false, onTagClick }) => {
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);

  const tags = useMemo(() => {
    const raw = Array.isArray(tagsData?.data)
      ? tagsData.data
      : Array.isArray(tagsData)
        ? tagsData
        : [];
    return [...raw].sort(() => Math.random() - 0.5);
  }, [tagsData]);

  const visibleTags = enableShowMore && !showAll ? tags.slice(0, limit) : tags;
  const shouldShowToggleButton = enableShowMore && tags.length > limit;

  // --- Find min & max used_count ---
  const counts = tags.map(t => t.used_count);
  const minCount = Math.min(...counts);
  const maxCount = Math.max(...counts);

  // --- Map count to font size ---
  const getFontSize = (count) => {
    const minFont = 14; // font size for min count
    const maxFont = 28; // font size for max count
    if (maxCount === minCount) return (minFont + maxFont) / 2; // all same
    // Linear interpolation
    const ratio = (count - minCount) / (maxCount - minCount);
    return minFont + ratio * (maxFont - minFont);
  };

  const handleClick = (tagId) => {
    if (onTagClick) {
      onTagClick(tagId);
    } else {
      const newParams = new URLSearchParams();
      newParams.set("tag", tagId);
      navigate(`/product?${newParams.toString()}`);
    }
  };

  return (
    <div className="tags-container">
      <div className="tags-box">
        {visibleTags.map((item) => (
          <span
            key={item.id}
            className="tag"
            style={{
              fontSize: `${getFontSize(item.used_count)}px`,
              color: "#3065CB",
            }}
            onClick={() => handleClick(item.id)}
          >
            {item.title || item.name}
          </span>
        ))}
        {shouldShowToggleButton && (
          <div className="tags-controls">
            {showAll ? (
              <button className="read-more-btn" onClick={() => setShowAll(false)}>
                Show Less
              </button>
            ) : (
              <button className="read-more-btn" onClick={() => setShowAll(true)}>
                +{tags.length - limit} More
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};


export default Tags;
