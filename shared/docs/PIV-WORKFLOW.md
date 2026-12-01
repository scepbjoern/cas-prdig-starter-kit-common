# PIV für die Prototyp-Planung und Realisierung

Prototyping hilft, eine fachliche Lösung zu verstehen und zu demonstrieren. Studierende steuern Ziele, Anforderungen, relevante Testszenarien und Abnahme. Agents planen technische Einzelheiten, implementieren und führen Tests aus. Code lesen ist keine Voraussetzung.

## Modellwahl vor dem Rollenchat

Die [Modellrichtlinie](MODEL-POLICY.md) ordnet Planung, Reviews und Umsetzung passenden Modellen und Denkstufen zu. Wählt vor dem jeweiligen Rollenchat die passende Einstellung. Astra beziehungsweise verfügbares Carbon sind für unabhängige PRD-/Architekturreviews bevorzugt; Luna ist eine sparsame Codex-Alternative für klar abgegrenzte Implementierung. Der Implementierer validiert weiterhin selbst. Ein Skill-Wechsel stellt das Modell nicht automatisch um; ein Modellwechsel erzeugt keinen unabhängigen Kontext.

## Drei Ebenen

| Ebene | Führende Unterlagen | Verantwortung |
| --- | --- | --- |
| Solution | Prototype Brief, Solution Architecture, Interface/Data Contracts, E2E-Szenarien, gemeinsame Startkonfiguration | Ganze Gruppe, mit benannter Koordination |
| System | Ein fortgeschriebenes PRD, System Architecture, bei GUI ein Design Brief | Eine oder mehrere Personen |
| Feature | Feature Plan, führendes GitHub Issue, Testnachweise | Eine klar verantwortliche Person |

Systeme sind Anwendungen oder Mocks. Technische Komponenten liegen innerhalb eines Systems. Ein persönlicher Verantwortungsbereich wird durch Features abgegrenzt; er ist kein zusätzliches Pflichtartefakt. Ein Epic ist ebenfalls keine obligatorische Kategorie.

## Fachlich planen und Zwischenstände sichern

Für fachliche Klärung gilt [Planung im Dialog](PLANNING-DIALOGUE.md): eigene Vorstellungen zuerst, Fortschritt und offene Punkte sichtbar, Speicherung auf Auftrag. Die Studierenden veranlassen das Sichern vor Pausen oder Chatwechseln. Prototype Brief und Solution Architecture können im gleichen E2E-Planungschat entstehen; unabhängige Reviews und getrennte Feature-Kontexte bleiben bestehen.

## Von vorhandenen Ergebnissen ausgehen

Im E2E-Projekt beginnt init-project, anschliessend define-prototype beim bestehenden Bericht, Soll-Konzept und den Datenunterlagen. Die Gruppe entscheidet im Dialog, was unverändert, vereinfacht, gemockt, technisch ersetzt, ergänzt oder begründet ausgelassen wird. Normalfall ist der ganze E2E-Prozess. Der Agent entscheidet die Auswahl nicht vorweg.

Der Prototype Brief beschreibt ausschliesslich den tatsächlich zu bauenden Prototyp und seine übergreifenden Szenarien. Ein separater Abweichungsnachweis dient dem Bericht und der Beurteilung; er wird nicht an jeden späteren Arbeitsagenten mitgegeben.

plan-solution-architecture konkretisiert Systeme, Datenflüsse, Verträge, Verantwortlichkeiten, feste Ports, gemeinsame Testdaten und bereits in der ersten Fassung den gemeinsamen Start der ganzen Solution für die E2E-Szenarien. Der E2E-Planungsagent führt solution.json anhand der später tatsächlich eingerichteten Systeme nach; die Gruppe bringt diese Rückmeldung in den Planungschat. Ein unabhängiger review-architecture prüft diese Grundlage in einem frischen Kontext. Der Autor bearbeitet die Befunde mit integrate-architecture-review.

## System planen

init-project prüft den realen Zugriff auf das E2E-Projekt und dessen Quellen. Pro System entsteht eine gemeinsame Planung; bei mehreren beteiligten Personen führt eine Person den Dialog und stimmt die Ergebnisse mit den anderen ab. create-prd klärt die Planungstiefe: nur MVP, MVP detailliert mit weiteren Stufen grob oder standardmässig den gesamten bestätigten Prototypumfang detailliert. Früh vollständig planen, den tatsächlichen Umsetzungsumfang erst später auswählen. Danach folgen unabhängiger PRD-Review und Integration im Autorenchat. Bei GUI ergänzt define-system-design die Gestaltungsgrundsätze; anschliessend konkretisiert plan-system-architecture die technische Realisierung. Die Architektur enthält einen verständlichen Überblick und technische Details für Agents. Es folgen unabhängiger Architekturreview und Integration, bevor Features aufgeteilt werden. Neue Design-Erkenntnisse gezielt ins PRD zurückführen; vorhandene aktuelle Ergebnisse nicht nochmals erstellen.

PRD und Architektur werden unabhängig vom Erstellungsdialog geprüft. review-prd / review-architecture liefern Befunde; die Autoren integrieren sie mit den passenden integrate-Skills. Es braucht keine vollständige Wiederholung nach rein redaktionellen Änderungen.

slice-features bleibt im bisherigen System-Planungschat und leitet fachlich prüfbare Features, Eigentümer, Abhängigkeiten und Ausbaustufen ab. Die Menschen lesen die verlinkten Issues und wählen den Bauweg. Issues halten den Arbeitsstatus, das PRD die Anforderungen. bootstrap-system baut erst danach eine passende minimale Anwendung aus dem empfohlenen Profil oder einem begründeten Alternativstack auf. Datenbank und Authentifizierung sind optional.

## Schneller Bau nach der Featureaufteilung

Nach PRD, Design soweit nötig, bestätigter Systemarchitektur und slice-features kann ein neuer Implementierungschat im System-Repository mit @build-system den ausgewählten Umfang zusammenhängend bauen. Der Skill nutzt bootstrap-system nur bei fehlendem Fundament; kein zusätzlicher langer Übergabeprompt nötig. Er liest diese Dokumente, relevante E2E-Verträge und die gewählten Features; einzelne Feature Plans sind für diesen Weg nicht erforderlich. Kleine offene Details als sichtbare Annahmen behandeln, bestätigte Schnittstellen und fachliche Kernregeln einhalten. Menschen erproben das Ergebnis; Erkenntnisse und nötige Änderungen im System-Planungschat in die führenden Dokumente zurückführen.

Auch normale Anwendungen dürfen den ausgewählten Umfang mit build-system zusammenhängend bauen. Ein ausdrücklich begrenzter Bauversuch bleibt auf eigenem Versuchsbranch, bei Parallelität in eigenem Worktree. Nach passenden Tests und fachlicher Prüfung kann sein Code bewusst übernommen werden; kein obligatorischer Neubau über einzelne Feature Plans. Offene Nachweise und spätere Ausbaustufen bleiben sichtbar. Kleine Korrekturen gezielt beauftragen, grössere/unklare Erweiterungen bei Bedarf über den Feature-Weg planen. Fehlende Partner später im echten Verbund prüfen.

Für Mocks ist der Gesamtbau der Normalfall: Im System-Repository den vereinbarten Mockumfang auf einmal implementieren, Code behalten und durch konkrete Änderungsaufträge verbessern. Keine Pflicht zu einer plan-feature-/implement-feature-Schleife für jedes einzelne Feature. Planung und Implementierung bleiben getrennte Kontexte. Der Implementierer prüft Start, fachliche Szenarien und Verträge; Menschen nehmen fachlich ab. Ein schneller Mock ist ein regulärer Teil der Solution und benötigt passende Integrationsnachweise. Status und Aufträge weiterhin nachvollziehbar in GitHub halten.

## Der Feature-PIV

1. Mensch und Planer A klären Ziel, Akzeptanzkriterien, relevante Szenarien, Testdaten und erwartete Ergebnisse. A verwendet prime und plan-feature.
2. Ein anderer Agent B übernimmt in einem frischen Kontext den gespeicherten Feature Plan. Er verwendet prime und implement-feature. Ein Skill-Wechsel allein ist kein Kontextwechsel.
3. B führt mit validate-feature die vereinbarten Checks aus, behebt Fehler und testet erneut. Implementierung und Validierung gehören in denselben Arbeitskontext. Es gibt keine obligatorischen Task-Stopps, kein Pflichtreview jedes Feature Plans und keinen separaten Validator C.
4. document und commit sichern passende Hinweise, Testnachweise und eigene Änderungen samt geprüftem Push auf den vorgesehenen GitHub-Branch. Der Status lautet Abnahme ausstehend.
5. Die verantwortliche Person spielt das Ergebnis aus Anwendersicht durch und entscheidet über Annahme oder Nacharbeit. Automatische Tests dürfen diese Entscheidung nicht vorwegnehmen.
6. Der Koordinationsagent integriert mit integrate-feature und prüft den zusammengeführten Stand. Verändertes Verhalten braucht eine erneute fachliche Abnahme.

Für systemübergreifende Abnahmen kann schon vorher eine gemeinsame Testumgebung mit den Kandidatenständen aufgebaut werden. Technisch integriert und fachlich abgenommen sind verschiedene Zustände.

## Tests gemeinsam fachlich steuern

Akzeptanzkriterien allein garantieren keine relevanten Tests. Besprecht konkrete Szenarien: Ausgangsdaten, Aktionen, erwartete Ergebnisse und wichtige Fehlerfälle. Feature-GUI-Tests gehören beim Feature-Weg in den Feature Plan, beim Gesamtbau ins PRD oder die zugehörigen Prüfnachweise; featureübergreifende Systemtests ins PRD; systemübergreifende E2E-Szenarien ins E2E-Projekt.

Agents wählen geeignete Prüfmittel, etwa automatisierte Schnittstellentests, Playwright und ergänzend Computer Use für visuelle, explorative oder systemübergreifende Abläufe. Sie dokumentieren tatsächliche Ausführung und Grenzen. Studierende müssen nicht jeden technischen Einzeltest manuell wiederholen.

## Koordinieren und abschliessen

Der bisherige System-Planungschat übernimmt auch die Koordination und kann über mehrere Durchläufe bestehen bleiben; ein zusätzlicher Chat dafür ist nicht erforderlich. Er kennt nächste Schritte und organisiert Übergaben. Die gemeinsame Wahrheit liegt in Dateien, Issues, Kommentaren und festgehaltenen Entscheidungen, nicht nur im Chat.
prime liest bei Start, Wiederaufnahme und vor Integration die benötigten aktuellen System- und E2E-Quellen. Vertragsdiskussionen sind noch keine freigegebene Vertragsänderung.

Agents dürfen passende Folge-Skills innerhalb des vereinbarten Auftrags selbst auswählen. Grössere Ziele können mehrere unabhängige Features umfassen; Planung und Implementierung bleiben getrennt. Ein autonom erreichter technischer Zielzustand bedeutet noch keine menschliche Abnahme.

Parallele Arbeit verwendet getrennte Branches/Worktrees und getrennte lokale Testports. Die Integration in den gemeinsamen Zielbranch erfolgt nacheinander. Pull Requests sind freiwillig, insbesondere bei mehreren Personen im selben Repo.

Im bestehenden E2E-Planungschat umfasst @validate-e2e die Vorbereitung aus vorhandenen Systemständen, den tatsächlichen gemeinsamen Start und die fachliche Verbundprüfung. Nach lokalem Erfolg dieselbe geprüfte Kombination idealerweise auf allen Gruppencomputern erproben; fehlende Geräteprüfungen offen nennen. Für Vorführung und Gruppenabnahme stellt der E2E-Agent passende ausführbare Starter für Windows und macOS mit je einem Startaufruf, den benötigten URLs und einem klaren Stoppweg bereit; ein gemeinsamer Kern ist möglich. finish-release im E2E-Chat hält die geprüften System-Commits, Vertragsrevisionen, Testdaten und Abnahmen fest. Kein zusätzlicher Pflichtaufruf in bereits vollständig abgeschlossenen Systemen; nur fehlende Systemabschlussarbeiten gezielt zurückgeben. Ein gemeinsamer Milestone-Name ist hilfreich, ersetzt aber keinen Nachweis kompatibler Stände.

## Werkzeuge und Nachweise

Codex/ChatGPT Desktop ist der Kursstandard, Antigravity eine fakultative Option. Beide arbeiten mit denselben gespeicherten Quellen; die Übergabe nennt Auftrag, Revisionen, Prüfstand und offene Entscheidungen. Die konkrete Antigravity-Einrichtung und der kompatible Chat-Export werden separat bereitgestellt.
Markdown kann mit MarkText gelesen und von Hand ergänzt werden. Danach betroffene Anforderungen, Architektur oder Pläne konsistent aktualisieren lassen. VS Code gehört nicht zur erforderlichen Werkzeugausstattung.

Die Aufgabenstellung auf Moodle bleibt für Abgaben und Beurteilung verbindlich. Dieses Dokument erläutert das Vorgehen und schafft keine zusätzlichen Fristen.

Inspiration: [Cole Medins Skills](https://github.com/coleam00/skills). Der Kurs ergänzt den dortigen Ablauf um die gruppenweite Solution-Ebene und eine ausdrücklich menschliche fachliche Abnahme.

## Zuständigkeitsgrenzen

Der E2E-Planungschat verantwortet Prototype Brief, Solution Architecture, gemeinsame Verträge, E2E-Szenarien, Startkonfiguration und Übergaben. Das Vorbereiten einer Integrationsumgebung aus vorhandenen gebauten Systemen gemäss deren Anleitungen gehört dazu; es ist keine neue Systemplanung oder Systemimplementierung. Er darf Systemunterlagen lesen und ihre Auswirkungen koordinieren, übernimmt aber weder Systeminitialisierung noch System-PRD, Design, interne Systemarchitektur oder Systemimplementierung. Das gilt auch bei «Mach direkt das System/PRD weiter»: Übergabe an den zugehörigen System-Planungschat vorbereiten, dort fortfahren lassen. Ein Repository- oder Skillwechsel im selben Chat ersetzt die Rollentrennung nicht.

Die Übergabe nennt Systemname/ID, Verantwortung, Zielrepository und erreichbare gespeicherte E2E-Quellen. Einen vorhandenen passenden System-Planungschat weiterverwenden, sonst einen neuen Chat im bestehenden übergeordneten Codex-Projekt mit getrennten Repo-Unterordnern beginnen. Keine Pflicht zu separaten Codex-Projekten oder konkurrierenden PRDs. Beim System-Einstieg bekannte Chatrolle und tatsächliches Zielrepository prüfen; keine technische Erkennung unbekannter fremder Chathistorie behaupten. Normale frische Systemchats benötigen keine zusätzliche Bestätigung dieser Rollenregel.

## Moodle-Orientierung an fachlichen Übergängen

Nach einem abgeschlossenen fachlichen Schritt kurz Ergebnis und tatsächlichen Status, nötige menschliche Prüfung/Entscheidung, das nächste verlinkte Moodle-Kapitel mit Nummer/Titel und den richtigen Zielchat nennen. Die Studierenden lesen das Kapitel vor dem nächsten Schritt. Nutze die zentrale Kapitelzuordnung unten und passe sie an Ergebnis, E2E-/Systemrolle und bereits erledigte Arbeit an. Bei fehlenden Voraussetzungen zuerst die konkrete Klärung nennen. Tatsächliche Zustimmung nicht erneut verlangen; lokale Abnahme und offener Verbundnachweis getrennt ausweisen.

Bei einem Zuständigkeitswechsel endet der Auftrag mit der Übergabe: keine automatische Fortsetzung in fremder Rolle anbieten. Unabhängige Reviewer ändern die geprüften Dokumente nicht selbst. Fachliche Änderungen gehen zum zuständigen Planungschat; konkrete Implementierungsfehler dürfen innerhalb des laufenden Auftrags korrigiert werden. Automatische Hilfsskills innerhalb derselben Rolle bleiben erlaubt. Kein Navigationsblock nach jedem Turn, Zwischenstand, Commit, prime oder document; keine starren Antwortschablonen oder künstlichen Pflichtstopps.

Bei Update-Skills den tatsächlich betroffenen Schritt wählen: wesentliche Planänderung gezielt reviewen, sonst in die bestehende Planung/Umsetzung zurück. Nicht automatisch die ganze Kapitelabfolge wiederholen. Kapitel 9.5 zu Chatnachweisen bei Kontextwechseln passend erwähnen; Exporte nicht selbst ungefragt veröffentlichen.

### Kapitelzuordnung

| Ausgangspunkt | Nächster menschlicher Schritt und Moodle-Verweis | Zielchat / anschliessender Skill |
|---|---|---|
| init-project, E2E neu eingerichtet | Zugriff/Einladungen gemäss [9.2](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#e2e-einrichten) erledigen; [1](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#drei-ebenen), dann [2](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#prototype-brief) lesen, einschliesslich 9.4/9.5 | Derselbe E2E-Planungschat; define-prototype. Beitritt zu bestehender Gruppe erzeugt keinen zweiten Brief. |
| define-prototype, Bauauftrag ausreichend geklärt | Prototype Brief und Abweichungsnachweis selbst lesen und abstimmen; danach [3](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#solution-architecture) lesen | Derselbe E2E-Planungschat; plan-solution-architecture |
| plan-solution-architecture, gespeicherte Arbeitsfassung | Dokumente gemäss 3.3 selbst lesen; [3.4](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#solution-architecture) beschreibt unabhängigen Review | Neuer E2E-Reviewchat; review-architecture, ohne Erstellungsdialog |
| review-architecture für Solution | Reviewbericht liegt vor; [3.5](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#solution-architecture) lesen | Zurück zum ursprünglichen E2E-Planungschat; integrate-architecture-review mit Berichtspfad |
| integrate-architecture-review für Solution | Zuerst Architektur/Verträge und Reviewbehandlung gemäss 3.5 lesen und fachlich bestätigen. Danach [4](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#system-prd) lesen; Einrichtung nach [9.3](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#system-einrichten) | Pro System neuer bzw. vorhandener zuständiger System-Planungschat im gleichen Codex-Projekt; System-init-project nur falls nötig, danach create-prd. Kein System-PRD im E2E-Chat. |
| init-project, System eingerichtet | [4.2](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#system-prd-erarbeiten) lesen | Derselbe System-Planungschat; create-prd aus richtigem System-Repository |
| create-prd, gespeichertes PRD | PRD selbst lesen; dann [4.3](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#system-prd-review) | Neuer System-Reviewchat; review-prd |
| review-prd | [4.4](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#system-prd-review-integrieren) | Zurück zum PRD-Autorenchat; integrate-prd-review mit Berichtspfad |
| integrate-prd-review | Überarbeitetes PRD und Reviewbehandlung lesen, fachliche Fragen klären und bestätigen; danach [4.5](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#system-gestaltung) und bei GUI [5](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#design-und-mocks) | Derselbe System-Planungschat; define-system-design bei GUI. Ohne GUI direkt 4.6/plan-system-architecture. |
| define-system-design | Design Brief selbst lesen; zurück zu [4.6](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#system-architektur-planen) | Derselbe System-Planungschat; plan-system-architecture |
| plan-system-architecture | Architektur speichern/lesen; [4.7](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#system-architektur-review) | Neuer unabhängiger System-Reviewchat; review-architecture |
| review-architecture für System | Review liegt vor; Integrationsschritt in [4.7](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#system-architektur-review) lesen | Zurück zum ursprünglichen System-Planungschat; integrate-architecture-review |
| integrate-architecture-review für System | Architektur und Reviewbehandlung lesen/bestätigen; E2E-Koordination über System-/Startangaben informieren; [6](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#features-zusammenarbeit) lesen | Derselbe System-Planungschat; slice-features. E2E-Koordination führt gemeinsame Angaben im E2E-Chat nach. |
| slice-features | Issues gemäss [6.3](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#features-zusammenarbeit-planen) selbst lesen; Bauweg gemäss [6.4](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#bauweg-waehlen) festlegen | Gesamtbau/vereinbarter Versuch: [6.5](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#schneller-bau), neuer Implementierungschat mit build-system. Regulärer Feature-Weg: [7.1](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#feature-umsetzung), plan-feature im bisherigen Planungschat. Nicht automatisch bauen. |
| plan-feature | Gespeicherten Plan und fachliche Kriterien bestätigen; Übergabe gemäss [7.1](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#feature-umsetzung) | Neuer Implementierungschat; implement-feature. Planer baut seinen Plan nicht selbst. |
| implement-feature / validate-feature | Ergebnis selbst ausprobieren und fachlich beurteilen gemäss [7.3](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#umsetzung-abnehmen); nicht nur technische Testergebnisse lesen | Konkrete Fehler zum Implementierer; geänderte Anforderungen/Planung zum System-Planungschat. Anschliessend koordinierte Integration. validate-feature ist kein zusätzlicher menschlicher Aufruf oder neuer Chat. |
| build-system | Ergebnis gemäss [6.6](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#bauversuch-auswerten) ausprobieren; Abnahme gemäss [7.3](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#umsetzung-abnehmen) | Geprüften Gesamtbau bewusst übernehmen und gezielt weiterführen nach [7.2](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#mock-umsetzung); für weitere grössere/unklare Erweiterungen bei Bedarf 7.1. Keine Pflicht zum Neubau. Fachliche Änderungen zum Planungschat. |
| Lokale Bestätigung / integrate-feature | Integrationsstand und gegebenenfalls erneute betroffene Abnahme prüfen; für gemeinsamen Prozess [8](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#gemeinsamer-stand) | System-Planungschat koordiniert weitere Features; E2E-Koordination erhält Systemstände/Startangaben/offene Vertragsfragen. Verbundprüfung sobald Partner bereit. Kein automatisch vorgezogener Release. |
| validate-e2e | Durchgängigen Ablauf fachlich als Gruppe beurteilen, idealerweise auf allen Gruppencomputern wiederholen; [8](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#gemeinsamer-stand), 8.3 Fehler / 8.4 selbst prüfen / 8.5 Abschluss | Bisheriger E2E-Planungschat: Kurzaufruf umfasst Vorbereitung und Prüfung. Fehlerauftrag mit verständlichem Titel, Befund-ID/Prüfnachweislink und Zielchat: Gesamtbau-Implementierer oder betroffener Feature-Implementierer; bei unklarer Zuordnung Systemplanung. Gemeinsame offene Verträge zuerst E2E-Planung; eindeutige Verträge anwenden. finish-release erst bei passendem Prüf-/Abnahmestand und Auftrag. |
| finish-release | Gesicherte Ausbaustufe/Grenzen nachvollziehen nach [8](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#gemeinsamer-stand); persönliche Nachweise/Export nach [9.5.3](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#chat-abschluss-export) | Kein automatischer neuer Bauauftrag; nächste vereinbarte Iteration in zuständigem Planungschat. |
| cleanup-project | Konkrete Löschvorschau und Sicherungsstand gemäss [9.7](https://moodle.zhaw.ch/mod/page/view.php?id=2193026#projekt-bereinigen) prüfen und gebündelt bestätigen | Nach Ende der Nutzung im gemeinsamen Projekt auf diesem Gerät; weitere Geräte separat. GitHub erhalten, private Daten gegebenenfalls intern sichern. |


Die Links für 3.4/3.5 führen derzeit zum Kapitelanfang von 3; die Unterkapitelnummer im Text nennen. Die sichtbare Kursseite ist das Ziel, niemals eine verborgene Testkopie. Ausserhalb des Kursablaufs entstehen durch diese Zuordnung keine neuen Pflichten, etwa bei einem einzeln verwendeten Design-Skill.
