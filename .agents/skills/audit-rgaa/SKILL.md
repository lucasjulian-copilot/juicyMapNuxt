---
name: audit-rgaa
description: >-
  Commande manuelle (/audit-rgaa) pour déclencher un audit d'accessibilité RGAA 4.1.2
  en lecture seule avec l'agent a11y-rgaa. Déclenchement strictement manuel.
disable-model-invocation: true
---

# Commande manuelle : Audit d'accessibilité RGAA 4.1.2 (`/audit-rgaa`)

Cette commande déclenche un audit RGAA 4.1.2 **en lecture seule** sur demande explicite de l'utilisateur.

## Instructions d'exécution

1. Identifie la cible précisée après `/audit-rgaa` (fichier, composant, page ou dossier). Si aucune cible n'est précisée, audite le périmètre principal de l'application (`app/app.vue`, `app/pages/index.vue`, `app/components/Navbar/Navbar.vue`, `app/components/organisms/`, `app/components/map/ChargingMap.client.vue`).
2. Invoque le sous-agent **`a11y-rgaa`** (`invoke_subagent`) sur cette cible en lui demandant de suivre `.agents/skills/rgaa/SKILL.md` et de produire un rapport priorisé en français (`🔴 Bloquant`, `🟠 Majeur`, `🟡 Mineur`) sans modifier aucun fichier.
3. Restitue le rapport à l'utilisateur (et sauvegarde-le dans `audits/rgaa-AAAA-MM-JJ.md` uniquement si l'utilisateur le souhaite).
