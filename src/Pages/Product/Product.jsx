import React, { useEffect, useState } from 'react';
import Header from '../../Components/Header/Header';
import Footer from '../../Components/Footer/Footer';
import Marquee from '../../Components/Marquee/Marquee';
import { useSearchParams } from 'react-router-dom';
import bannerBg from '../../assets/product-banner.png';
import bannerRight from '../../assets/product-banner-right.png';
import './Product.css';
import CardSlider from '../../Components/CardSlider/CardSlider';
import ProductCard from '../../Components/ProductCard/ProductCard';
import { useLocation } from 'react-router-dom';
import NoProduct from '../../assets/noproduct.png'
import { getheadline } from '../../store/Services/AllApi';
import FullScreenLoader from '../../Components/FullScreenLoader/FullScreenLoader';
import Breadcrumb from '../../Components/BreadCrumb/BreadCrumb';
import { cordsCategory } from '../../store/Services/AllApi';
import { getProducts } from '../../store/Services/AllApi';
import { getBreadcrumb } from '../../store/Services/AllApi';
import { useLoader } from '../../Context/LoaderContext';
import { FaChevronDown } from 'react-icons/fa6';
import { FaChevronUp } from 'react-icons/fa6';
import BrandMarquee from "../../Components/BrandMarquee/BrandMarquee"

const Product = () => {
  const location = useLocation();
  const { loading, setLoading } = useLoader();
  const [headline, setHeadline] = useState([]);
  const [brands, setBrands] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [tagsData, setTagsData] = useState([]);
  const [products, setProducts] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [breadcrumbData, setBreadcrumbData] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    lastPage: 1,
    total: 0,
    perPage: 12,
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const [filterParams, setFilterParams] = useState({});
  const [bannerBg, setBannerBg] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const categoryId = searchParams.get("category_id");
  const subCategoryId = searchParams.get("sub_category_id");
  const childCategoryId = searchParams.get("child_category_id");
  const [openFilterGroups, setOpenFilterGroups] = useState({});
  const [filter_dynamic, setFilterDynamic] = useState([]);
  const [localPriceRange, setLocalPriceRange] = useState([0, 1000]);


  const perPage = (searchParams.get("per_page")) || 20;

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pagination.currentPage]);
  
  useEffect(() => {
    cordsCategory({ body: {} })
      .then((response) => {
        setCategoryData(response)
      })
      .catch((error) => {
        console.error("Error fetching cruise categories:", error);
      });
    getheadline({ body: {} })
      .then((headlineres) => {
        console.log("headline", headlineres)
        setHeadline(headlineres);
      })
      .catch((error) => {
        console.error("Error fetching cruise categories:", error);
      })
  }, []);

  useEffect(() => {
    // when filter_dynamic updates, sync price range
    const priceFilter = filter_dynamic.find((f) => f.code === "price");
    if (priceFilter) {
      setLocalPriceRange([priceFilter.values.min, priceFilter.values.max]);
    }
  }, [filter_dynamic]);

  const handleLocalPriceChange = (min, max) => {
    setLocalPriceRange([min, max]);
  };

  const handlePriceSliderMouseUp = () => {
    const updatedFilters = { ...selectedFilters, price: localPriceRange };
    setSelectedFilters(updatedFilters);

    const baseParams = {
      category_id: categoryId,
      sub_category_id: subCategoryId,
      child_category_id: childCategoryId,
      per_page: perPage,
      page: 1,
    };
    console.log(updatedFilters, "updated")
    setSearchParams(buildQueryString(updatedFilters, baseParams));
    fetchProducts(1, baseParams, updatedFilters); // ✅ send filters properly
  };





  const fetchProducts = async (page = 1, params = filterParams, filters = selectedFilters) => {
    setLoading(true);
    try {
      // Build payload including dynamic filters
      const payload = {
        page,
        per_page: perPage,
        category_id: params.category_id,
        sub_category_id: params.sub_category_id,
        child_category_id: params.child_category_id,
        search: params.search,
        brand_id: params.brand_id,
        tag: params.tag,
        // ✅ Add selected filters to API payload but skip category_id
        ...Object.fromEntries(
          Object.entries(filters)
            .filter(([key, val]) => val.length > 0 && key !== "price" && key !== "category_id") // skip category_id
            .map(([key, val]) => [`filter[${key}]`, val.join(",")])
        ),
      };

      console.log(payload, "API payload");

      const response = await getProducts(payload);

      const dynamic = response.filter_dynamic;
      const data = response.data;
      setFilterDynamic(dynamic);

      setProducts(data.data);
      setBrands(response.filter_brand);
      setTagsData(response.filter_tags);
      setPagination({
        currentPage: data.current_page,
        lastPage: data.last_page,
        total: data.total,
        perPage: parseInt(data.per_page),
      });
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };




  const buildQueryString = (selectedFilters, baseParams = {}) => {
    const params = new URLSearchParams();

    // Add base params first (category_id, sub_category_id, per_page, etc.)
    Object.entries(baseParams).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "null" && value !== "") {
        params.set(key, value);
      }
    });

    // Add selected filters, skip category_id
    Object.entries(selectedFilters).forEach(([key, values]) => {
      if (Array.isArray(values) && values.length > 0) {
        values.forEach((val) => {
          if (val !== null && val !== undefined && val !== "null" && val !== "") {
            if (key !== "category_id") {
              params.append(`filter[${key}]`, val); // ✅ only add other filters
            }
          }
        });
      }
    });

    return params.toString(); // returns query string
  };





  const handleFilterChange = (updatedFilters) => {
    // Base params
    const baseParams = {
      category_id: categoryId,
      sub_category_id: subCategoryId,
      child_category_id: childCategoryId,
      per_page: perPage,
      page: 1,
    };

    // Build query string
    const queryString = buildQueryString(updatedFilters, baseParams);

    // Update URL
    setSearchParams(queryString);

    // Call API with filters
    // ✅ Pass baseParams as 2nd arg, updatedFilters as 3rd
    fetchProducts(1, baseParams, updatedFilters);
  };


  const handleCategoryClick = (cat) => {
    if (cat.background_image_url) {
      setBannerBg(cat.background_image_url);
    }
    setSearchParams({
      category_id: cat.id,
      per_page: perPage,
      page: 1,
    });
  };

  const getInitialFilters = () => {
    const newFilters = {
      brand: [],
      voltage_rating_cables_and_wires: [],
      conductor_material_cables_and_wires: [],
      number_of_grouping_elements_cores_cpairs_ptriads_tquadsq_cables_and_wires: [],
      conductor_shape_cables_and_wires: [],
      price: [],
    };

    for (const [key, value] of searchParams.entries()) {
      if (key.startsWith("filter[")) {
        const cleanKey = key.replace(/^filter\[(.+)\]$/, "$1");
        if (!newFilters[cleanKey]) newFilters[cleanKey] = [];
        newFilters[cleanKey].push(value);
      }
    }

    return newFilters;
  };

  const [selectedFilters, setSelectedFilters] = useState(getInitialFilters());


  useEffect(() => {
    const page = parseInt(searchParams.get("page")) || 1;

    const params = {
      category_id: categoryId,
      sub_category_id: subCategoryId,
      child_category_id: childCategoryId,
      search: searchParams.get("search"),
      brand_id: searchParams.get("brand_id"),
      tag: searchParams.get("tag"),
    };

    const filtersFromUrl = getInitialFilters(); // parse filters from URL

    setSelectedFilters(filtersFromUrl); // sync state
    setProducts([]); // clear previous
    fetchProducts(page, params, filtersFromUrl); // fetch with filters
  }, [categoryId, subCategoryId, childCategoryId, perPage, searchParams]);



  useEffect(() => {
    const fetchBreadcrumb = async () => {
      try {
        const product_id = searchParams.get("product_id");
        const category_id = searchParams.get("category_id");
        const sub_category_id = searchParams.get("sub_category_id");
        const child_category_id = searchParams.get("child_category_id");

        if (!product_id && !category_id && !sub_category_id && !child_category_id) {
          console.log("⛔ Breadcrumb: Missing all query params");
          return;
        }

        const res = await getBreadcrumb({
          product_id,
          category_id,
          sub_category_id,
          child_category_id,
        });

        console.log("🟢 Breadcrumb API Res:", res);

        if (res?.status && Array.isArray(res?.breadcrumb)) {
          setBreadcrumbData(res?.breadcrumb);
        } else {
          console.warn("⚠️ Breadcrumb missing in response");
        }
      } catch (error) {
        console.error("❌ Failed to fetch breadcrumb:", error);
      }
    };

    fetchBreadcrumb();
  }, [location.search]);

  const categoryMap = categoryData?.data?.reduce((acc, cat) => {
    acc[cat.id] = cat.title;
    return acc;
  }, {}) || {};
  useEffect(() => {
    console.log("Current URL Params:");
    console.log("category_id:", categoryId);
    console.log("sub_category_id:", subCategoryId);
    console.log("child_category_id:", childCategoryId);
  }, [searchParams]);


  useEffect(() => {
    if (categoryData?.data?.length > 0) {
      setBannerBg(categoryData.data[0].background_image_url || "");
    }
  }, [categoryData]);


  useEffect(() => {
    const brandParam = searchParams.get("brand_id");
    if (brandParam) {
      const brandIds = brandParam.split(",").map(Number);
      setSelectedBrands(brandIds);
    } else {
      setSelectedBrands([]);
    }
  }, [searchParams]);

  const handlePageChange = (page) => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.set("page", page);
      newParams.set("per_page", perPage);
      if (categoryId) newParams.set("category_id", categoryId);
      if (subCategoryId) newParams.set("sub_category_id", subCategoryId);
      if (childCategoryId) newParams.set("child_category_id", childCategoryId);
      if (filterParams.brand_id) newParams.set("brand_id", filterParams.brand_id);
      if (filterParams.tag) newParams.set("tag", filterParams.tag);
      return newParams;
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  console.log("Taggg", tagsData)

  console.log("dog", categoryData)
  console.log(selectedFilters, "silfil")
  console.log(products, "pro")

  return (
    <div className="product-page">
      <Header tagsData={tagsData} categoryData={categoryData} />
      <div className="mark-enquiry">
        <BrandMarquee headline={headline} seamless />
        <div className="enquiry">
          <ul><li>Bulk Enquiry
          </li>
            <li>
              Vendor SignUp
            </li></ul>
        </div>
      </div>
      {/* Banner */}
      <div className="product-banner-container-outer">
        <div className="product-banner-bg" style={{
          backgroundImage: `url(${bannerBg})`,
        }}>
          <div className="product-banner-wrapper">
            <div className="product-banner-container">
              <div className="product-banner-content">
              </div>
            </div>
          </div>

          <div className="product-category-section">
            <h2 className="product-category-title">Source by categories</h2>

            <div className="desktop-only">
              {categoryData?.data?.length > 0 ? (
                <CardSlider
                  items={categoryData.data}
                  desktopSlides={8}
                  variant="categories"
                  renderItem={(cat) => (
                    <button
                      key={cat.id}
                      className={`category-slide ${String(cat.id) === categoryId ? "catactive" : ""
                        }`}
                      onClick={() => handleCategoryClick(cat)}
                    >
                      <figure>
                        <img
                          src={cat.image_url || "/images/placeholder.png"}
                          alt={cat.title}
                          loading="lazy"
                        />
                      </figure>
                      <p className="catname">{cat.title}</p>
                    </button>
                  )}
                />
              ) : (
                <p>Loading categories...</p>
              )}
            </div>

            <div className="mobile-only">
              {categoryData?.data?.length > 0 ? (
                <CardSlider
                  key={categoryId || "initial-load"}
                  items={categoryData.data}
                  mobileSlides={4}
                  responsive={[
                    {
                      breakpoint: 1024,
                      settings: { slidesToShow: 3 },
                    },
                    {
                      breakpoint: 600,
                      settings: { slidesToShow: 3 },
                    },
                    {
                      breakpoint: 480,
                      settings: { slidesToShow: 3 },
                    },
                  ]}
                  renderItem={(cat) => (
                    <button
                      key={cat.id}
                      className={`category-slide ${String(cat.id) === categoryId ? "catactive" : ""
                        }`}
                      onClick={() => handleCategoryClick(cat)}
                    >
                      <figure>
                        <img
                          src={cat.image_url || "/images/placeholder.png"}
                          alt={cat.title}
                          loading="lazy"
                        />
                      </figure>
                      <p className="catname">{cat.title}</p>
                    </button>
                  )}
                />
              ) : (
                <p>Loading categories...</p>
              )}
            </div>
          </div>
        </div>
      </div>
      {breadcrumbData.length > 0 && <Breadcrumb breadcrumbData={breadcrumbData} />}
      <div className="product-main">
        <aside className="sidebar">
          {/* FILTER SECTION START */}
          <div className="filtersec">
            <h1>Filters</h1>
            {Object.entries(selectedFilters).some(([key, value]) =>
              Array.isArray(value) && value.length > 0
            ) && (
                <div className="selected-filters-wrapper">
                  <div className="selected-filters">
                    {Object.entries(selectedFilters).map(([key, value]) => {

                      if (Array.isArray(value) && value.length > 0) {
                        return value.map((val) => {
                          const displayName =
                            key === "brand"
                              ? brandMap[val] || val
                              : key === "category_id"
                                ? categoryMap[val] || val
                                : val;
                          return (
                            <span key={`${key}-${val}`} className="filter-chip">
                              {displayName}
                              <button
                                className="remove-btn"
                                onClick={() => {
                                  const newValues = selectedFilters[key].filter((v) => v !== val);
                                  const updatedFilters = { ...selectedFilters, [key]: newValues };
                                  setSelectedFilters(updatedFilters);
                                  fetchProducts(1, updatedFilters);
                                  const baseParams = {
                                    category_id: categoryId,
                                    sub_category_id: subCategoryId,
                                    child_category_id: childCategoryId,
                                    per_page: perPage,
                                    page: 1,
                                  };
                                  const query = buildQueryString(updatedFilters, baseParams);
                                  setSearchParams(query);
                                }}
                              >
                                ×
                              </button>

                            </span>
                          );
                        });
                      }
                      return null;
                    })}
                  </div>

                  <button
                    className="clear-all-btn"
                    onClick={() => {
                      const cleared = {};
                      Object.keys(selectedFilters).forEach((key) => (cleared[key] = []));
                      setSelectedFilters(cleared);
                      fetchProducts(1, cleared);

                      // Reset URL
                      const baseParams = { category_id: categoryId, per_page: perPage, page: 1 };
                      setSearchParams(baseParams);
                    }}
                  >
                    Clear All
                  </button>
                </div>
              )}

            {/* ✅ Dynamic filters rendering */}
            {filter_dynamic.map((filter) => {
              // Special handling for price range
              if (filter.code === "price") {
                return (
                  <div key="price" className="filter-group">
                    <h4>Price</h4>
                    <div className="range-slider-container">
                      <input
                        type="range"
                        min={filter.values.min}
                        max={filter.values.max}
                        value={localPriceRange[0]}
                        onChange={(e) =>
                          handleLocalPriceChange(
                            Number(e.target.value),
                            localPriceRange[1]
                          )
                        }
                        onMouseUp={handlePriceSliderMouseUp}
                        onTouchEnd={handlePriceSliderMouseUp}
                        className="range-min"
                      />
                      <input
                        type="range"
                        min={filter.values.min}
                        max={filter.values.max}
                        value={localPriceRange[1]}
                        onChange={(e) =>
                          handleLocalPriceChange(
                            localPriceRange[0],
                            Number(e.target.value)
                          )
                        }
                        onMouseUp={handlePriceSliderMouseUp}
                        onTouchEnd={handlePriceSliderMouseUp}
                        className="range-max"
                      />
                      <div
                        className="range-selected-track"
                        style={{
                          left: `${(localPriceRange[0] / filter.values.max) * 100}%`,
                          width: `${((localPriceRange[1] - localPriceRange[0]) / filter.values.max) * 100
                            }%`,
                        }}
                      />
                    </div>
                    <p className='filterslidetxt'>
                      Price:₹{localPriceRange[0]}  - ₹{localPriceRange[1]}
                    </p>
                  </div>
                );
              }
              // ✅ Handle checkbox filters (brands, voltage, material, etc.)
              const filterValues = Array.isArray(filter.values)
                ? filter.values
                : Object.values(filter.values || {});

              return (
                <div key={filter.code} className="filter-group">
                  <h4
                    className="filter-header"
                    onClick={() =>
                      setOpenFilterGroups((prev) => ({
                        ...prev,
                        [filter.code]: !prev[filter.code],
                      }))
                    }
                  >
                    {filter.title}
                    <span>
                      {openFilterGroups[filter.code] ? <FaChevronUp /> : <FaChevronDown />}
                    </span>
                  </h4>

                  {openFilterGroups[filter.code] && (
                    <ul className="filter-options">
                      {filterValues.map((option) => {
                        const value =
                          typeof option === "object" ? option.id?.toString() : option;
                        const label =
                          typeof option === "object" ? option.name : option;
                        const isChecked =
                          selectedFilters[filter.code]?.includes(value) || false;

                        return (
                          <li key={value}>
                            <input
                              type="checkbox"
                              id={`${filter.code}-${value}`}
                              checked={isChecked}
                              onChange={(e) => {
                                const newValues = e.target.checked
                                  ? [...(selectedFilters[filter.code] || []), value]
                                  : selectedFilters[filter.code]?.filter((v) => v !== value) || [];

                                const updatedFilters = { ...selectedFilters, [filter.code]: newValues };
                                setSelectedFilters(updatedFilters);

                                handleFilterChange(updatedFilters);
                              }}

                            />

                            <label htmlFor={`${filter.code}-${value}`}>{label}</label>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
          {/* FILTER SECTION END */}
          {/* <Tags tagsData={tagsData} />*/}
        </aside>

        <div className="product-grid">
          {products.length > 0 ? (
            products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div class="no-product-card">
              <img src={NoProduct} alt="No Product Found" />
              <h2>No Products Found</h2>
              <p>We couldn’t find any products matching your search.</p>
            </div>
          )}
        </div>
      </div>

      <p className="result-summary">
        Showing {(pagination.currentPage - 1) * pagination.perPage + 1} to{" "}
        {Math.min(pagination.currentPage * pagination.perPage, pagination.total)} of{" "}
        {pagination.total} results
      </p>

      <div className="pagination">
        {/* Prev */}
        <button
          onClick={() => handlePageChange(pagination.currentPage - 1)}
          disabled={pagination.currentPage === 1}
        >
          &lt;
        </button>

        {(() => {
          const pages = [];
          const { currentPage, lastPage } = pagination;

          const windowSize = 8; // show 8 pages in the middle (excluding 1 and last)
          const half = Math.floor(windowSize / 2);

          let start = Math.max(2, currentPage - half);
          let end = Math.min(lastPage - 1, currentPage + half);

          // Adjust window when near the start or end
          if (currentPage <= half + 1) {
            start = 2;
            end = Math.min(lastPage - 1, windowSize + 1);
          } else if (currentPage >= lastPage - half) {
            start = Math.max(2, lastPage - windowSize);
            end = lastPage - 1;
          }

          // Always show page 1
          pages.push(
            <button
              key={1}
              onClick={() => handlePageChange(1)}
              className={currentPage === 1 ? "active" : ""}
            >
              1
            </button>
          );

          // Ellipsis before window
          if (start > 2) {
            pages.push(
              <span key="start-ellipsis" className="ellipsis">
                ...
              </span>
            );
          }

          // Middle range
          for (let i = start; i <= end; i++) {
            pages.push(
              <button
                key={i}
                onClick={() => handlePageChange(i)}
                className={currentPage === i ? "active" : ""}
              >
                {i}
              </button>
            );
          }

          // Ellipsis after window
          if (end < lastPage - 1) {
            pages.push(
              <span key="end-ellipsis" className="ellipsis">
                ...
              </span>
            );
          }

          // Always show last page
          if (lastPage > 1) {
            pages.push(
              <button
                key={lastPage}
                onClick={() => handlePageChange(lastPage)}
                className={currentPage === lastPage ? "active" : ""}
              >
                {lastPage}
              </button>
            );
          }

          return pages;
        })()}

        {/* Next */}
        <button
          onClick={() => handlePageChange(pagination.currentPage + 1)}
          disabled={pagination.currentPage === pagination.lastPage}
        >
          &gt;
        </button>
      </div>


      <Footer />
    </div>
  );
};

export default Product;
