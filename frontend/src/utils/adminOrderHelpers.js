export const getCustomerInfo = (order) => {
  const userObj =
    order.user && typeof order.user === 'object' ? order.user : null;
  const fullName =
    typeof userObj?.fullName === 'object'
      ? `${userObj.fullName.firstname || ''} ${userObj.fullName.lastname || ''}`.trim()
      : userObj?.fullName;

  const name =
    fullName || order.shippingAddress?.recipientName || 'Unknown Customer';
  const phone =
    userObj?.PhoneNumber || order.shippingAddress?.recipientPhone || '';
  const email = userObj?.email || '';
  const key = userObj?._id || phone || name;

  return { key, name, phone, email };
};

export const getOrderCounts = (orders) => {
  const delivered = orders.filter((o) => o.orderStatus === 'Delivered').length;
  const cancelled = orders.filter((o) => o.orderStatus === 'Cancelled').length;
  const pending = orders.length - delivered - cancelled;
  return {
    ALL: orders.length,
    PENDING: pending,
    DELIVERED: delivered,
    CANCELLED: cancelled,
  };
};

export const filterOrders = (orders, activeTab, searchQuery) => {
  const query = searchQuery.trim().toLowerCase();

  return orders.filter((order) => {
    const status = order.orderStatus || 'Placed';
    if (activeTab === 'DELIVERED' && status !== 'Delivered') return false;
    if (activeTab === 'CANCELLED' && status !== 'Cancelled') return false;
    if (
      activeTab === 'PENDING' &&
      (status === 'Delivered' || status === 'Cancelled')
    ) {
      return false;
    }

    if (!query) return true;
    const customer = getCustomerInfo(order);
    const shortId = String(order._id).slice(-6).toLowerCase();
    return (
      customer.name.toLowerCase().includes(query) ||
      customer.phone.toLowerCase().includes(query) ||
      customer.email.toLowerCase().includes(query) ||
      shortId.includes(query)
    );
  });
};

export const groupOrdersByCustomer = (orders) => {
  const map = new Map();
  orders.forEach((order) => {
    const customer = getCustomerInfo(order);
    if (!map.has(customer.key)) {
      map.set(customer.key, { customer, orders: [] });
    }
    map.get(customer.key).orders.push(order);
  });
  return Array.from(map.values());
};
