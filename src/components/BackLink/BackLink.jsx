import { Link, useLocation } from "react-router-dom";
import React from "react";
import style from "./BackLink.module.css";

const BackLink = ({ to }) => {
  const location = useLocation();
  const backLinkHref = to ?? location.state?.from ?? "/";

  return (
    <Link to={backLinkHref} className={style.backLink}>
      Go Back
    </Link>
  );
};

export default BackLink;
