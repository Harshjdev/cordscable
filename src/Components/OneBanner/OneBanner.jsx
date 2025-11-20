import "./OneBanner.css";

const OneBanner = ({ adBanner, startIndex = 0 }) => {
    const banners = Array.isArray(adBanner?.data) ? adBanner.data : [];

    return (
        <div className="one-banner-container">
            {banners.slice(startIndex, startIndex + 2).map((banner, index) => (
                <div className="one-banner-item" key={banner.id || index}>
                    <a href={banner.link || "#"} target="_blank" rel="noopener noreferrer">
                        <img
                            src={banner.image_url}
                            alt={banner.title || `Banner ${index + 1}`}
                        />
                    </a>
                </div>
            ))}
        </div>
    );
};

export default OneBanner;
