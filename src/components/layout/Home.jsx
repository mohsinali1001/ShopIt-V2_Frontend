import React, { useEffect } from "react";
import ReactMetaData from "./ReactMetaData";
import { useGetProductsQuery } from "../../redux/api/productsApi";
import ProductItem from "../product/ProductItem";
import WebLoader from "./WebLoader";
import toast from "react-hot-toast";
import CustomPagination from "./CustomPagination";
import Filters from "./Filters";
import { useSearchParams } from "react-router-dom";

const Home = () => {
  let [searchParams] = useSearchParams();

  const page = searchParams.get("page") || 1;
  const keyword = searchParams.get("keyword") || "";
  const min = searchParams.get("price[gte]");
  const max = searchParams.get("price[lte]");
  const category = searchParams.get("category");
  const ratings = searchParams.get("ratings");

  // console.log(category);

  const params = { page, keyword };

  if (min !== null) params.min = min;
  if (max !== null) params.max = max;
  if (category !== null) params.category = category;
  if (ratings !== null) params.ratings = ratings;

  const { data, isLoading, error, isError } = useGetProductsQuery(params);

  useEffect(() => {
    if (isError) {
      toast.error(error?.data?.message || "Something went wrong");
    }
  }, [isError, error]);

  const columnSize = keyword ? 4 : 3;

  if (isLoading) return <WebLoader />;

  return (
    <>
      <ReactMetaData title={"Buy Best Products Online"} />
      <div className="row">
        {keyword && (
          <div className="col-6 col-md-3 mt-5">
            <Filters />
          </div>
        )}
        <div
          className={
            keyword ? "col-12 col-sm-6 col-md-9" : "col-12 col-sm-6 col-md-12"
          }
        >
          <h1 id="products_heading" className="text-secondary">
            {keyword
              ? `${data?.products?.length} products found with keyword: ${keyword}`
              : "Latest Products"}
          </h1>

          <section id="products" className="mt-5">
            <div className="row">
              {data?.products?.map((product) => (
                <ProductItem
                  key={product._id}
                  product={product}
                  columnSize={columnSize}
                />
              ))}
            </div>
          </section>

          <CustomPagination
            resPerPage={data?.resPerPage || 0}
            filterProductsCount={data?.filterProductsCount || 0}
          />
        </div>
      </div>
    </>
  );
};

export default Home;
