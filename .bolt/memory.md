# Project memory

## Product intent & audience

- Premium multi-page healthcare website for KINEVIORA – Physiotherapy & Rehabilitation
- Primary service: home visit physiotherapy in Karachi; in-clinic appointments as secondary option
- Target audience: patients in Karachi seeking physiotherapy/rehabilitation, especially those needing home visits
- Goals: build trust, encourage WhatsApp/contact, present as established premium healthcare brand

## Brand personality & voice

- Professional, compassionate, reassuring, patient-centred
- Trustworthy and confident without exaggerated medical claims
- Concise, clear, non-promotional tone; avoid keyword stuffing and repeated promotional statements
- Service provider: Hiba Najm, Physiotherapy Technician (never "Physiotherapist" or "Doctor")

## Visual design & UX direction

- Brand palette: forest green, champagne gold, charcoal, white, off-white
- Large original KINEVIORA logo prominently displayed; business name beside logo; "Physiotherapy & Rehabilitation" beneath
- Clean, spacious layouts; premium non-cookie-cutter aesthetic
- Genuine professional physiotherapy photography required (currently premium placeholders due to stock photo unavailability)
- Responsive navigation with clean mobile menu; consistent typography/spacing across all pages
- Pages: Home, About Us, Our Services, Home Visit Physiotherapy, Book an Appointment, Contact Us
- Karachi service areas appear only once, near bottom before footer
- Avoid: oversized decorative elements, excessive animations, fake reviews, non-functional buttons

## Decisions, constraints & rationale

- Framework: vite-react with Tailwind CSS, Lucide React icons, `@/` path alias
- No backend available; appointment form uses WhatsApp deep-link with pre-filled professional message containing entered details
- No fake booking confirmation shown
- Contact details are fixed: phone/WhatsApp 03272721048, email kineviora@gmail.com, location Karachi Pakistan
- Do not invent qualifications, certifications, prices, testimonials, physical addresses, or additional contact info
- Social media links included
- SEO: page titles, meta descriptions, alt text, structured headings, search-friendly URLs targeting Karachi physiotherapy terms
- Build, type checks, and lint pass; unused icon imports cleaned up

## Open questions & assumptions

- Photography placeholders need replacement with genuine professional physiotherapy images when available
- Social media profile URLs were not specified by user — may need confirmation
- "Designated location" for in-clinic appointments mentioned but no physical address provided; currently referenced generically
- Logo asset is treated as final and must not be modified