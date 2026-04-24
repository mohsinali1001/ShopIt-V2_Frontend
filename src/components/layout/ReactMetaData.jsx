import React from "react";
import Helmet from "react-helmet";

const ReactMetaData = ({ title }) => {
  // console.log("ReactMetaData rendered with title:", title); // Debug log

  return (
    <Helmet>
      <title>{title} - ShopIt</title>
      <meta name="description" content={`${title} - ShopIt Online Store`} />
    </Helmet>
  );
};

export default ReactMetaData;
