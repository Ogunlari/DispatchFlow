export const ROUTE_PATHS = {
  dashboard: "/",
  login: "/login",
  register: "/register",

  orders: "/orders",
  createOrder: "/orders/new",
  orderDetails: "/orders/:id",

  riders: "/riders",
  riderDetails: "/riders/:id",

  dispatch: "/dispatch",

  riderPortal: "/rider",
  riderDelivery: "/rider/:id",

  tracking: "/tracking",
  trackOrder: "/track/:reference",

  reconciliation: "/reconciliation",
  settings: "/settings",
};

export const orderDetailsPath = (id) => `/orders/${id}`;
export const riderDetailsPath = (id) => `/riders/${id}`;
export const deliveryPath = (id) => `/rider/${id}`;
