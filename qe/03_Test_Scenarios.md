# Test Scenarios (15 per Module)

## Module 1 - User Authentication
1. Register with valid inputs
2. Register with duplicate email
3. Register with invalid email
4. Register with weak password
5. Verify OTP success
6. Verify OTP failure
7. Login with valid account
8. Login with invalid password
9. Login unverified account
10. Forgot password existing email
11. Forgot password unknown email
12. Logout clears token
13. Session persistence after refresh
14. Role access validation
15. Injection-safe login validation

## Module 2 - DJ Discovery & Search
1. Search by location
2. Search by genre
3. Search by rating
4. Search by price range
5. Search all without filters
6. Invalid price input
7. Min price greater than max
8. Unknown location no results
9. Multi-filter combination
10. Reset filter behavior
11. Sort quality by rating
12. Boundary rating 0
13. Boundary rating 5
14. Empty-state messaging
15. Pagination edge behavior

## Module 3 - DJ Profile Management
1. Profile details view
2. Missing image fallback
3. Multi-genre rendering
4. Experience boundary check
5. Valid pricing update
6. Invalid negative pricing
7. Optional notes save
8. Video URL validation
9. Bio max boundary
10. Unauthorized edit rejection
11. Admin profile approval
12. Invalid profile id
13. Availability calendar load
14. Slot overlap validation
15. Moderation state visibility

## Module 4 - Booking System
1. Valid booking creation
2. Booking overlap conflict
3. Start after end validation
4. Same-time boundary rejection
5. Past date rejection
6. Invalid event type
7. Mandatory venue check
8. Unavailable slot booking
9. Concurrent booking contention
10. Default requested status
11. Optional notes flow
12. Notes max boundary
13. List booking visibility
14. Unauthorized booking block
15. Booking cancel flow

## Module 5 - Payment Module
1. Advance payment success
2. Full payment success
3. Simulated payment failure
4. Zero amount rejection
5. Negative amount rejection
6. Unknown booking id
7. Non-owner payment forbidden
8. Duplicate payment handling
9. Transaction id generation
10. Failure reason persistence
11. Partial to full payment
12. Retry after network error
13. Payment status in UI
14. High amount boundary
15. Decimal precision check

## Module 6 - Booking Management
1. Requested to confirmed
2. Confirmed to in-progress
3. In-progress to completed
4. Cancellation transition
5. Invalid status blocked
6. Unknown booking update
7. Customer status view
8. Admin status update
9. Non-admin update denial
10. booking_status audit entry
11. Reopen completed blocked
12. Cancel completed blocked
13. Bulk status sequence
14. Status-based filtering
15. Timezone display check

## Module 7 - Reviews & Ratings
1. Review post completed booking
2. Pre-completion review block
3. Duplicate review block
4. Minimum rating 1
5. Maximum rating 5
6. Rating below 1 reject
7. Rating above 5 reject
8. Mandatory comment check
9. Comment boundary check
10. Moderation default check
11. Admin reject offensive review
12. Review visible on profile
13. Invalid booking for review
14. Other customer review block
15. Special character comment handling

## Module 8 - Admin Panel
1. Dashboard metrics load
2. Non-admin access block
3. Approve DJ profile
4. Reject DJ profile
5. View all bookings
6. Update booking status
7. Monitor reviews list
8. Hide rejected reviews
9. Search bookings
10. Filter DJs approval
11. Missing token behavior
12. Expired token behavior
13. Admin action logging
14. Table pagination
15. Error handling banners
