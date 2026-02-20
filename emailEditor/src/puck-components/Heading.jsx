import React from "react";

const Heading = ({
  text,
  color,
  fontSize,
  marginTop,
  marginBottom,
  textAlign,
}) => {
  return (
    <h1
      style={{
        color: color || "#000",
        fontSize: fontSize || "32px",
        marginTop: `${marginTop}px`,
        marginBottom: `${marginBottom}px`,
        textAlign: textAlign || "center",
        fontFamily: "sans-serif",
      }}
    >
      {text || "Heading Here"}
    </h1>
  );
};

export default Heading;
