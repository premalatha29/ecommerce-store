import { useMemo, useState } from "react";
import { Search, ArrowRight, ShieldCheck, Truck, Headphones } from "lucide-react";
import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function Home() {
  const { products, loading, error } = useProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  const categories = [
    ...new Set(products.map((product) => product.category))
  ];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "all") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      result.sort(
        (a, b) => b.rating.rate - a.rating.rate
      );
    }

    return result;
  }, [products, search, category, sort]);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">WELCOME TO NOVA STORE</span>

          <h1>
            Discover Your
            <br />
            <span>Perfect Style.</span>
          </h1>

          <p>
            Explore our exclusive collection of quality products.
            Find everything you love in one place.
          </p>

          <a href="#products" className="hero-button">
            Explore Collection <ArrowRight size={19} />
          </a>

          <div className="hero-stats">
            <div>
              <strong>20+</strong>
              <span>Products</span>
            </div>
            <div>
              <strong>4.5★</strong>
              <span>Customer Rating</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Quality Focus</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
            alt="Modern shopping store"
          />
          <div className="floating-card">
            <span>✦</span>
            <div>
              <strong>Discover More</strong>
              <p>Find your favourites</p>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature">
          <Truck size={27} />
          <div>
            <h4>Quality Selection</h4>
            <p>Carefully selected products</p>
          </div>
        </div>

        <div className="feature">
          <ShieldCheck size={27} />
          <div>
            <h4>Secure Shopping</h4>
            <p>A simple shopping experience</p>
          </div>
        </div>

        <div className="feature">
          <Headphones size={27} />
          <div>
            <h4>Customer Support</h4>
            <p>We're here to help</p>
          </div>
        </div>
      </section>

      <section className="products-section" id="products">

        <div className="section-heading">
          <div>
            <span className="section-tag">OUR COLLECTION</span>
            <h2>Explore Products</h2>
            <p>Find something you'll love.</p>
          </div>

          <span className="product-count">
            {products.length} Products
          </span>
        </div>

        <div className="filter-bar">

          <div className="search-box">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Default Sorting</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>

        </div>

        {loading && <Loading />}

        {error && <ErrorMessage message={error} />}

        {!loading && !error && (
          <>
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="empty-results">
                <h3>No products found</h3>
                <p>Try another search or category.</p>
                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("all");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <section className="newsletter">
        <div>
          <span>STAY CONNECTED</span>
          <h2>Discover Something New.</h2>
          <p>Explore our latest collection and find your favourites.</p>
        </div>
        <Link to="/cart" className="newsletter-button">
          Visit Your Cart <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}

export default Home;
