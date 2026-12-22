# FeinReinWerk
a professional page for clenaing service in DACH
# FeinReinWerk

Website für Industrie- und Gewerbereinigung (B2B, DACH). Seitentexte auf Englisch.

## Stack
Next.js (App Router), React, TypeScript, Tailwind CSS, Zod, Resend (E-Mail). Keine Datenbank.

## Start
    npm install
    cp .env.example .env.local
    npm run dev

Ohne Resend-Werte meldet das Formular, dass nicht gesendet wurde.

## Struktur
    src/app/          Seiten und API-Route /api/contact
    src/components/   Kontaktformular
    src/content/      Firmenname, Texte, Leistungen (hier ändern)

## Vor der Veröffentlichung
- Name prüfen (Marken, Firmenregister, Domains)
- Impressum und Datenschutzerklärung ausfüllen
- Spam-Schutz bzw. Rate-Limit für das Formular ergänzen

## Roadmap
1. Website
2. Lead-Management / CRM
3. Angebote als PDF
4. Kundenportal
5. Einsatzplanung und Reinigungsprotokolle