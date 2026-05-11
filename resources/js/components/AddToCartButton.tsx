import React from "react";
import { useForm } from "@inertiajs/react";

interface AddToCartButtonProps {
  productId: number;
  quantity?: number;
  cartBtnRef: React.RefObject<HTMLElement>;
  children: React.ReactNode;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({
  
  productId,
  quantity = 1,
  cartBtnRef,
  children,
}) => {
  const form = useForm({
    product_id: productId,
    quantity,
  });
  

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();

    if (!cartBtnRef.current) return;

    // find the icon inside button
    const icon = (e.currentTarget as HTMLElement).querySelector("i");
    if (!icon) return;

    const iconRect = icon.getBoundingClientRect();
    const cartRect = cartBtnRef.current.getBoundingClientRect();

    // clone the icon
    const flying = icon.cloneNode(true) as HTMLElement;
    flying.style.position = "fixed";
    flying.style.top = `${iconRect.top}px`;
    flying.style.left = `${iconRect.left}px`;
    flying.style.width = `${iconRect.width}px`;
    flying.style.height = `${iconRect.height}px`;
    flying.style.fontSize = `${iconRect.width}px`;
    flying.style.transition = "all 0.8s ease-in-out";
    flying.style.zIndex = "9999";
    document.body.appendChild(flying);
     const devbox = document.getElementById("cartcount");
    // trigger animation
    requestAnimationFrame(() => {
      flying.style.top = `${cartRect.top + cartRect.height / 2}px`;
      flying.style.left = `${cartRect.left + cartRect.width / 2}px`;
      flying.style.transform = "scale(0)";
      flying.style.opacity = "0.2";
      if (devbox) {
     devbox.classList.add("scale-animate");
      }
    });

    // cleanup
    setTimeout(() => {
      flying.remove();
     devbox.classList.remove("scale-animate");
    
    }, 1500);
    
    // API call
    form.post("/cart/add", {
      preserveScroll: true,
      onSuccess: () => form.reset("quantity"),
      onError: () => alert("Failed to add to cart."),
    });
    
  };

  return React.cloneElement(children as React.ReactElement, {
    onClick: handleAddToCart,
    disabled: form.processing,
  });
};

export default AddToCartButton;
