import Image from "next/image";
import { IconShoppingCart } from "../../ui/icons/icons";
import { ProductCardProps } from "./types/product-card-props.type";

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="product-card group">
      <div className="product-image-container">
        <Image
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          src={product.primary_image}
          alt={product.name}
          fill
          className="product-image group-hover:scale-110"
        />
      </div>

      <div className="product-content">
        <h5 className="product-title">
          <a href={`products/${product.id}`} className="product-title-link">
            {product.name}
          </a>
        </h5>

        <p className="product-description">{product.description}</p>

        <div className="product-footer">
          <h6 className="product-price">
            <span>{product.price}</span> <span className="ml-1">تومان</span>
          </h6>
          <div className="add-to-cart hover:scale-105">
            <IconShoppingCart className="add-to-cart-icon" />
          </div>
        </div>
      </div>
    </div>
  );
}
