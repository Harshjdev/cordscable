import "./TwoBanner.css";

const TwoBanner = ({ adBanner, startIndex = 0 }) => {
    const banners = Array.isArray(adBanner?.data) ? adBanner.data : [];

    return (
        <div className="banner-container">
            {banners.slice(startIndex, startIndex + 2).map((banner, index) => (
                <div className="banner-item" key={banner.id || index}>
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

export default TwoBanner;
