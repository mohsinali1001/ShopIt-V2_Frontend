import React from "react";

const StarRating = ({
  rating,
  maxRating = 5,
  size = "16px",
  color = "#ffb829",
  changeRating,
}) => {
  const stars = [];

  for (let i = 1; i <= maxRating; i++) {
    stars.push(
      <span
        key={i}
        style={{
          color: i <= rating ? color : "#ddd",
          fontSize: size,
          cursor: changeRating ? "pointer" : "default",
        }}
        onClick={changeRating ? () => changeRating(i) : undefined}
      >
        ★
      </span>
    );
  }

  return <div className="star-rating">{stars}</div>;
};

export default StarRating;
