// Delivery cost calculator //
// Members and orders of 100 GEL or more get free delivery. Small orders over 5 km cost 10 GEL. All other orders cost 5 GEL.
// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;
// calculation
let deliveryFee = 0;
// decision
if (isMember === true) {
  deliveryFee = 0;
} else if (orderTotal >= 100) {
  deliveryFee = 0;
} else if (orderTotal < 100 && distanceKm > 5) {
  deliveryFee = 10;
} else {
  deliveryFee = 5;
}
// result
console.log(`${orderTotal} Order: ${deliveryFee}`);
