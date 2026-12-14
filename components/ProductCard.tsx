'use client';

import { useEffect, useRef, useState } from 'react';
import { formatMoney, Product } from '@/lib/products';

interface ProductCardProps {
  product: Product;
  onAdd: (productId: number) => void;
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleAdd = () => {
    onAdd(product.id);
    setAdded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setAdded(false);
    }, 800);
  };

  return (
    <article className="product" data-product={product.id}>
      <div className="food-art">
        <div className="food-scene">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={`${product.name} momos with dipping sauce`}
            loading="lazy"
          />
          {product.hasLandedMomo && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              className="landed-momo"
              src="/assets/pickup-momo.webp"
              alt=""
              aria-hidden="true"
            />
          )}
        </div>
      </div>
      <small className={product.category}>
        {product.category === 'veg' ? '▣ VEG' : '▣ CHICKEN'} · {product.pieces} PIECES
      </small>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="buy">
        <b>{formatMoney(product.price)}</b>
        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Add ${product.name} to bag`}
        >
          {added ? 'Added ✓' : 'Add +'}
        </button>
      </div>
    </article>
  );
}
