# Lokale Ressourcen und Bereinigung

## 1 Laufende Arbeit

Alle erzeugenden Agents nutzen dasselbe Register je übergeordnetem Projektordner und Gerät. Vorhandene Prüfmittel weiterverwenden; eigene entbehrliche Probe-/Testdateien nach dem Lauf entfernen, benötigte Fehlernachweise und vorführbaren Stand behalten. Eigene Testprozesse beenden oder bewusst mit Stoppweg übergeben. Keine routinemässige Neuinstallation, kein pauschales Löschen von Caches, Daten oder fremden Dateien.

Registriere zusätzlich angelegte Ressourcen ausserhalb der Repositories sowie zusätzliche Worktrees, separate Laufzeiten/Container und relevante Systemänderungen (etwa eine Firewallregel). Ordner als Einheit statt jede Datei erfassen. Normale Git-Dateien und daraus erzeugte Buildausgaben innerhalb einer bekannten Arbeitskopie brauchen keine Einzeleinträge. Markiere entfernte Ressourcen als `removed`. Bei bestehenden Projekten erkennbare Altbestände nachtragen; unbekannte Herkunft nicht als eigenes Eigentum ausgeben.

## 2 Ein Register je Gerät

Im gemeinsamen Elternordner: `.prdig/local-resources.<geraete-id>.json`. Gerät und kanonischen Projektpfad vor jeder Pflege prüfen. Nicht aus Chats, anderen Geräten oder einer synchronisierten Datei übernehmen. Der Helfer ermittelt eine stabile gehashte Gerätekennung; keine feste Gerätenamenskonvention für Studierende. Das ausgefüllte Register bleibt lokal und unversioniert. Vorlagen und Helfer werden mit dem Kit verteilt. Cloud-Dateisynchronisation ist unabhängig von Git; nur das Register des aktuellen Geräts verwenden.

Agentenbedienung aus dem Repository:

```text
node tools/course/local-resources.mjs init <absoluter-Projektordner>
node tools/course/local-resources.mjs list <absoluter-Projektordner>
node tools/course/local-resources.mjs upsert <absoluter-Projektordner> <Eintrag.json>
```

Die Eintragsdatei nach `templates/shared/LOCAL-RESOURCE.json` lokal anlegen, nach erfolgreicher Übernahme entfernen. Keine Geheimnisse eintragen. Herkunft `created`, `existing` oder `modified`, Exklusivität, Zweck, Ersteller/Zuständigkeit, Aufbewahrungsbedarf und Status wahrheitsgemäss angeben. Nicht-Datei-Ressourcen erhalten `resourceId` statt `path`; Einstellungen zusätzlich `previousState` und `restoreInstructions` (Beschreibung, kein automatisch ausgeführter Shelltext).

Der Helfer sperrt die jeweilige Gerätedatei während Änderungen und ersetzt sie atomar. Bei belegter/verwaister Sperre stoppen und Nutzung prüfen, nicht fremde Einträge überschreiben. Innerhalb eines Git-Arbeitsbaums wird `.prdig` lokal ausgeschlossen; bereits versionierte Register führen zum Abbruch. Repo-Anlage/Umzug danach erneut prüfen. Ein eigener Elternordner ausserhalb der Gruppen-Repositories ist der Normalfall.

## 3 Projekt abschliessen

`cleanup-project` inventarisiert und prüft zuerst; das Register selbst berechtigt nicht zum Löschen. Alle zu erhaltenden lokalen Branches/Commits am vorgesehenen Remote nachweisen; uncommittete, ungetrackte und ignorierte Inhalte, Worktrees, Datenbanken, Uploads, LFS-Inhalte und benötigte Konfiguration einbeziehen. Ein sauberer Git-Status allein genügt nicht. Geheimnisse, Berichte und persönliche Nachweise bei Bedarf intern sichern, nicht deshalb nach GitHub laden.

Konkrete Vorschau mit absoluten Pfaden/Ressourcen-IDs, ermitteltem Speicherumfang, Sicherungsstand und Ausnahmen vorlegen. Erst nach gebündelter ausdrücklicher Bestätigung diese Ziele entfernen. Gemeinsam genutzte Installationen, globale Caches, andere Projekte und unklare Bestände bleiben. Keine pauschalen `git clean -fdx`-, Docker-Prune- oder Prozess-Kill-Befehle.

Absolute Ziele vor rekursivem Löschen erneut auf Projektzuordnung, Verknüpfungen und laufende Nutzung prüfen. Worktrees Git-gerecht entfernen; vor Änderung einer System-/Firewallregel aktuellen Zustand mit dem protokollierten vergleichen. Kein blindes Wiederherstellen einer unsicheren Freigabe. Quellen, Register und ausführendes Arbeitsverzeichnis erst ganz zuletzt behandeln: benötigte Hilfen vorher in einen eigenen temporären Ausführungsordner kopieren, dessen Rückbau/kurzen Abschlussnachweis ausdrücklich einplanen. Nicht im gerade zu löschenden Arbeitsverzeichnis ausführen.

Ein Durchlauf gilt für dieses Gerät. GitHub-Repositories bleiben erhalten. Unbekannte frühere Rückstände und die Verfügbarkeit externer Dienste lassen sich nicht aus dem Register garantieren. Die Wiederherstellung braucht neben Code gegebenenfalls intern gesicherte Konfiguration/Daten. Studierende brauchen keine manuelle Inventarliste zu führen.
