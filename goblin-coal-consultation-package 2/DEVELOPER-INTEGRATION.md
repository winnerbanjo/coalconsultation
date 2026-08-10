# Developer Integration Notes — Goblin & Coal Consultation Page

## Recommended live route
`https://www.goblinandcoal.com/consultation`

## Booking rules encoded in the frontend
- Virtual consultation: ₦25,000 / 30 minutes
- 1 hour consultation: ₦50,000
- Home call: ₦50,000 / hour
- Studio walk-in: appointment only
- Extended consultation: custom quotation
- 30-minute option is restricted to virtual consultation
- Payment choice:
  - Pay now
  - Add consultation fee to final order

## Backend endpoint
Implement `POST /api/consultations`.

Suggested response when payment is deferred:
```json
{
  "ok": true,
  "bookingId": "GC-CONS-000123",
  "status": "pending_confirmation"
}
```

Suggested response when Pay Now is selected:
```json
{
  "ok": true,
  "bookingId": "GC-CONS-000123",
  "paymentUrl": "https://checkout.example.com/..."
}
```

## Payment integration
Use Paystack or Flutterwave **server-side**. The browser should never contain a secret key.

Suggested flow:
1. Customer submits form.
2. Server validates slot and customer data.
3. Server creates pending booking.
4. If Pay Now, server initializes transaction.
5. Browser redirects to payment provider.
6. Payment provider webhook verifies payment.
7. Backend marks consultation `paid`.
8. Confirmation email/SMS is sent.

## Suggested database fields
- id
- customer_name
- phone
- email
- address
- consultation_type
- preferred_date
- preferred_time
- duration_minutes
- message
- price_ngn
- payment_preference
- payment_status
- appointment_status
- provider_reference
- created_at

## Security
- Validate and sanitize all submitted fields.
- Add CSRF protection where applicable.
- Rate-limit booking submissions.
- Verify payment webhooks cryptographically.
- Never trust price values supplied by the client. Recalculate prices on the server.
- Store only necessary customer information.
- Use HTTPS in production.

## Availability
The current frontend collects a preferred date/time. For true live availability, connect the date/time selector to your booking calendar or internal appointment table before submission.

## Brand implementation
Replace the placeholder hero gradient in `styles.css` with an approved Goblin & Coal campaign image:
```css
.hero-image{
  background-image:url('/assets/consultation-hero.jpg');
}
```

Use the site's existing Goblin & Coal font assets and navigation so the consultation route feels native to the current website.
