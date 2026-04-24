import React, { useEffect, useState } from "react";

import { useNavigate, useSearchParams } from "react-router-dom";
import Pagination from "react-js-pagination";

const CustomPagination = ({ resPerPage, filterProductsCount }) => {
  const [currentPage, setCurrentPage] = useState(1);
  let [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;
  useEffect(() => {
    setCurrentPage(page);
  }, [page]);

  const setCurrentPageNumber = (pageNumber) => {
    setCurrentPage(pageNumber);

    setSearchParams({ page: pageNumber.toString() });
  };

  const navigate = useNavigate();

  useEffect(() => {
    const path = window.location.pathname + "?" + searchParams.toString();
    navigate(path);
  }, [searchParams, navigate]);

  return (
    <div className="d-flex justify-content-center my-5">
      {filterProductsCount > resPerPage && (
        <Pagination
          activePage={currentPage}
          itemsCountPerPage={resPerPage}
          totalItemsCount={filterProductsCount}
          onChange={setCurrentPageNumber}
          nextPageText="Next"
          prevPageText="Prev"
          firstPageText="First"
          lastPageText="Last"
          itemClass="page-item"
          linkClass="page-link"
        />
      )}
    </div>
  );
};

export default CustomPagination;
