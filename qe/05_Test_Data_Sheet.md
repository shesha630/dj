# Test Data Sheet

## Valid Data
- Customer: `aarav@gmail.com` / `password123`
- Admin: `admin@beatbook.com` / `password123`
- OTP: `123456`
- Booking slot: `2026-06-20`, `18:00` - `21:00`
- Event type: `wedding`, `party`, `corporate`
- Payment amount: 10000 (advance), 30000 (full)

## Invalid Data
- Email: `test.com`, `a@`, empty
- Password: `123`, empty
- OTP: `000000`, alphabetic
- Date: past dates, invalid format
- Time: end before start, equal start/end
- Rating: 0, 6, decimal out-of-range
- Amount: 0, negative, text

## Booking Edge Datasets
- Existing booking conflict:
  - DJ 1, date `2026-04-10`, `18:00-22:00`
- New booking attempt conflict:
  - DJ 1, date `2026-04-10`, `19:00-21:00`
- Boundary slot:
  - Existing `18:00-20:00`, new `20:00-22:00` (allowed)

## Payment Failure Datasets
- `simulateFailure=true`
- Network interruption during submit
- Invalid booking id with amount > 0
