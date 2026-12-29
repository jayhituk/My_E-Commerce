import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import AddressSection from "../components/checkout/AddressSection";
import { emptyAddress } from "../components/checkout/AddressForm";
import PaymentMethod from "../components/checkout/PaymentMethod";
import OrderSummary from "../components/checkout/OrderSummary";
import { startRazorpayPayment } from "../utils/razorpay";

const Checkout = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [showNewForm, setShowNewForm] = useState(false);
  const [newAddress, setNewAddress] = useState(emptyAddress);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user && !isAdmin) {
      navigate("/login");
      return;
    }

    const loadData = async () => {
      setLoading(true);
      setError("");

      const [cartResult, addrResult] = await Promise.allSettled([
        API.get("/cart"),
        API.get("/users/profile"), // <-- '/addresses' ki jagah '/address'
      ]);

      // 1. Cart data
      if (cartResult.status === "fulfilled") {
        const resData = cartResult.value.data;
        console.log("CART API RESPONSE:", resData);

        const cartData = resData?.data ||
          resData?.cart ||
          resData || { items: [], totalPrice: 0 };

        const items = Array.isArray(cartData.items) ? cartData.items : [];
        const totalPrice =
          typeof cartData.totalPrice === "number"
            ? cartData.totalPrice
            : items.reduce(
                (sum, item) =>
                  sum +
                  (item.itemTotal ??
                    (item.product?.price || 0) * (item.quantity || 1)),
                0,
              );

        setCart({ items, totalPrice });
      } else {
        console.error("CART LOAD ERROR:", cartResult.reason);
        setError(
          cartResult.reason?.response?.data?.message ||
            "Cart load nahi ho paya. Please try again.",
        );
      }

      // 2. Addresses data
      if (addrResult.status === "fulfilled") {
        const profileData =
          addrResult.value.data?.user ||
          addrResult.value.data?.data ||
          addrResult.value.data;
        const addrData = Array.isArray(profileData?.addresses)
          ? profileData.addresses
          : [];

        setAddresses(addrData);
        if (addrData.length > 0) {
          const def = addrData.find((a) => a.isDefault) || addrData[0];
          setSelectedAddressId(def._id);
          setShowNewForm(false);
        } else {
          setShowNewForm(true);
        }
      } else {
        console.error("ADDRESS LOAD ERROR:", addrResult.reason);
        setShowNewForm(true);
      }

      setLoading(false);
    };

    loadData();
  }, [user, isAdmin, navigate]);

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await API.post("/users/addresses", {
        ...newAddress,
        isDefault: addresses.length === 0,
      });
      const updatedUser = res.data?.data || res.data?.user;
      const addrList = Array.isArray(updatedUser?.addresses)
        ? updatedUser.addresses
        : [];
      setAddresses(addrList);
      if (addrList.length > 0) {
        const latest = addrList[addrList.length - 1];
        setSelectedAddressId(latest._id);
      }
      setNewAddress(emptyAddress);
      setShowNewForm(false);
    } catch (err) {
      setError(err.response?.data?.message || "Can't save address");
    }
  };

  const handlePlaceOrder = async () => {
    console.log("SELECTED PAYMENT METHOD:", paymentMethod);
    const selectedAddr = addresses.find((a) => a._id === selectedAddressId);
    if (!selectedAddr) {
      setError("Please select delivery address");
      return;
    }

    const shippingAddress = {
      recipientName: selectedAddr.recipientName,
      recipientPhone: selectedAddr.recipientPhone,
      street: selectedAddr.street,
      city: selectedAddr.city,
      state: selectedAddr.state,
      pincode: selectedAddr.pincode,
    };

    setPlacing(true);
    setError("");

    // 1. COD: Order place karke bill page par bhejein
    if (paymentMethod === "COD") {
      try {
        const res = await API.post("/orders/place", {
          shippingAddress,
          paymentMethod: "COD",
        });
        const placedOrder = res.data?.order || res.data?.data || res.data;

        if (placedOrder?._id) {
          navigate(`/order-bill/${placedOrder._id}`, {
            state: { order: placedOrder },
          });
        } else {
          navigate("/orders");
        }
      } catch (err) {
        setError(err.response?.data?.message || "Order place nahi ho paya");
      } finally {
        setPlacing(false);
      }
      return;
    }

    // 2. ONLINE: Razorpay flow
    const deliveryCharge = cart.totalPrice >= 999 ? 0 : 49;

    const payload = {
      items: cart.items.map((item) => ({
        product: item.product?._id || item.product,
        title: item.product?.title || item.product?.name || "Gift Item",
        image:
          typeof item.product?.images?.[0] === "object"
            ? item.product.images[0]?.url
            : item.product?.images?.[0] || "",
        variantLabel: item.variantLabel || null,
        quantity: item.quantity || 1,
        customizationData: {
          customText: item.customizationData?.customText || "",
          uploadedImages: item.customizationData?.uploadedImages || [],
          giftMessage: item.customizationData?.giftMessage || "",
          includeGiftWrap: Boolean(item.customizationData?.includeGiftWrap),
        },
      })),
      shippingAddress,
      deliveryCharge,
    };

    await startRazorpayPayment({
      payload,
      description: `JK Gift Store (${cart.items.length} ${cart.items.length === 1 ? "item" : "items"})`,
      user,
      shippingAddress,
      onSuccess: (verifyData) => {
        const paidOrder = verifyData?.order || verifyData?.data;
        if (paidOrder?._id) {
          navigate(`/order-bill/${paidOrder._id}`, {
            state: { order: paidOrder },
          });
        } else {
          navigate("/orders");
        }
      },
      onError: (msg) => {
        setError(msg || "Payment failed or cancelled");
      },
    });

    setPlacing(false);
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] bg-[#0d0d0d] text-[#f5efe6] flex items-center justify-center">
        <p className="text-sm text-[#b8afa2]">Loading checkout...</p>
      </div>
    );
  }

  if (error && cart.items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[#0d0d0d] text-[#f5efe6] flex flex-col items-center justify-center px-4 text-center">
        <p className="text-sm text-red-400 bg-red-950/50 border border-red-800/60 rounded-xl px-4 py-3 mb-4">
          {error}
        </p>
        <button
          onClick={() => navigate("/cart")}
          className="bg-[#d96b1f] hover:bg-[#c25d18] text-white text-sm px-5 py-2.5 rounded-full transition"
        >
          Back to Cart
        </button>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[#0d0d0d] text-[#f5efe6] flex flex-col items-center justify-center px-4 text-center">
        <p className="text-sm text-[#b8afa2] mb-4">Your cart is Empty.</p>
        <button
          onClick={() => navigate("/")}
          className="bg-[#d96b1f] hover:bg-[#c25d18] text-white text-sm px-5 py-2.5 rounded-full transition"
        >
          Shop Gifts
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-[#f5efe6]">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-luxury font-semibold text-[#f5efe6] mb-6">
          Checkout
        </h1>

        {error && (
          <p className="text-xs text-red-400 bg-red-950/50 border border-red-800/60 rounded-xl p-3 mb-5">
            {error}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <AddressSection
              addresses={addresses}
              selectedAddressId={selectedAddressId}
              setSelectedAddressId={setSelectedAddressId}
              showNewForm={showNewForm}
              setShowNewForm={setShowNewForm}
              newAddress={newAddress}
              setNewAddress={setNewAddress}
              onSaveAddress={handleSaveAddress}
            />
            <PaymentMethod
              paymentMethod={paymentMethod}
              setPaymentMethod={setPaymentMethod}
            />
          </div>

          <OrderSummary
            cart={cart}
            placing={placing}
            onPlaceOrder={handlePlaceOrder}
          />
        </div>
      </div>
    </div>
  );
};

export default Checkout;
