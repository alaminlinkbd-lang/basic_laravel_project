import React, { forwardRef } from "react";

interface CartButtonProps {
  count: number;
}

const CartButton = forwardRef<HTMLButtonElement, CartButtonProps>(
  ({ count }, ref) => {
    return (
      <button
        ref={ref}
        aria-label="Cart"
        style={{
          fontSize: "1.5rem",
          height: "2.5rem",
          color: "#2dedbd",
          background: "rgba(0,0,0,0.2)",
          width: "2.5rem",
          borderRadius: "5px",
          outline: "none",
          boxShadow: "inset 0 6px 3px -3px rgba(0,0,0,0.2)",
          position: "relative",
          cursor: "pointer",
        }}
      >
        <span className="fa fa-shopping-cart" />
        {count > 0 && (
          <span
            style={{
              position: "absolute",
              fontSize: "0.7rem",
              backgroundColor: "#494949",
              color: "#2dedbd",
              fontWeight: "bold",
              borderRadius: "100px",
              padding: "0 0.25em",
              right: "5%",
              bottom: "5%",
              userSelect: "none",
            }}
          >
            {count}
          </span>
        )}
      </button>
    );
  }
);

export default CartButton;
