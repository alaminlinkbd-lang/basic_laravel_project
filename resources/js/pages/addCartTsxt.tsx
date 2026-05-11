import React, { useState, useRef } from "react";

const styles = {
  container: {
    fontFamily: "sans-serif",
    textAlign: "center" as const,
  },
  header: {
    position: "relative" as const,
    padding: "1rem",
    borderBottom: "1px solid #ccc",
  },
  cartButton: {
    fontSize: "1.5rem",
    height: "2.5rem",
    color: "#2dedbd",
    background: "rgba(0,0,0,0.2)",
    width: "2.5rem",
    borderRadius: "5px",
    outline: "none",
    boxShadow: "inset 0 6px 3px -3px rgba(0,0,0,0.2)",
    position: "relative" as const,
    cursor: "pointer",
  },
  cartCountBadge: {
    position: "absolute" as const,
    fontSize: "0.7rem",
    backgroundColor: "#494949",
    color: "#2dedbd",
    fontWeight: "bold",
    borderRadius: "100px",
    padding: "0 0.25em",
    right: "5%",
    bottom: "5%",
    userSelect: "none" as const,
  },
  productCard: {
    border: "1px solid #ccc",
    padding: "1rem",
    marginBottom: "1rem",
    borderRadius: "5px",
    maxWidth: "400px",
    marginLeft: "auto",
    marginRight: "auto",
  },
  addButton: {
    backgroundColor: "#2dedbd",
    width: "2rem",
    height: "2rem",
    borderRadius: "50%",
    border: "none",
    color: "white",
    cursor: "pointer",
    boxShadow: "0 6px 3px -3px rgba(0,0,0,0.2)",
    outline: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.2rem",
  },
};

const products = [
  { id: 1, name: "Apple" },
  { id: 2, name: "Orange" },
  { id: 3, name: "Banana" },
];

const ShopPage = () => {
  const [cartCount, setCartCount] = useState(0);
  const cartBtnRef = useRef<HTMLButtonElement | null>(null);

  const animationSpeed = 500;
  const curveDelay = 300;
  const positionType = "fixed";

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!cartBtnRef.current) {
      console.warn("Cart button not found.");
      return;
    }

    const btn = e.currentTarget as HTMLElement;
    const btnRect = btn.getBoundingClientRect();

    const btnY = positionType === "fixed" ? btnRect.top : btn.offsetTop;
    const btnX = positionType === "fixed" ? btnRect.left : btn.offsetLeft;

    const flyingBtn = btn.cloneNode(true) as HTMLElement;

    flyingBtn.style.position = positionType;
    flyingBtn.style.top = `${btnY}px`;
    flyingBtn.style.left = `${btnX}px`;
    flyingBtn.style.opacity = "1";
    flyingBtn.style.height = "2rem";
    flyingBtn.style.width = "2rem";
    flyingBtn.style.borderRadius = "50%";
    flyingBtn.style.transition = `
      all ${animationSpeed / 1000}s ease,
      top ${(animationSpeed + curveDelay) / 1000}s ease,
      left ${animationSpeed / 1000}s ease,
      transform ${animationSpeed / 1000}s ease ${(animationSpeed - 10) / 1000}s
    `;
    flyingBtn.style.zIndex = "9999";
    flyingBtn.style.pointerEvents = "none";
    flyingBtn.style.backgroundColor = "#2dedbd";
    flyingBtn.style.color = "white";
    flyingBtn.style.display = "flex";
    flyingBtn.style.justifyContent = "center";
    flyingBtn.style.alignItems = "center";

    document.body.appendChild(flyingBtn);

    flyingBtn.style.top = `${cartBtnRef.current.offsetTop + cartBtnRef.current.offsetHeight / 2 - 8}px`;
    flyingBtn.style.left = `${cartBtnRef.current.offsetLeft + cartBtnRef.current.offsetWidth / 2 - 8}px`;
    flyingBtn.style.height = "1rem";
    flyingBtn.style.width = "1rem";
    flyingBtn.style.transform = "scale(0)";

    setTimeout(() => {
      flyingBtn.remove();
      setCartCount((c) => c + 1);
    }, animationSpeed * 1.5);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <button ref={cartBtnRef} style={styles.cartButton} aria-label="Cart">
          <span className="fa fa-shopping-cart" />
          {cartCount > 0 && (
            <span style={styles.cartCountBadge}>{cartCount}</span>
          )}
        </button>
      </header>

      <main>
        <h1>Shop</h1>
        {products.map((product) => (
          <div key={product.id} style={styles.productCard}>
            <header>
              <div
                style={{
                  height: "100px",
                  backgroundColor: "#eee",
                  marginBottom: "0.5rem",
                }}
              >
                {product.name}
              </div>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eos
                facilis sint dolore, nemo officiis sapiente perspiciatis dolorem
                quia nulla.
              </p>
            </header>
            <footer>
              <ul>
                <li>Meta 1</li>
                <li>Meta 2</li>
                <li>Meta 3</li>
              </ul>
              <button
                style={styles.addButton}
                aria-label={`Add ${product.name} to cart`}
                onClick={handleAddToCart}
              >
                <i
                  className="fa fa-cart-arrow-down"
                  aria-hidden="true"
                  style={{ pointerEvents: "none" }}
                ></i>
              </button>
            </footer>
          </div>
        ))}
      </main>
    </div>
  );
};

export default ShopPage;
