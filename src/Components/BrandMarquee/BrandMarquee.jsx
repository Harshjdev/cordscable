import React from "react";
import "./BrandMarquee.css";

const Marquee = ({
    content,
    brandsData = {},
    clients = [],
    headline,
    speed = 5,
    direction = "left",
}) => {
    const headlineText = headline?.status ? headline.data : null;

    const safeClients = Array.isArray(clients) ? clients : [];

    const combinedImages = [
        ...(brandsData?.data || []).map((item, index) => ({
            src: item.image_url,
            alt: item.title || `brand-${index}`,
            brand_id: item.id,
            slug: item.slug,
        })),
        ...safeClients.map((item, index) => ({
            src: item.image_url || item.src,
            alt: item.title || item.alt || `client-${index}`,
            brand_id: item.id,
            slug: item.slug,
        })),
    ];

    const handleBrandClick = (brandId, slug) => {
        if (brandId && slug) {
            window.open(`/brand/${slug}?brand_id=${brandId}`, "_blank");
        }
    };

    const defaultShortContent =
        "Business Recovery After COVID — Products and solutions to help your business move";

    const contentToDisplay =
        Array.isArray(content) && content.length > 0
            ? content
            : content
                ? [content]
                : [defaultShortContent];

    const hasLoopData =
        (brandsData?.data?.length || 0) > 0 ||
        safeClients.length > 0 ||
        contentToDisplay.length > 0;

    if (!hasLoopData) return null;

    return (
        <div className="marquee-container">
            <div className="marquee-section">
                <div className="marquee-wrapper">

                    {/* Main Marquee */}
                    <div className="marquee-loop-wrapper">
                        <marquee
                            direction={direction}
                            scrollamount={speed}
                            loop="infinite"
                            className="marquee-tag"
                        >
                            {/* Text */}
                            {contentToDisplay.map((text, index) => (
                                <span key={`text-${index}`} className="marquee-text">
                                    {text}
                                </span>
                            ))}

                            {/* Images */}
                            {combinedImages.map((img, index) => (
                                <img
                                    key={`img-${index}-${img.brand_id || img.alt}`}
                                    src={img.src}
                                    alt={img.alt}
                                    className="marquee-image"
                                    onClick={() => handleBrandClick(img.brand_id, img.slug)}
                                />
                            ))}
                        </marquee>
                    </div>
                </div>
            </div>
        </div>


    );
};

export default Marquee;
