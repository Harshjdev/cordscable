import "./ProductCategories.css";
import { useState } from "react";
import CardSlider from "../CardSlider/CardSlider";

const ProductCategories = ({ categoryData, onSelectCategory }) => {
    const [activeCategory, setActiveCategory] = useState(null);

    const handleSelect = (id) => {
        setActiveCategory(id);
        onSelectCategory(id);
    };

    return (
        <div className="productcat">
            <h2>Product Categories</h2>

            {/* Desktop wrapper */}
            <div className="category-buttons-wrapper homedesk-only">
                {categoryData?.data?.length > 0 ? (
                    <CardSlider
                        items={categoryData.data}
                        desktopSlides={9}
                        variant="categories"
                        renderItem={(item) => (
                            <button
                                className={`category-slide ${activeCategory === item.id ? "catactive" : ""}`}
                                onClick={() => handleSelect(item.id)}
                            >
                                <figure>
                                    <img
                                        src={item.image_url || "/images/placeholder.png"}
                                        alt={item.title}
                                        loading="lazy"
                                    />
                                </figure>
                                <p className="catname">{item.title}</p>
                            </button>
                        )}
                    />
                ) : (
                    <p>Loading categories...</p>
                )}
            </div>

            {/* Mobile slider */}
            <div className="mobile-only">
                {categoryData?.data?.length > 0 ? (
                    <CardSlider
                        items={categoryData.data}
                        mobileSlides={4}
                        renderItem={(item) => (
                            <button
                                className={`category-slide ${activeCategory === item.id ? "catactive" : ""}`}
                                onClick={() => handleSelect(item.id)}
                            >
                                <figure>
                                    <img
                                        src={item.image_url || "/images/placeholder.png"}
                                        alt={item.title}
                                        loading="lazy"
                                    />

                                </figure>
                                <p className="catname">{item.title}</p>
                            </button>
                        )}
                    />
                ) : (
                    <p>Loading categories...</p>
                )}
            </div>

        </div>
    );
};

export default ProductCategories;
