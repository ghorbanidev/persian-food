import Image from "next/image";
import { IconShoppingCart } from "../icons/icons";
import { ProductCardProps } from "./types/product-card-props.type";

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="flex flex-col group bg-secondary rounded-xl overflow-hidden shadow-md max-w-sm h-full">
      <div className="relative w-full h-72">
        <Image
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          src={product.primary_image}
          alt={product.name}
          fill
          className="object-cover w-full h-full rounded-bl-5xl transition-transform duration-200 group-hover:scale-110"
        />
      </div>

      <div className="flex flex-col justify-between flex-grow p-6 bg-secondary">
        <h5 className="text-white font-semibold text-lg">
          <a href={`products/${product.id}`} className="hover:text-white no-underline line-clamp-1">
            {product.name}
          </a>
        </h5>
        <p className="text-gray-300 text-base my-2 flex-grow line-clamp-3">{product.description}</p>

        <div className="flex items-center justify-between mt-2.5">
          <h6 className="text-white font-medium text-base">
            <span>{product.price}</span> {" "}
            <span className="ml-1">تومان</span>
          </h6>
          <div className="size-12 cursor-pointer bg-primary rounded-full flex items-center justify-center border border-primary hover:scale-105 transition">
            <IconShoppingCart className="text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}
