# CAS PRDIG – Common

Gemeinsame Kursquelle für die Starter-Kits [E2E](https://github.com/scepbjoern/cas-prdig-starter-kit-e2e) und [System](https://github.com/scepbjoern/cas-prdig-starter-kit-system).
Studierendengruppen erstellen genau ein E2E-Projekt und ein Projekt pro gebautem oder gemocktem System. Sie brauchen kein zusätzliches Common-Repository.

Die bezeichnete Common-Version wird in die Kits kopiert. Während einer Durchführung bleibt sie möglichst unverändert. Korrekturen werden angekündigt und gezielt übernommen; kein automatisches Update beim Start.

- [PIV-Workflow](shared/docs/PIV-WORKFLOW.md)
- [Modellwahl und Denkstufen](shared/docs/MODEL-POLICY.md)
- [Glossar](shared/docs/GLOSSARY.md)
- [Sechs Darstellungen](shared/docs/DIAGRAMS.md)
- [GitHub und Zusammenarbeit](shared/docs/COLLABORATION.md)
- [Design-Brief-Demo](examples/design-brief-demo/README.md)
- [Prüfstand](VALIDATION.md)

Maintainer: Änderungen an gemeinsamen Inhalten ausschliesslich hier vornehmen. Danach mit tools/distribute.mjs bewusst an die beiden Kits verteilen. Das Manifest dokumentiert Dateihashes und Quellversion; lokal veränderte Kopien werden nicht überschrieben.

Die bisherige Frühjahrsversion bleibt im Repository cas-prdig-starter-kit erhalten. Diese neue Fassung ist eine eigenständige Vorlage, kein automatisches Upgrade laufender Projekte.

Die [Moodle-Anleitung](https://moodle.zhaw.ch/mod/page/view.php?id=2193026) führt durch die Arbeitsschritte. Lest vor dem nächsten Schritt das vom Agenten genannte Kapitel und beachtet den Zielchat. Die Kapitelzuordnung steht im [PIV-Workflow](shared/docs/PIV-WORKFLOW.md).

[Lokale Ressourcen und abschliessende Bereinigung](shared/docs/LOCAL-RESOURCES.md): Die Agents führen ein gemeinsames unversioniertes Register pro Projekt und Gerät. Nach Abschluss mit cleanup-project konkrete lokale Bestände prüfen und nach Bestätigung entfernen; GitHub bleibt erhalten.
