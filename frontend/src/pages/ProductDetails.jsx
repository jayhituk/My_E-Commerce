import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { getImgUrl } from "../utils/media";
import ProductBreadcrumb from "../components/product/ProductBreadcrumb";
import ProductHeader from "../components/product/ProductHeader";
import ProductGallery from "../components/product/ProductGallery";
import ProductInfoPanel from "../components/product/ProductInfoPanel";
import ProductTabs from "../components/product/ProductTabs";
import ProductOrderCard from "../components/product/ProductOrderCard";
import SimilarProducts from "../components/product/SimilarProducts";
import { useAuth } from "../context/useAuth";
import AuthModal from "../components/auth/AuthModal";
import ShippingCheckoutModal from "../components/product/ShippingCheckoutModal";
import { startRazorpayPayment } from "../utils/razorpay";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [activeImage, setActiveImage] = useState("");
  const [giftWrap, setGiftWrap] = useState(false);
  const [customText, setCustomText] = useState("");
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [paying, setPaying] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    recipientName: user?.fullName?.firstname || user?.name || "",
    recipientPhone: user?.PhoneNumber || user?.phone || "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });

  useEffect(() => {
    window.scrollTo(0, 0);

    Promise.all([
      API.get(`/products/${id}`),
      API.get("/products").catch(() => ({ data: [] })),
    ])
      .then(([res, allRes]) => {
        const p = res.data?.product || res.data?.data || res.data;
        setProduct(p);
        setActiveImage(getImgUrl(p?.images?.[0]));
        setGiftWrap(false);

        const list = Array.isArray(allRes.data)
          ? allRes.data
          : allRes.data?.products || allRes.data?.data || [];

        const currentCatId =
          typeof p?.category === "object" ? p.category?._id : p?.category;

        const others = list.filter((item) => item._id !== p._id);
        const sameCat = others.filter((item) => {
          const itemCat =
            typeof item.category === "object"
              ? item.category?._id
              : item.category;
          return itemCat === currentCatId;
        });

        setSimilarProducts((sameCat.length > 0 ? sameCat : others).slice(0, 6));
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      setAuthOpen(true);
      return;
    }

    try {
      await API.post("/cart/add", {
        productId: product._id,
        quantity: 1,
        variantLabel: null,
        customizationData: {
          customText: customText || "",
          giftMessage: "",
          includeGiftWrap: Boolean(giftWrap),
        },
      });

      navigate("/cart");
    } catch (err) {
      console.error("Add to cart failed:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Cart me add nahi ho paya");
    }
  };

  const openBuyNow = () => {
    if (!user) {
      setAuthOpen(true);
      return;
    }
    setShippingAddress((prev) => ({
      ...prev,
      recipientName: prev.recipientName || user?.fullName?.firstname || user?.name || "",
      recipientPhone: prev.recipientPhone || user?.PhoneNumber || user?.phone || "",
    }));
    setCheckoutOpen(true);
  };

  const handleRazorpaySubmit = async (e) => {
    e.preventDefault();
    setPaying(true);

    const payload = {
      items: [
        {
          product: product._id,
          title: product.name,
          image: getImgUrl(product.images?.[0]),
          variantLabel: null,
          quantity: 1,
          customizationData: {
            customText: customText || "",
            uploadedImages: [],
            giftMessage: "",
            includeGiftWrap: Boolean(giftWrap),
          },
        },
      ],
      shippingAddress,
    };

    await startRazorpayPayment({
      payload,
      description: product.name,
      user,
      shippingAddress,
      onSuccess: (verifyData) => {
        setCheckoutOpen(false);
        const paidOrder = verifyData?.order || verifyData?.data;
        if (paidOrder?._id) {
          navigate(`/order-bill/${paidOrder._id}`, {
            state: { order: paidOrder },
          });
        } else {
          navigate("/orders");
        }
      },
      onError: (msg) => alert(msg),
    });

    setPaying(false);
  };

  const handleAuthSuccess = () => {
    window.location.reload();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#151214] text-[#f5f0e6] flex items-center justify-center">
        <p className="text-sm text-[#a89f91] animate-pulse">
          Loading gift details...
        </p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#151214] text-[#f5f0e6] flex flex-col items-center justify-center gap-4">
        <p className="font-luxury text-2xl text-[#e8dec8]">Product not found</p>
        <Link
          to="/"
          className="px-5 py-2 rounded-full bg-[#e8dec8] text-[#0b0908] text-xs font-semibold"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const finalPrice =
    product.discountPrice && product.discountPrice < product.price
      ? product.discountPrice
      : product.price;

  const wrapCharge = product.giftOptions?.giftWrapCharge || 49;
  const customCharge =
    product.isCustomizable && customText.trim()
      ? product.customizationOptions?.extraCharge || 0
      : 0;
  const totalWithWrap = finalPrice + (giftWrap ? wrapCharge : 0) + customCharge;
  const deliveryCharge = totalWithWrap >= 999 ? 0 : 49;
  const finalPayable = totalWithWrap + deliveryCharge;

  const categoryName =
    typeof product.category === "object" ? product.category?.name : "Gifts";
  const shortId = product._id?.slice(-5).toUpperCase();

  return (
    <div className="min-h-screen bg-[#151214] text-[#f5f0e6]">
      <ProductBreadcrumb
        categoryName={categoryName}
        productName={product.name}
      />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <ProductHeader
          name={product.name}
          finalPrice={finalPrice}
          originalPrice={product.price}
          discountPrice={product.discountPrice}
          shortId={shortId}
        />

        <div className="grid lg:grid-cols-[440px_1fr] gap-10 items-start">
          <ProductGallery
            product={product}
            activeImage={activeImage}
            setActiveImage={setActiveImage}
          />

          <ProductInfoPanel
            product={product}
            finalPrice={finalPrice}
            wrapCharge={wrapCharge}
            totalWithWrap={totalWithWrap}
            giftWrap={giftWrap}
            setGiftWrap={setGiftWrap}
            customText={customText}
            setCustomText={setCustomText}
            onAddToCart={handleAddToCart}
          />
        </div>
      </div>

      <div className="bg-[#1b1719] border-t border-white/10 mt-8">
        <div className="max-w-7xl mx-auto px-6 py-10 grid lg:grid-cols-[1fr_420px] gap-12 items-start">
          <ProductTabs
            product={product}
            categoryName={categoryName}
            wrapCharge={wrapCharge}
          />

          <ProductOrderCard
            user={user}
            productName={product.name}
            shortId={shortId}
            totalWithWrap={totalWithWrap}
            onOrder={openBuyNow}
            onOpenAuth={() => setAuthOpen(true)}
            phone={import.meta.env.VITE_STORE_PHONE}
          />
        </div>

        <SimilarProducts products={similarProducts} />
      </div>
      <ShippingCheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        shippingAddress={shippingAddress}
        setShippingAddress={setShippingAddress}
        totalAmount={finalPayable}
        paying={paying}
        onSubmit={handleRazorpaySubmit}
      />
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
};

export default ProductDetails;
