import "./ProductCard.css";
import { TiShoppingCart } from "react-icons/ti";
import { GiShoppingBag } from "react-icons/gi";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { HiInboxArrowDown } from "react-icons/hi2";
import { useContext } from "react";
import { UserContext } from "../../Context/UserContext";
import { useCart } from "../../Context/CartContext";
import { FaWhatsapp } from "react-icons/fa";
import { useState } from "react";
import { IoCartSharp } from "react-icons/io5";
import { useEffect } from "react";


const ProductCard = ({ product, setLoading, requestToQuote, hidePrice = false }) => {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { user, setIsLoginModalOpen, setPendingCheckout } = useContext(UserContext);
    const [showActions, setShowActions] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const {
        id,
        feature_image_url,
        gallery_images = [],
        brand_name,
        title,
        final_price,
        price,
        discount,
        vendor_id,
        product_type,
        image_url,
        weight,
        gold_price,
        platinum_price,
        selectedVariantInfo,
        packing_size,
        packing_type
    } = product;

    console.log(packing_type, "type");
    console.log(packing_type == "Drum");

    const handleAddToCartClick = (e) => {
        e.stopPropagation();

        const productForCart = {
            id,
            title,
            feature_image_url,
            final_price,
            price,
            discount,
            vendor_id,
            quantity: 1,
            weight,
            selectedVariantInfo: selectedVariantInfo || {}
        };

        addToCart(productForCart);
        toast.success("Added to cart!");
    };




    const handleBuyNowClick = () => {
        if (!user) {
            setPendingCheckout({
                type: "buyNow",
                product: { ...product, quantity: 1 },
            });
            setIsLoginModalOpen(true);
            return;
        }

        navigate("/checkout", {
            state: { buyNowProduct: { ...product, quantity: 1 } },
        });
    };

    const productDetailUrl = `/product-details?product_id=${product.id}&vendor_id=${product.vendor_id}`;

    const navtoDetail = () => {
        navigate(`/product-details?product_id=${product.id}&vendor_id=${product.vendor_id}`)

    }

    const isRequestQuote = (requestToQuote || product?.request_to_quote || "no")
        .trim()
        .toLowerCase() === "yes";

    return (
        <div className="card">
            <Link to={productDetailUrl} className="clickcard">
                <div className="image-wrapper">
                    <img
                        src={product.feature_image_url}
                        alt={product.title}
                        className="product-image"
                    />
                </div>

                <p className="title">
                    {product.title.length > 60
                        ? product.title.slice(0, 60) + "..."
                        : product.title}
                </p>

                <div className="part2">
                    {!isRequestQuote && !hidePrice && (
                        <p>
                            <span className="price">₹{product.final_price}</span>
                            <span className="original-price">₹{product.price}</span>
                            <span className="carddiscount">{product.discount}% Off </span>
                        </p>
                    )}
                    <div className="listval">
                        <p>{product.list1_value}</p>
                        <p>{product.list2_value}</p>
                    </div>
                    <p className="partnumber">{product.part_number}</p>
                    <p className="partnumber">
                        <strong>Brand:</strong> {product.brand || product.brand_name}
                    </p>
                    {
                        product.packing_size != null &&
                        < p className="pack-size">
                            {product.packing_size}
                        </p>
                    }

                </div>
            </Link >

            <div className={`product-actions ${isMobile ? "visible" : ""}`}>
                <button className="enquirenow" onClick={handleBuyNowClick}>
                    <FaWhatsapp className="whatsapp" />
                </button>

                {
                    product.packing_type != "Drum" ? <button className="add-to-cart" onClick={handleAddToCartClick}>
                        <IoCartSharp className="carticon" />
                        Add to Cart
                    </button>
                        :
                        <button className="add-to-cart" onClick={navtoDetail}>
                            <IoCartSharp className="carticon" />
                            Add Quantity
                        </button>
                }
            </div>


        </div >
    );
};

export default ProductCard;
