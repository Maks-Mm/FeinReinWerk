<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>FeinReinWerk Backend README</title>
<style>
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif; line-height: 1.6; max-width: 900px; margin: 40px auto; padding: 0 20px; color: #1a1a1a; }
h1 { border-bottom: 2px solid #0f172a; padding-bottom: 8px; }
h2 { margin-top: 2.2em; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
h3 { margin-top: 1.6em; }
code { background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-size: 0.92em; }
pre { background: #0f172a; color: #e2e8f0; padding: 16px; border-radius: 8px; overflow-x: auto; font-size: 0.88em; }
table { border-collapse: collapse; width: 100%; margin: 1em 0; }
th, td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }
th { background: #f8fafc; }
ul, ol { padding-left: 1.4em; }
.badge { display: inline-block; background: #0f172a; color: white; padding: 2px 10px; border-radius: 999px; font-size: 0.8em; margin-right: 6px; }
</style>
</head>
<body>

<h1>FeinReinWerk Backend</h1>

<p>
  <span class="badge">Node.js</span>
  <span class="badge">TypeScript</span>
  <span class="badge">Fastify</span>
  <span class="badge">PostgreSQL</span>
  <span class="badge">Prisma</span>
  <span class="badge">Modular Monolith</span>
</p>

<p>
Das Backend von <strong>FeinReinWerk</strong> ist die Grundlage für ein späteres internes Betriebssystem eines professionellen Gewerbe- und Industriereinigungsunternehmens.
</p>

<p>
Die öffentliche Website dient als Kundenschnittstelle. Das Backend verwaltet schrittweise Kunden, Standorte, Anfragen, Angebote, Verträge, Reinigungsaufträge und später Mitarbeiter sowie die Einsatzplanung.
</p>

<blockquote>
  <strong>Architekturentscheidung:</strong> Wir bauen zunächst einen <strong>modularen Monolithen</strong>, keine Microservice-Architektur. Das reduziert die Komplexität in der Anfangsphase und lässt trotzdem eine spätere Erweiterung zu.
</blockquote>

<hr>

<h2>1. Ausgangslage</h2>

<ul>
  <li><strong>Projekt:</strong> FeinReinWerk</li>
  <li><strong>Repository:</strong> <a href="https://github.com/Maks-Mm/FeinReinWerk">Maks-Mm/FeinReinWerk</a></li>
  <li>Frontend ist bereits vorhanden und wird nicht neu geschrieben.</li>
  <li>Das Backend wird als eigenständige, sauber abgegrenzte Anwendung entwickelt und über eine dokumentierte API angebunden.</li>
</ul>

<hr>

<h2>2. Tech-Stack</h2>

<table>
  <thead>
    <tr>
      <th>Komponente</th>
      <th>Technologie</th>
      <th>Zweck</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>HTTP-Server &amp; API</td>
      <td>Node.js + TypeScript + Fastify</td>
      <td>REST API, modularer Monolith</td>
    </tr>
    <tr>
      <td>Datenbank</td>
      <td>PostgreSQL</td>
      <td>Relationale Speicherung aller Geschäftsdaten</td>
    </tr>
    <tr>
      <td>ORM</td>
      <td>Prisma</td>
      <td>Datenbankzugriff &amp; Migrationen</td>
    </tr>
    <tr>
      <td>Validierung</td>
      <td>Zod</td>
      <td>Request- und Datenvalidierung</td>
    </tr>
    <tr>
      <td>Authentifizierung</td>
      <td>JWT / Session</td>
      <td>Mitarbeiter- und Admin-Auth (später)</td>
    </tr>
    <tr>
      <td>API-Dokumentation</td>
      <td>Swagger / OpenAPI</td>
      <td>Automatische API-Docs</td>
    </tr>
    <tr>
      <td>E-Mail</td>
      <td>Resend</td>
      <td>Benachrichtigungen</td>
    </tr>
    <tr>
      <td>Container</td>
      <td>Docker</td>
      <td>Lokale Entwicklungsumgebung</td>
    </tr>
  </tbody>
</table>

<h3>Warum Fastify (statt Next.js API Routes)?</h3>

<p>Öffentliche Website und Geschäftslogik werden bewusst getrennt:</p>

<ul>
  <li><strong>Frontend</strong> → Präsentation und Kundenschnittstelle</li>
  <li><strong>Backend</strong> → Geschäftsprozesse, Validierung und Berechtigungen</li>
  <li><strong>Datenbank</strong> → Zentrale Speicherung aller Geschäftsdaten</li>
  <li><strong>API</strong> → Kommunikation zwischen Frontend und Backend</li>
</ul>

<p>Fastify ist leichtgewichtig und eignet sich hervorragend für eine modulare Node.js-Anwendung. NestJS wäre möglich, bringt für die erste Ausbaustufe aber mehr Framework-Struktur mit als nötig.</p>

<hr>

<h2>3. Langfristiges Ziel: Internes Managementsystem</h2>

<p>Langfristig bestehen sieben zentrale Module:</p>

<table>
  <thead>
    <tr>
      <th>Modul</th>
      <th>Aufgabe</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>CRM</strong></td>
      <td>Unternehmen, Ansprechpartner und Kundenhistorie</td>
    </tr>
    <tr>
      <td><strong>Lead Management</strong></td>
      <td>Neue Anfragen, Akquise und Status</td>
    </tr>
    <tr>
      <td><strong>Offers</strong></td>
      <td>Angebote, Preise und Kalkulation</td>
    </tr>
    <tr>
      <td><strong>Properties</strong></td>
      <td>Gebäude, Hallen und Kundenstandorte</td>
    </tr>
    <tr>
      <td><strong>Work Orders</strong></td>
      <td>Konkrete Reinigungsaufträge</td>
    </tr>
    <tr>
      <td><strong>Employees</strong></td>
      <td>Mitarbeiter und Qualifikationen</td>
    </tr>
    <tr>
      <td><strong>Scheduling</strong></td>
      <td>Schichten, Termine und Einsatzplanung</td>
    </tr>
  </tbody>
</table>

<p><strong>Analytics</strong> kommt später auf Basis der tatsächlich gespeicherten Geschäftsdaten hinzu.</p>

<p>Diese Module werden <strong>nicht</strong> alle gleichzeitig entwickelt. Sie definieren die langfristige Architektur.</p>

<hr>

<h2>4. Erster Backend-Workflow (Lead Management)</h2>

<p>Der erste Meilenstein ist kein komplexes Admin-Dashboard, sondern ein vollständig funktionierender Geschäftsvorgang:</p>

<ol>
  <li>Ein Unternehmen stellt über die Website eine Reinigungsanfrage.</li>
  <li><code>POST /api/v1/leads</code> nimmt die Anfrage entgegen.</li>
  <li>Zod validiert die Eingabedaten.</li>
  <li>Bei ungültigen Daten → <code>400 Validation Error</code>.</li>
  <li>Bei gültigen Daten wird ein Lead in PostgreSQL angelegt (Status: <code>NEW</code>).</li>
  <li>Eine E-Mail-Benachrichtigung wird versendet.</li>
  <li>Antwort: <code>201 Created</code>.</li>
  <li>Der Lead steht im CRM zur Weiterbearbeitung bereit.</li>
</ol>

<p><strong>Gespeicherte Daten (Beispiel):</strong></p>
<ul>
  <li>Unternehmensname</li>
  <li>Ansprechpartner</li>
  <li>E-Mail und Telefonnummer</li>
  <li>Standort</li>
  <li>Gewünschte Dienstleistung</li>
  <li>Geschätzte Fläche</li>
  <li>Reinigungshäufigkeit</li>
  <li>Beschreibung</li>
  <li>Eingangsdatum</li>
  <li>Lead-Status</li>
</ul>

<p>Spätere Status-Übergänge: <code>NEW</code> → <code>CONTACTED</code> → <code>QUALIFIED</code> → <code>QUOTATION_SENT</code> → <code>WON</code> / <code>LOST</code>.</p>

<hr>

<h2>5. Ordnerstruktur</h2>

<pre>
backend/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
│
├── src/
│   ├── server.ts
│   ├── app.ts
│   │
│   ├── config/
│   │   ├── env.ts
│   │   └── database.ts
│   │
│   ├── plugins/
│   │   ├── cors.ts
│   │   ├── rate-limit.ts
│   │   └── swagger.ts
│   │
│   ├── modules/
│   │   ├── leads/
│   │   │   ├── lead.routes.ts
│   │   │   ├── lead.controller.ts
│   │   │   ├── lead.service.ts
│   │   │   ├── lead.repository.ts
│   │   │   ├── lead.schema.ts
│   │   │   └── lead.types.ts
│   │   ├── companies/
│   │   ├── contacts/
│   │   ├── properties/
│   │   ├── services/
│   │   ├── quotes/
│   │   ├── work-orders/
│   │   ├── employees/
│   │   └── auth/
│   │
│   ├── integrations/
│   │   └── email/
│   │       ├── email.service.ts
│   │       └── templates/
│   │
│   ├── shared/
│   │   ├── errors/
│   │   ├── middleware/
│   │   ├── types/
│   │   └── utils/
│   │
│   └── infrastructure/
│       ├── logger/
│       └── storage/
│
├── tests/
│   ├── integration/
│   └── unit/
│
├── .env.example
├── .gitignore
├── Dockerfile
├── package.json
├── tsconfig.json
└── README.md
</pre>

<p><strong>Verantwortlichkeiten pro Modul:</strong></p>
<ul>
  <li><code>routes</code> – HTTP-Routen und Registrierung</li>
  <li><code>controller</code> – Verarbeitung der HTTP-Anfragen</li>
  <li><code>service</code> – Geschäftslogik</li>
  <li><code>repository</code> – Datenbankoperationen</li>
  <li><code>schema</code> – Validierung (Zod)</li>
  <li><code>types</code> – modulbezogene Typen</li>
</ul>

<hr>

<h2>6. Datenbankarchitektur</h2>

<p>PostgreSQL mit folgenden Kern-Entitäten (erste und spätere Ausbaustufe):</p>

<table>
  <thead>
    <tr>
      <th>Tabelle</th>
      <th>Wichtige Felder</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>companies</code></td>
      <td>id, name, industry, tax_id, created_at</td>
    </tr>
    <tr>
      <td><code>contacts</code></td>
      <td>id, company_id, name, email, phone, position</td>
    </tr>
    <tr>
      <td><code>properties</code></td>
      <td>id, company_id, address, city, postal_code, area_sqm</td>
    </tr>
    <tr>
      <td><code>leads</code></td>
      <td>id, company_id, contact_id, property_id, service_type, status, source</td>
    </tr>
    <tr>
      <td><code>quotes</code></td>
      <td>id, lead_id, total_amount, valid_until, status</td>
    </tr>
    <tr>
      <td><code>work_orders</code></td>
      <td>id, property_id, quote_id, scheduled_at, status</td>
    </tr>
    <tr>
      <td><code>employees</code></td>
      <td>id, name, email, role, employment_status</td>
    </tr>
    <tr>
      <td><code>cleaning_logs</code></td>
      <td>id, work_order_id, employee_id, completed_at, notes</td>
    </tr>
  </tbody>
</table>

<p>Wichtig: Klare Trennung zwischen Unternehmen, Ansprechpartnern und Standorten. Ein Unternehmen kann mehrere Ansprechpartner und mehrere Gebäude besitzen. Spätere Erweiterungen (Verträge, Rechnungen, Arbeitszeiten, wiederkehrende Reinigungspläne) sind damit möglich.</p>

<hr>

<h2>7. API-Design</h2>

<p>Die API ist von Anfang an versioniert (<code>/api/v1/...</code>).</p>

<table>
  <thead>
    <tr>
      <th>Methode</th>
      <th>Endpoint</th>
      <th>Funktion</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>POST</td>
      <td><code>/api/v1/leads</code></td>
      <td>Neue Anfrage erstellen</td>
    </tr>
    <tr>
      <td>GET</td>
      <td><code>/api/v1/leads</code></td>
      <td>Leads abrufen (intern)</td>
    </tr>
    <tr>
      <td>GET</td>
      <td><code>/api/v1/leads/:id</code></td>
      <td>Lead-Details</td>
    </tr>
    <tr>
      <td>PATCH</td>
      <td><code>/api/v1/leads/:id</code></td>
      <td>Lead aktualisieren</td>
    </tr>
    <tr>
      <td>POST</td>
      <td><code>/api/v1/companies</code></td>
      <td>Unternehmen erstellen</td>
    </tr>
    <tr>
      <td>GET</td>
      <td><code>/api/v1/companies</code></td>
      <td>Unternehmen abrufen</td>
    </tr>
    <tr>
      <td>POST</td>
      <td><code>/api/v1/properties</code></td>
      <td>Standort erstellen</td>
    </tr>
    <tr>
      <td>POST</td>
      <td><code>/api/v1/quotes</code></td>
      <td>Angebot erstellen</td>
    </tr>
    <tr>
      <td>GET</td>
      <td><code>/api/v1/health</code></td>
      <td>Serverstatus</td>
    </tr>
  </tbody>
</table>

<p>Öffentliche und interne Endpunkte haben unterschiedliche Berechtigungen. Ein Website-Besucher darf einen Lead erstellen, aber nicht die gesamte Lead-Datenbank abrufen.</p>

<hr>

<h2>8. Entwicklungsphasen</h2>

<h3>Phase 1 – Backend Foundation</h3>
<ul>
  <li>Fastify Server + TypeScript-Konfiguration</li>
  <li>PostgreSQL + Prisma ORM</li>
  <li>Environment Validation</li>
  <li>Health Endpoint</li>
  <li>Zentrale Fehlerbehandlung</li>
  <li>Swagger / OpenAPI</li>
</ul>
<p><strong>Ergebnis:</strong> Lauffähiges Backend mit Datenbankverbindung.</p>

<h3>Phase 2 – Lead Management</h3>
<ul>
  <li>Lead-Modul</li>
  <li>Kontaktformular-Integration</li>
  <li>Datenvalidierung + Speicherung</li>
  <li>E-Mail-Benachrichtigungen</li>
  <li>Lead-Status und Änderungsverfolgung</li>
</ul>
<p><strong>Ergebnis:</strong> Website-Anfragen werden zu verwaltbaren Geschäftsdaten.</p>

<h3>Phase 3 – CRM und Angebotsmanagement</h3>
<ul>
  <li>Unternehmen und Kontakte</li>
  <li>Kundenstandorte</li>
  <li>Reinigungsleistungen und Preispositionen</li>
  <li>Angebotsverwaltung + PDF-Angebote</li>
  <li>Admin-Authentifizierung</li>
</ul>
<p><strong>Ergebnis:</strong> Kunden und Aufträge können intern verwaltet werden.</p>

<h3>Phase 4 – Operations Management</h3>
<ul>
  <li>Mitarbeiterverwaltung</li>
  <li>Einsatzplanung</li>
  <li>Wiederkehrende Reinigungsaufträge</li>
  <li>Digitale Reinigungsprotokolle</li>
  <li>Zeiterfassung + Reporting</li>
</ul>
<p><strong>Ergebnis:</strong> Das Backend wird zum operativen Managementsystem.</p>

<hr>

<h2>9. Sicherheit und Datenschutz</h2>

<ul>
  <li>Zod-Validierung aller externen Eingaben</li>
  <li>Rate Limiting für öffentliche Endpunkte</li>
  <li>CORS mit expliziter Frontend-Origin-Allowlist</li>
  <li>Keine Secrets im Repository</li>
  <li>Authentifizierung + rollenbasierte Berechtigungen für interne Endpunkte</li>
  <li>Sichere Speicherung personenbezogener Daten</li>
  <li>Datenlöschung und Aufbewahrungsfristen nach DSGVO</li>
  <li>Datenbank-Backups und strukturierte Server-Logs</li>
</ul>

<p>Für die erste Version reicht später eine Aufteilung in <code>ADMIN</code>, <code>MANAGER</code> und <code>EMPLOYEE</code>.</p>

<hr>

<h2>10. Implementierungsreihenfolge (Phase 1 + 2)</h2>

<table>
  <thead>
    <tr>
      <th>Schritt</th>
      <th>Aufgabe</th>
      <th>Ergebnis</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>package.json und Dependencies</td><td>Projektbasis</td></tr>
    <tr><td>2</td><td>TypeScript und Fastify</td><td>API-Server</td></tr>
    <tr><td>3</td><td>PostgreSQL und Prisma</td><td>Datenbank</td></tr>
    <tr><td>4</td><td>Config und Environment Validation</td><td>Konfiguration</td></tr>
    <tr><td>5</td><td>Health Check</td><td>Erster API-Endpunkt</td></tr>
    <tr><td>6</td><td>Lead Schema und Model</td><td>Datenstruktur</td></tr>
    <tr><td>7</td><td>Lead Repository und Service</td><td>Geschäftslogik</td></tr>
    <tr><td>8</td><td>Lead Controller und Routes</td><td>REST API</td></tr>
    <tr><td>9</td><td>Resend Integration</td><td>E-Mail</td></tr>
    <tr><td>10</td><td>Frontend-Anbindung</td><td>End-to-End-Workflow</td></tr>
  </tbody>
</table>

<hr>

<h2>11. Definition of Done – Phase 1</h2>

<ul>
  <li>Backend startet lokal mit <code>npm run dev</code></li>
  <li>Fastify läuft auf einem definierten Port</li>
  <li>PostgreSQL-Verbindung funktioniert</li>
  <li>Prisma kann die Datenbank erreichen</li>
  <li>Migrationen funktionieren</li>
  <li>Environment Variables werden validiert</li>
  <li><code>GET /api/v1/health</code> liefert HTTP 200</li>
  <li>Swagger-Dokumentation ist erreichbar</li>
  <li>Fehler werden zentral verarbeitet</li>
  <li>Integrationstests laufen erfolgreich</li>
</ul>

<hr>

<h2>12. Architekturprinzipien</h2>

<pre>
Frontend          →  Next.js · React · TypeScript · Tailwind
Backend           →  Node.js · Fastify · TypeScript
Database          →  PostgreSQL · Prisma
Integrations      →  Resend · später CRM und PDF
</pre>

<ul>
  <li>Modularer Monolith</li>
  <li>API-first</li>
  <li>Domain-driven Module</li>
  <li>Type-safe</li>
  <li>Testable</li>
  <li>Erweiterbar</li>
</ul>

<blockquote>
  <strong>Wichtig:</strong> Wir versuchen nicht, direkt ein vollständiges ERP- oder CRM-System zu bauen. Zuerst muss die Kernfunktion zuverlässig arbeiten: Anfrage entgegennehmen, speichern, bearbeiten und in einen Kundenauftrag überführen. Danach entwickeln wir die weiteren Module anhand der tatsächlichen Geschäftsprozesse von FeinReinWerk.
</blockquote>

<hr>

<p><em>Stand: Dezember 2025 – Grundlage für den Backend-Aufbau von FeinReinWerk.</em></p>

</body>
</html>