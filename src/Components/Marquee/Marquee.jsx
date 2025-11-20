import React, { useEffect, useRef, useState } from "react";
import "./Marquee.css";

const Marquee = ({
    content,
    brandsData = {},
    clients = [],
    headline,
    speed = 50, // pixels per second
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

    const isLeft = direction === "left";
    const trackRef = useRef(null);
    const [animationDuration, setAnimationDuration] = useState("30s");

    useEffect(() => {
        const track = trackRef.current;
        if (track) {
            const totalWidth = track.scrollWidth / 2; // since we duplicated content
            const duration = totalWidth / speed; // seconds = distance(px) / speed(px/s)
            setAnimationDuration(`${duration}s`);
        }
    }, [content, brandsData, clients, speed]);

    return (
        <div className="marquee-wrapper-alt">
            <div className={`marquee-container ${isLeft ? "left" : "right"}`}>
                <div
                    className="marquee-track"
                    ref={trackRef}
                    style={{
                        animationDuration,
                        flexDirection: isLeft ? "row" : "row-reverse",
                    }}
                >
                    {/* Original content */}
                    {combinedImages.length > 0
                        ? combinedImages.map((img, index) => (
                            <img
                                key={`img-${index}-${img.brand_id || img.alt}`}
                                src={img.src}
                                alt={img.alt}
                                className="marquee-image"
                                onClick={() => handleBrandClick(img.brand_id, img.slug)}
                            />
                        ))
                        : contentToDisplay.map((text, index) => (
                            <span key={`text-${index}`} className="marquee-text">
                                {text}
                            </span>
                        ))}

                    {/* Duplicate content for infinite loop */}
                    {combinedImages.length > 0
                        ? combinedImages.map((img, index) => (
                            <img
                                key={`dup-img-${index}-${img.brand_id || img.alt}`}
                                src={img.src}
                                alt={img.alt}
                                className="marquee-image"
                                onClick={() => handleBrandClick(img.brand_id, img.slug)}
                            />
                        ))
                        : contentToDisplay.map((text, index) => (
                            <span key={`dup-text-${index}`} className="marquee-text">
                                {text}
                            </span>
                        ))}
                </div>
            </div>
        </div>
    );
};

export default Marquee;
