import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getPriceQueryParams } from "../../helpers/helpers";
import StarRating from "../product/StarRating";
import { PRODUCT_CATEGORIES } from "../../constants/constants";

// import StarRating from "./StarRating"
const Filters = () => {
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(0);

  const navigate = useNavigate();
  let [searchParams] = useSearchParams();

  useEffect(() => {
    searchParams.has("price[gte]") && setMin(searchParams.get("price[gte]"));
    searchParams.has("price[lte]") && setMax(searchParams.get("price[lte]"));
  }, []);

  //Handle Category and Rating Filter
  const handleClick = (checkBox) => {
    const checkBoxes = document.getElementsByName(checkBox.name);

    checkBoxes.forEach((item) => {
      if (item !== checkBox) item.checked = false;
    });

    if (checkBox.checked === false) {
      //Delete filter from query
      if (searchParams.has(checkBox.name)) {
        searchParams.delete(checkBox.name);
        const path = window.location.pathname + "?" + searchParams.toString();
        navigate(path);
      }
    } else {
      //Set new filter value if already there
      if (searchParams.has(checkBox.name)) {
        searchParams.set(checkBox.name, checkBox.value);
      } else {
        //Append new filters
        searchParams.append(checkBox.name, checkBox.value);
      }

      const path = window.location.pathname + "?" + searchParams.toString();
      navigate(path);
    }
  };

  const handleButtonClick = (e) => {
    e.preventDefault();

    // Send params in the correct format for backend
    if (min) {
      searchParams = getPriceQueryParams(searchParams, "price[gte]", min);
    }
    if (max) {
      searchParams = getPriceQueryParams(searchParams, "price[lte]", max);
    }

    const path = window.location.pathname + "?" + searchParams.toString();
    navigate(path);
  };

  const defaultCheckHandler = (checkboxType, checkboxValue) => {
    const value = searchParams.get(checkboxType);

    if (checkboxValue === value) return true;

    return false;
  };

  return (
    <div className="border p-3 filter">
      <h3>Filters</h3>
      <hr />
      <h5 className="filter-heading mb-3">Price</h5>
      <form id="filter_form" className="px-2" onSubmit={handleButtonClick}>
        <div className="row">
          <div className="col">
            <input
              type="number"
              className="form-control"
              placeholder="Min ($)"
              name="min"
              value={min}
              onChange={(e) => setMin(e.target.value)}
            />
          </div>
          <div className="col">
            <input
              type="number"
              className="form-control"
              placeholder="Max ($)"
              name="max"
              value={max}
              onChange={(e) => setMax(e.target.value)}
            />
          </div>
          <div className="col">
            <button type="submit" className="btn btn-primary">
              GO
            </button>
          </div>
        </div>
      </form>
      <hr />
      <h5 className="mb-3">Category</h5>
      {PRODUCT_CATEGORIES?.map((categories) => (
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            name="category"
            id="check4"
            value={categories}
            defaultChecked={defaultCheckHandler("category", categories)}
            onClick={(e) => handleClick(e.target)}
          />
          <label className="form-check-label" htmlFor="check4">
            {categories}
          </label>
        </div>
      ))}

      <hr />
      <h5 className="mb-3">Ratings</h5>

      {[5, 4, 3, 2, 1].map((rating) => (
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            name="ratings"
            id="check7"
            value={rating}
            defaultChecked={defaultCheckHandler("ratings", rating?.toString())}
            onClick={(e) => handleClick(e.target)}
          />
          <label className="form-check-label" htmlFor="check7">
            <StarRating
              rating={rating}
              maxRating={5}
              color="#ffb829"
              size="20px"
            />
          </label>
        </div>
      ))}
    </div>
  );
};

export default Filters;
