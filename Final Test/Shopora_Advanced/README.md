# Shopora — 3D Mini E-Commerce

Open `index.html` in a browser, or launch the folder with VS Code Live Server. Product photography loads from Unsplash, so an internet connection is recommended.

## Customer features
- Sign up, sign in, and sign out (including password confirmation and unique email validation).
- Browse real product photos, search, filter by category, and open product details.
- Add, remove, and change cart quantities. **Maximum 10 items per order**, also limited by product stock.
- Checkout with delivery details and demo payment choices.
- Track orders and cancel a **Pending** order before admin approval.

## Admin dashboard

**Demo admin login:** `admin@shopora.com` / `Admin@123` (works even if an older version left stale admin data in LocalStorage).
Open `index.html#/staff` to sign in. Demo credentials: `admin@shopora.com` / `Admin@123`. Change the password from Dashboard after signing in.

Admin can manage products (including image URL or upload), rename/add/delete categories, view customers and dashboard statistics, and approve/reject pending orders. Approved orders can move to Processing and then Completed. Rejected orders return stock.

## Technology and storage
HTML5, CSS3, Bootstrap 5 (CDN), and Vanilla JavaScript. All app data is stored in browser `localStorage`; no backend or real payments are used. Use the same browser and origin to retain your data.

## Notes
- The floating 3D product motion and 360-degree hover rotation are CSS effects.
- This is a frontend practical-test demo, not production-grade authentication. A real store requires a secure backend and server-side authorization.


## Visual design
Nova dark-glass UI with animated gradients, floating product photography, hover-triggered 360-degree product spins, responsive layouts, and reduced-motion accessibility support.


## Nova theme and animation update
- Light and dark themes are both fully styled; light is the first-visit default.
- Theme selection persists in LocalStorage and is available on storefront, admin, and admin sign-in.
- Added animated page/hero entrances, shimmering hero light, staggered product cards, hover gloss, floating/360-degree product motion, and animated controls.
