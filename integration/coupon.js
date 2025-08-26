// integration/coupon.js
import { API } from "./config.js";
import { api } from "./api.js";
export async function getCoupon(code) {
  const res = await api.get(API.endpoints.coupons(code));
  if (res.error) throw new Error(res.error);
  return res;
}