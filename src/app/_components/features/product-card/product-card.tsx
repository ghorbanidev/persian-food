import Image from "next/image";
import { IconShoppingCart } from "../../ui/icons/icons";
import { ProductCardProps } from "./types/product-card-props.type";
import { useCartStore } from "@/stores/cart.store";
import { useNotificationStore } from "@/stores/notification.store";
import Link from "next/link";

export const ProductCard = ({ product }: ProductCardProps) => {

  const showNotification = useNotificationStore(
    (state) => state.showNotification
  );

  const { addToCart } = useCartStore()

  // FIXME :Parameter 'product' of  addProductToCart(product) implicitly has an 'any' type
  function addProductToCart(product) {
    showNotification({
      message: "محصول با موفقیت به سبد خرید اضافه شد",
      type: "success",
    })
    addToCart(product)
  }

  return (
    <div className="product-card group select-none">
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
          <Link href={`products/${product.id}`} className="product-title-link">
            {product.name}
          </Link>
        </h5>

        <p className="product-description">{product.description}</p>

        <div className="product-footer">
          <h6 className="product-price">
            <span>{product.price}</span> <span className="ml-1">تومان</span>
          </h6>

          <div onClick={() => addProductToCart(product)} className="add-to-cart hover:scale-105">
            <IconShoppingCart className="add-to-cart-icon" />
          </div>
        </div>
      </div>
    </div>
  );
}
