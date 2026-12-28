import API from "../api/axios";

export const startRazorpayPayment = async ({
  payload,
  description,
  user,
  shippingAddress,
  onSuccess,
  onError,
}) => {
  if (!window.Razorpay) {
    onError?.("Razorpay SDK load nahi hua. index.html me script tag check karein.");
    return;
  }

  try {
    // 1. Backend se Razorpay order + DB Order create karein
    const { data } = await API.post("/payment/create-order", payload);
    const { order, key } = data;

    // 2. Razorpay popup open karein
    const options = {
      key,
      amount: order.amount,
      currency: order.currency,
      name: "JK Gift Store",
      description,
      order_id: order.id,
      handler: async (response) => {
        try {
          // 3. Signature verify karke DB me 'Paid' mark karein
          const verifyRes = await API.post("/payment/verify", {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });

          if (verifyRes.data?.success) {
            onSuccess?.(verifyRes.data);
          } else {
            onError?.("Payment verification failed.");
          }
        } catch (err) {
          onError?.(err.response?.data?.message || "Payment verification failed.");
        }
      },
      prefill: {
        name: shippingAddress?.recipientName || user?.fullName?.firstname || "",
        email: user?.email || "",
        contact: shippingAddress?.recipientPhone || "",
      },
      theme: {
        color: "#e8dec8",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.on("payment.failed", (resp) => {
      onError?.(resp.error?.description || "Payment failed. Please try again.");
    });
    rzp.open();
  } catch (err) {
    onError?.(err.response?.data?.message || "Unable to start payment.");
  }
};
