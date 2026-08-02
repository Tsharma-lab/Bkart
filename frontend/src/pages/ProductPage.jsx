import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ui/prodCard";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 8;

  // const fetchProducts = async () => {
  //   try {
  //     setLoading(true);

  //     console.log("Fetching products...");

  //     const { data } = await axios.get("http://localhost:5000/api/v1/product/all", {
  //       params: { brand, category, search, minPrice, maxPrice, sort, page, limit }
  //     });
  //     console.log("API Data:", data);

  //     console.log(data);

  //     setProducts(data.products);
  //     console.log("Products:", data.products);




  //     console.log("API Response:", data);
  //     setProducts(data.products || []);
  //     setTotalPages(data.totalPages || 1);
  //   } catch (err) {
  //     console.error(err);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const fetchProducts = async () => {
    console.log("Fetching started");
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      if (brand) queryParams.append("brand", brand);
      if (category) queryParams.append("category", category);
      if (search) queryParams.append("search", search);
      if (minPrice) queryParams.append("minPrice", minPrice);
      if (maxPrice) queryParams.append("maxPrice", maxPrice);
      if (sort) queryParams.append("sort", sort);
      queryParams.append("page", page);
      queryParams.append("limit", limit);

      const response = await fetch(
        `http://localhost:5000/api/v1/product/all?${queryParams.toString()}`
      );
      const data = await response.json();
      console.log("Status:", response.status);
      console.log("Products received:", data.products);

      if (data.success) {
        setProducts(data.products || []);
        setTotalPages(data.totalPages || 1);
      } else {
        setProducts([]);
        setTotalPages(1);
      }
      console.log("State updated");
    } catch (error) {
      console.log("ERROR:", error);
      setProducts([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [brand, category, search, minPrice, maxPrice, sort, page]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg p-3 w-full md:w-1/2"
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border rounded-lg p-3"
        >
          <option value="">Sort By</option>
          <option value="price_asc">Price : Low to High</option>
          <option value="price_desc">Price : High to Low</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="bg-white rounded-xl shadow p-5">
          <h2 className="text-xl font-bold mb-5">Filters</h2>

          <h3 className="font-semibold mb-2">Brand</h3>
          {["Nike", "Adidas", "Puma", "Reebok"].map(item => (
            <label key={item} className="flex gap-2 mb-2">
              <input type="radio" name="brand" value={item}
                checked={brand === item}
                onChange={(e) => setBrand(e.target.value)} />
              {item}
            </label>
          ))}

          <h3 className="font-semibold mt-6 mb-2">Category</h3>
          {["Shoes", "Clothing", "Electronics"].map(item => (
            <label key={item} className="flex gap-2 mb-2">
              <input type="radio" name="category" value={item}
                checked={category === item}
                onChange={(e) => setCategory(e.target.value)} />
              {item}
            </label>
          ))}

          <h3 className="font-semibold mt-6 mb-2">Price</h3>
          <input
            type="number"
            placeholder="Minimum"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="border rounded p-2 w-full mb-3"
          />
          <input
            type="number"
            placeholder="Maximum"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="border rounded p-2 w-full"
          />
        </aside>

        <section className="md:col-span-3">
          {loading ? (
            <div className="text-center py-20 text-xl">Loading...</div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 text-xl">No Products Found</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

          <div className="flex justify-center gap-4 mt-10">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="px-4 py-2 rounded bg-gray-200 disabled:opacity-50"
            >
              Previous
            </button>

            <span className="px-4 py-2">
              {page} / {totalPages}
            </span>

            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="px-4 py-2 rounded bg-gray-200 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductPage;

