import React from "react";
import garudaLogo from "../assets/images/garuda_logo.jpeg";

interface CrestLogoProps {
  className?: string;
  size?: number | string;
}

export const CrestLogo: React.FC<CrestLogoProps> = ({
  className = "",
  size = "100%",
}) => {
  return (
    <img
      src={garudaLogo}
      alt="Garuda Gold Buying Company"
      className={className}
      style={{
        width: size,
        height: "auto",
      }}
    />
  );
};