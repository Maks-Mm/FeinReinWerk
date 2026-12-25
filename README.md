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
    frontend/         Eigenständiges Next.js-Frontend
    frontend/src/app/ Seiten für den statischen Export
    frontend/src/components/ UI-Komponenten
    frontend/src/content/ Firmenname, Texte und Leistungen
    backend/          Separater Backend-Bereich

Frontend-Befehle über das Projekt-Root:

    npm run dev
    npm run build

Oder direkt im Frontend:

    cd frontend
    npm run dev

## GitHub Pages
- Unter **Settings → Pages → Build and deployment → Source** **GitHub Actions** auswählen.
- Der Workflow `.github/workflows/deploy.yml` erstellt bei Pushes auf `main` den statischen Export und veröffentlicht ihn.
- Der Workflow verwendet `/FeinReinWerk` als `basePath`. Bei einer Umbenennung des Repositorys muss `NEXT_PUBLIC_BASE_PATH` in der Workflow-Datei angepasst werden.
- GitHub Pages führt keine API-Routen aus. Das Kontaktformular kann dort keine Anfragen versenden; dafür ist ein externer Formularanbieter oder ein Backend erforderlich.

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