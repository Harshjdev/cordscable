import "./Header.css";
import { FaLink } from "react-icons/fa6";
import { FaSearch, FaHome, FaThLarge, FaTags, FaTicketAlt } from "react-icons/fa";
import linkedin from "../../assets/LinkedIn.svg";
import twitter from "../../assets/Twitter.svg";
import logo from '../../assets/StockYard-logo.png';
import cart from '../../assets/cart-icon.svg';
import { useState, useEffect, useContext } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import SearchPopup from "../SearchPopup/SearchPopup";
import LoginModal from "../Login/LoginModal";
import { useCart } from "../../Context/CartContext";
import { UserContext } from "../../Context/UserContext";
import { IoMdHome } from "react-icons/io";
import { useSearchParams } from "react-router-dom";
import { IoMdCart } from "react-icons/io";
import { FaCaretDown } from "react-icons/fa6";
import { useRef } from "react";
import { FaCaretUp } from "react-icons/fa6";
import { FaUserAlt } from "react-icons/fa";
import { GrFormUp } from "react-icons/gr";
import { GrFormDown } from "react-icons/gr";




const Header = ({ categoryData, tagsData }) => {
    const location = useLocation();
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get("search") || "";
    const { cartCount } = useCart();
    const { user, setUser } = useContext(UserContext);
    const navigate = useNavigate();

    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [popupKey, setPopupKey] = useState(0);

    const [catArrow, setCatArrow] = useState(false);
    const [showLoginPopup, setShowLoginPopup] = useState(false);
    const [showRecentandSearch, setShowRecentandSearch] = useState(true);
    const searchInputRef = useRef(null);


    const handleSearchFocus = () => {
        setShowPopup(true);
        setShowRecentandSearch(true);
    }

    const handleCatSearchClick = () => {
        setShowPopup(prev => !prev);
        setShowRecentandSearch(false);
        setCatArrow(!catArrow);
    };
    const handleClickOutside = (e) => {
        if (!e.target.closest(".search-wrapper")) {
            setShowPopup(false);
        }
    };

    const handleLogoClick = () => navigate('/');
    const handlenavigate = () => navigate("/cart");
    const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);
    const toggleLoginPopup = () => setShowLoginPopup(true);

    const isHomePage = location.pathname === "/";

    useEffect(() => {
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    console.log(user?.full_name, "full");

    return (
        <div>
            <div className="top-bar">
                <div className="container">
                    <div className="flex space-between align-center">
                        <div className="phoneinfo">
                            <a href="tel:00911140551200" className="phone-link">
                                <FaLink />
                                <span>+91-9958688484</span>
                            </a>
                        </div>

                        <div className="socialinfo">
                            <div className="topbar-menu">
                                <ul>
                                    <li><a href="/bulk-order">Track Order</a></li>


                                    <li>
                                        <a href="#"><img src={linkedin} alt="LinkedIn" /></a>
                                    </li>
                                    <li>
                                        <a href="#"><img src={twitter} alt="Twitter" /></a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <header className="main-header">
                <div className="container">
                    <div className="header_top">
                        <div className="logodiv">
                            <div className="logo" onClick={handleLogoClick}>
                                <img src={logo} alt="StockYard Logo" />
                            </div>
                        </div>

                        <div className="header-right flex align-center">


                            <div className="search-wrapper" style={{ position: "relative" }}>
                                <form
                                    action="/search"
                                    className="searchfrom"
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        const query = e.target.elements.searchInput.value.trim();
                                        if (query) {
                                            const prevSearches = JSON.parse(localStorage.getItem("recentSearches")) || [];
                                            const updatedSearches = [query, ...prevSearches.filter(q => q !== query)]
                                            localStorage.setItem("recentSearches", JSON.stringify(updatedSearches));
                                            setPopupKey(prev => prev + 1);
                                            setShowPopup(false);
                                            navigate(`/product?search=${encodeURIComponent(query)}`);
                                        }
                                    }}
                                >

                                    {isHomePage ? <div className="search-input-wrapper">
                                        <div className="searchinput">
                                            <input
                                                id="filter_users"
                                                name="searchInput"
                                                type="text"
                                                placeholder="Search for products..."
                                                onFocus={handleSearchFocus}
                                                defaultValue={searchQuery}
                                                className="filterplace"
                                            />
                                        </div>
                                        <div className="searchbtn">
                                            <button type="submit" className="search-button">
                                                <FaSearch />
                                            </button>
                                        </div>
                                    </div> : <div className="search-input-wrapper">
                                        <div>
                                            <button type="button" className="searchcatbtn" onClick={handleCatSearchClick}>
                                                Categories
                                                <span className="catarr">{catArrow ? "▲" : "▼"}</span>
                                            </button>
                                        </div>
                                        <div className="searchinput">
                                            <input
                                                ref={searchInputRef}
                                                id="cat_filter_users"
                                                name="searchInput"
                                                type="text"
                                                placeholder="Search for products..."
                                                onFocus={handleSearchFocus}
                                                defaultValue={searchQuery}
                                            />
                                        </div>
                                        <div className="searchbtn">
                                            <button type="submit" className="search-button">
                                                <FaSearch />
                                            </button>
                                        </div>
                                    </div>}

                                </form>
                                {showPopup && <SearchPopup key={popupKey} tagsData={tagsData} categoryData={categoryData} showRecentandSearch={showRecentandSearch} setShowPopup={setShowPopup} />}
                            </div>

                            <nav className="menu">
                                <ul>
                                    <li><Link to="/">Home</Link></li>
                                    <li><Link to="/about">About Us</Link></li>
                                    <li><a href="https://cablecommunity.com/" target="_blank" rel="noopener noreferrer">CableCommunity</a></li>
                                    <li>
                                        {user?.full_name ? (
                                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                                <span onClick={() => navigate("/dashboard")} style={{ fontWeight: "bold", color: "#007bff" }}>
                                                    <FaUserAlt />
                                                </span>
                                                <span
                                                    onClick={() => navigate("/dashboard")}
                                                    style={{ cursor: "pointer", color: "#007bff", fontWeight: "500", fontSize: "22px" }}
                                                >
                                                </span>
                                            </div>
                                        ) : (
                                            <span onClick={toggleLoginPopup} style={{ cursor: "pointer" }}>
                                                Login
                                            </span>
                                        )}
                                    </li>
                                </ul>
                                <div className="cart" onClick={handlenavigate}>
                                    <div className="cart-icon-wrapper">
                                        <IoMdCart className="carticon" />
                                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                                    </div>
                                </div>
                            </nav>
                            <div className="mobilecart" onClick={handlenavigate}>
                                <div className="cart-icon-wrapper">
                                    <IoMdCart className="carticon" />
                                    {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                                </div>
                            </div>

                            <div className="toggle" onClick={toggleSidebar}>
                                <span></span><span></span><span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {isSidebarOpen && <div className="overlay" onClick={toggleSidebar}></div>}

            <div className={`mobile-sidebar ${isSidebarOpen ? "open" : ""}`}>
                <div className="sidebar-header">
                    <img src={logo} alt="StockYard Logo" className="sidebar-logo" />
                </div>
                <ul className="sidebar-menu">
                    <li><FaHome className="sidebar-icon" /><a href="/">Home</a></li>
                    <li onClick={() => navigate("/product?per_page=15")}><FaThLarge className="sidebar-icon" /><span>All Categories</span></li>
                    <li><FaTags className="sidebar-icon" /><a href="/brands">Explore All Brands</a></li>
                    <li><FaTicketAlt className="sidebar-icon" /><a href="/coupons">Coupon Store</a></li>
                </ul>
            </div>

            {showLoginPopup &&
                <LoginModal
                    onClose={() => setShowLoginPopup(false)}
                    onLoginSuccess={(user) => {
                        localStorage.setItem("user", JSON.stringify(user));
                        setUser(user);
                    }}
                />}
        </div>
    );
};

export default Header;
