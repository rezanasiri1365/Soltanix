
import { useState } from "react";
import type { ProductTag } from "../../data/productTypes";
import { productTagFilters } from "../../data/productTags";

interface Props {
  onFilter: (tag: ProductTag | null) => void;
}

const ProductTagFilter = ({ onFilter }: Props) => {
  const [selectedTag, setSelectedTag] =
    useState<ProductTag | null>(null);

  const handleSelect = (tag: ProductTag | null) => {
    setSelectedTag(tag);
    onFilter(tag);
  };

  return (
    <div className="product-tag-filter">
      {productTagFilters.map(item => (
        <button
          key={item.label}
          type="button"
          className={
            selectedTag === item.value ? "active" : ""
          }
          onClick={() => handleSelect(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default ProductTagFilter;
