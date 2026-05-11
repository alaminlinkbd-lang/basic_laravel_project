import React from 'react';
import { useForm } from '@inertiajs/react';

interface AddToCartButtonProps {
  productId: number;
  quantity?: number;
  children?: React.ReactNode;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({
  productId,
  quantity = 1,
  children,
}) => {
  const form = useForm({
    product_id: productId,
    quantity,
  });


  

  const handleAddToCart = (e: React.MouseEvent) => {
    

    form.post('/cart/add', {
      preserveScroll: true,
      onSuccess: () => {
        
        form.reset('quantity'); // reset quantity if you want
        
      },
      onError: () => {
        alert('Failed to add to cart.');
      },
    });
  };

  return React.cloneElement(children as React.ReactElement, {
    onClick: handleAddToCart,
    disabled: form.processing, // disable while submitting
  });
};

export default AddToCartButton;
