'use client';

import { useEffect, useRef } from 'react';
import { CartState } from '@/hooks/useBag';
import { formatMoney, PRODUCTS } from '@/lib/products';

interface BagDialogProps {
  open: boolean;
  onClose: () => void;
  cart: CartState;
  subtotal: number;
  onChangeItem: (productId: number, delta: number) => void;
}

export function BagDialog({
  open,
  onClose,
  cart,
  subtotal,
  onChangeItem,
}: BagDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const entries = Object.entries(cart)
    .map(([id, qty]) => ({ product: PRODUCTS[Number(id)], qty }))
    .filter((item) => item.product && item.qty > 0);

  return (
    <dialog
      id="cart"
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div className="cart-top">
        <h2>Your little bag</h2>
        <button id="close" type="button" aria-label="Close bag" onClick={onClose}>
          ×
        </button>
      </div>
      <div id="items">
        {entries.length === 0 ? (
          <p>Your next craving belongs here.</p>
        ) : (
          entries.map(({ product, qty }) => (
            <div className="cart-row" key={product.id}>
              <span>
                {product.name}
                <br />
                <small>{formatMoney(product.price)}</small>
              </span>
              <div>
                <button
                  type="button"
                  aria-label={`Remove one ${product.name}`}
                  onClick={() => onChangeItem(product.id, -1)}
                >
                  −
                </button>{' '}
                {qty}{' '}
                <button
                  type="button"
                  aria-label={`Add one ${product.name}`}
                  onClick={() => onChangeItem(product.id, 1)}
                >
                  +
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      <div className="total">
        Subtotal <b id="total">{formatMoney(subtotal)}</b>
      </div>
      <p className="demo">Preview only. No orders or payments are collected.</p>
      <button className="button" id="continue" type="button" onClick={onClose}>
        Keep exploring
      </button>
    </dialog>
  );
}
