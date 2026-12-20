
import type { Product } from "../../data/productTypes";
import { useCart } from "../../Context/CartContext";
import "./ProductCard.css";

interface Props {
    product: Product;
    storeId: number;
}

function ProductCard({ product, storeId }: Props) {

    const {
        getCartByStore,
        addToCart,
        increaseQuantity,
        decreaseQuantity
    } = useCart();

    // سبد خرید فروشگاه متعلق به همین محصول
    const items = getCartByStore(storeId);

    const cartItem = items.find(
        item => item.product.id === product.id
    );

    const quantity = cartItem?.quantity ?? 0;

    const handleAddToCart = () => {

        console.log("بررسی محصول:", {
            productId: product.id,
            productName: product.name,
            storeId,
            productStoreIds: product.storeIds,
            isActive: product.isActive,
            stock: product.stock
        });

        const result = addToCart(product, storeId);

        console.log("نتیجه افزودن به سبد:", result);
    };

    return (
        <article className="product-card" dir="rtl">

            <div className="product-card-image">

                {product.discountPercent > 0 && (
                    <span className="product-discount">
                        {product.discountPercent}٪ تخفیف
                    </span>
                )}

                <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                />

            </div>

            <div className="product-card-content">

                <h3>{product.name}</h3>

                <p className="product-description">
                    {product.description}
                </p>

                <div className="product-card-meta">
                    <span>{product.brand}</span>
                    <span>{product.size}</span>
                </div>

                <div className="product-price">

                    <strong>
                        {product.price.toLocaleString("fa-IR")} تومان
                    </strong>

                    {product.oldPrice !== null &&
                        product.oldPrice > product.price && (
                            <del>
                                {product.oldPrice.toLocaleString("fa-IR")} تومان
                            </del>
                        )}

                </div>

                {product.stock <= 0 ? (

                    <button
                        type="button"
                        className="cart-add-button disabled"
                        disabled
                    >
                        ناموجود
                    </button>

                ) : quantity === 0 ? (

                    <button
                        type="button"
                        className="cart-add-button"
                        onClick={handleAddToCart}
                    >
                        افزودن به سبد خرید
                    </button>

                ) : (

                    <div className="cart-quantity-control">

                        <button
                            type="button"
                            onClick={() =>
                                increaseQuantity(product.id, storeId)
                            }
                            disabled={quantity >= product.stock}
                            aria-label="افزایش تعداد"
                        >
                            +
                        </button>

                        <span>
                            {quantity.toLocaleString("fa-IR")}
                        </span>

                        <button
                            type="button"
                            onClick={() =>
                                decreaseQuantity(product.id, storeId)
                            }
                            aria-label="کاهش تعداد"
                        >
                            −
                        </button>

                    </div>

                )}

            </div>

        </article>
    );
}

export default ProductCard;
