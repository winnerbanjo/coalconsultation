# Goblin & Coal Consultation Booking Package

This package contains a developer-ready consultation booking page based on the approved Goblin & Coal consultation interface.

## Included

- `static/index.html` — standalone responsive page
- `static/styles.css` — responsive styling
- `static/app.js` — booking interactions and API hook
- `nextjs/app/consultation/page.jsx` — Next.js route example
- `nextjs/components/ConsultationForm.jsx` — reusable React component
- `nextjs/app/api-example.txt` — example backend API contract
- `DEVELOPER-INTEGRATION.md` — implementation notes
- `assets/consultation-design-reference.jpeg` — supplied design reference

## Quick preview

Open `static/index.html` in a browser.

For a production deployment, serve the files from the website or convert the included Next.js example into the existing codebase.

## Production requirements

The frontend expects:

POST `/api/consultations`

Payload:
- fullName
- phone
- email
- address
- consultationType
- date
- time
- message
- duration
- paymentPreference
- price
- currency

The endpoint should:
1. Validate input server-side.
2. Store the booking in your database/CRM.
3. Check appointment availability.
4. Send admin + customer confirmation emails.
5. If `paymentPreference = now`, initialize Paystack/Flutterwave server-side and return `paymentUrl`.
6. If `paymentPreference = final`, create the booking without immediate payment.

Never expose payment secret keys in browser JavaScript.
