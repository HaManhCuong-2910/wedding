# Product Context — Thiệp Cưới Phùng Quang Công & Nguyễn Thị Huyền

## Product Truth
- **Purpose:** Digital wedding invitation website for **Phùng Quang Công** (Chú rể — Nhà Trai, Lạng Sơn) and **Nguyễn Thị Huyền** (Cô dâu — Nhà Gái, Bắc Ninh), celebrating their wedding on **01/01/2027** (Thứ Sáu, ngày 24/11 năm Bính Ngọ âm lịch).
- **Audience:** Family members, relatives, elders, and friends of both families opening the invitation link predominantly on mobile (Zalo/Messenger) as well as desktop browsers.
- **Core Guest Jobs:**
  1. Experience a memorable winter-opening invitation (mist curtain parting into the couple's portrait with gentle snowfall across the page).
  2. Immediately confirm names, wedding date (`01/01/2027`), countdown, and ceremony details for both **Lễ Vu Quy (Bắc Ninh)** and **Lễ Thành Hôn (Lạng Sơn)**.
  3. Browse all 13 pre-wedding photographs across the couple's three shooting concepts (Woodland Sunset, Crimson Áo Dài, Alabaster Studio).
  4. Submit attendance confirmation (RSVP) and wedding wishes synced to the couple's Google Sheet (`1NL-f8QylIWcGL1gh0hL1LtO-6AiTZUZDyRs4nBsO0a0`).
  5. Conveniently access bank transfer QR codes for both Groom's side (Nhà Trai) and Bride's side (Nhà Gái) when unable to attend in person.

## Explicit Constraints & Commitments
- Framework: Nuxt 3 (`nuxt@^3.21.11`, Vue 3).
- Opening animation: Atmospheric mist/cloud parting transition revealing the wedding website.
- Ambient motion: Subtle continuous snowfall across the entire site (respecting `prefers-reduced-motion` and offering a user toggle).
- Scroll choreography: Distinct scroll-triggered transitions as guests move through sections.
- Imagery: Strictly sourced from the couple's real photographs in `/public`.
- Ceremonies: Bride's side in **Bắc Ninh**, Groom's side in **Lạng Sơn**, both on **01/01/2027** with temporary hardcoded times clearly centralized for easy updating.
- Gifting: Scannable bank transfer QR codes for both Nhà Trai and Nhà Gái.
- Language: Natural, respectful Vietnamese wedding copy throughout.
