// src/pages/Shop.jsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Search from "../components/Search/Search";
import ProductCard from "../components/ProductCard/ProductCard";

import { loadProducts, setQuery } from "../features/shop/shopSlice";
import {
  selectVisibleProducts,
  selectLoading,
  selectError,
  selectQuery,
} from "../features/shop/shopSelectors";

import { useSearchParams } from "react-router-dom";

function Shop() {
  const dispatch = useDispatch();

  const products = useSelector(selectVisibleProducts);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);
  const query = useSelector(selectQuery);
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const sort = searchParams.get("sort") || "none";
  useEffect(() => {
    dispatch(loadProducts(search));
  }, [search]);

  

  return (
    <>
      <h1>Магазин</h1>

      <Search
         value={search}
         onChange={(value) => setSearchParams({ search: value, sort })}
      />

      {loading && <p>Загрузка...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </>
  );
}

export default Shop;
