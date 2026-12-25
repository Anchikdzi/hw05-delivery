# HW05 - Delivery Calculator

## Description
This program calculates delivery fees based on the order total, delivery distance, and membership status.

## Pricing Rules
- Members get free delivery.
- Orders of 100 GEL or more get free delivery.
- Orders below 100 GEL with a distance over 5 km cost 10 GEL.
- All other orders cost 5 GEL.

## Test Cases

### Test 1 - Small order, far distance
- Order: 42 GEL
- Distance: 6 km
- Member: false
- Delivery fee: 10 GEL
- Output: `42 Order: 10`

### Test 2 - Member
- Order: 42 GEL
- Distance: 6 km
- Member: true
- Delivery fee: 0 GEL
- Output: `42 Order: 0`

### Test 3 - Large order
- Order: 120 GEL
- Distance: 6 km
- Member: false
- Delivery fee: 0 GEL
- Output: `120 Order: 0`

## Error Encountered
I initially used `===` instead of `=` when assigning a value to `deliveryFee`. I corrected it to `=` because `=` assigns a value, while `===` compares two values.
