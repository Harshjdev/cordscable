// components/CardSlider/CardSlider.jsx
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./CardSlider.css";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

// --- Default Arrows ---
const DefaultNextArrow = ({ onClick }) => (
    <div className="arrow default-next" onClick={onClick}>
        <IoIosArrowForward className="arrowback" />
    </div>
);

const DefaultPrevArrow = ({ onClick }) => (
    <div className="arrow default-prev" onClick={onClick}>
        <IoIosArrowBack className="arrowback" />
    </div>
);

// --- Custom Arrows for Categories ---
const CategoryNextArrow = ({ onClick }) => (
    <div className="arrow next" onClick={onClick}>
        <IoIosArrowForward />
    </div>
);

const CategoryPrevArrow = ({ onClick }) => (
    <div className="arrow prev" onClick={onClick}>
        <IoIosArrowBack />
    </div>
);

const CardSlider = ({
    items,
    renderItem,
    desktopSlides = 6,
    laptopSlides = 5,
    tabletSlides = 4,
    smallTabletSlides = 2,
    mobileSlides = 2,
    variant = "default",
}) => {
    const settings = {
        dots: false,
        infinite: items.length > desktopSlides,
        speed: 300,
        slidesToShow: desktopSlides,
        slidesToScroll: 1,
        centerMode: items.length < desktopSlides,
        centerPadding: "0px",
        nextArrow: variant === "categories" ? <CategoryNextArrow /> : <DefaultNextArrow />,
        prevArrow: variant === "categories" ? <CategoryPrevArrow /> : <DefaultPrevArrow />,
        swipeToSlide: true,
        touchThreshold: 5,
        responsive: [
            {
                breakpoint: 1200,
                settings: { slidesToShow: laptopSlides },
            },
            {
                breakpoint: 1024,
                settings: { slidesToShow: tabletSlides },
            },
            {
                breakpoint: 768,
                settings: { slidesToShow: smallTabletSlides },
            },
            {
                breakpoint: 480,
                settings: { slidesToShow: mobileSlides },
            },
        ],
    };

    return (
        <div className="card-slider">
            <Slider {...settings}>
                {items.map((item) => (
                    <div key={item.id || item._id}>{renderItem(item)}</div>
                ))}
            </Slider>
        </div>
    );
};

export default CardSlider;
