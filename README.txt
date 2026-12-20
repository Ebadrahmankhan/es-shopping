ES SHOPPING STARTER PROJECT

Files:
- index.html: storefront and owner dashboard interface
- style.css: responsive luxury black/gold styling
- script.js: product management, profile photo controls, search, and contact email launcher
- assets/profile.jpg: neutral placeholder image (replace with your own real photo)

HOW TO RUN
1. Extract this ZIP folder.
2. Open index.html in a modern browser to preview.
3. For best testing, use Visual Studio Code with the Live Server extension.
4. Replace assets/profile.jpg with your own photo (keep the same filename), or use Owner Panel > Profile photo to upload one.

IMPORTANT LIMITATIONS / SECURITY
- This is a front-end starter/demo, not a complete production e-commerce backend.
- The dashboard stores demo product data and profile image in the current browser's localStorage. It does not sync between devices and can be cleared by browser data cleanup.
- There is NO secure owner login in this starter. Do not publish the dashboard as a protected admin area or store real customer/private data until a real authentication provider and backend/database are connected.
- Your Gmail address is used as the contact email and to open a pre-filled email draft. This does not itself create email-based login or automatically send messages.
- A secure login for ibad96@gmail.com needs a provider such as Supabase Auth or Firebase Authentication, plus server/database access rules. Never put service-role keys or private secrets in browser JavaScript.
- There is no real payment processing, order database, inventory synchronization, or cloud image storage in this demo.

PUBLISHING
Do not replace your current live site with this starter until you have tested it and connected the required backend/security services. Netlify can host the static front end, but secure owner authentication and database rules must be configured separately.
