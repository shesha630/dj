# Defect Report

| Defect ID | Module | Title | Severity | Priority | Steps to Reproduce | Expected | Actual | Status | Screenshot (simulated) |
|---|---|---|---|---|---|---|---|---|---|
| DEF-001 | Booking | Overlap check misses minute boundary | High | P1 | Create booking 18:00-20:00 then 19:59-21:00 | Conflict blocked | Booking allowed | Open | `screens/def-001.png` |
| DEF-002 | Payment | Duplicate payment accepted twice | High | P1 | Pay booking twice with same payload | Second blocked | Both accepted | Open | `screens/def-002.png` |
| DEF-003 | Auth | OTP error message generic | Medium | P2 | Verify with invalid OTP | Clear invalid OTP message | Generic validation failed | In Progress | `screens/def-003.png` |
| DEF-004 | Admin | Expired token not redirected | Medium | P2 | Use expired JWT on admin page | Redirect to login | Silent API errors | Open | `screens/def-004.png` |
| DEF-005 | Review | Comment boundary allows >500 chars | Medium | P2 | Submit 550 char comment | Reject with message | Accepted | Open | `screens/def-005.png` |
