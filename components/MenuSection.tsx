'use client';

import { useState } from 'react';
import { ProductCategory, PRODUCTS } from '@/lib/products';
import { ProductCard } from './ProductCard';

type FilterValue = 'all' | ProductCategory;

interface MenuSectionProps {
  onAdd: (productId: number) => void;
}

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All momos' },
  { value: 'veg', label: 'Veg' },
  { value: 'chicken', label: 'Chicken' },
];

export function MenuSection({ onAdd }: MenuSectionProps) {
  const [filter, setFilter] = useState<FilterValue>('all');

  const visibleProducts =
    filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <section className="menu" id="menu">
      <div className="menu-heading">
        <div>
          <span className="eyebrow">MEET YOUR NEXT CRAVING</span>
          <h2>
            Pick your
            <br />
            <em>kind of happy.</em>
          </h2>
        </div>
        <p>
          Soft, crispy, smoky or saucy.
          <br />
          There’s a momo mood for everyone.
        </p>
      </div>
      <div className="filters" role="group" aria-label="Filter menu">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            className={filter === item.value ? 'active' : undefined}
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="demo">
        Menu preview · AI food imagery · Sample prices. Ordering is not live yet.
      </p>
      <div id="products">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}
