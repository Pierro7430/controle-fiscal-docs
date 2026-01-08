controle-fiscal-docs

SaaS B2B destiné aux indépendants, positionné comme une couche au-dessus de la comptabilité :
préparation, sécurisation et justification des documents en vue d’un contrôle fiscal.

L’outil ne remplace pas un logiciel comptable.
Il vise à structurer la preuve, la cohérence et la narration économique au travers d’un dossier
« prêt contrôle » auditable et exportable.

Objectifs du projet

Construire une V1 simple mais commercialisable

Architecture SOLID / Clean Architecture (Ports & Adapters)

Chaque brique technique doit être remplaçable

Développement solo au départ, mais scalable sans refonte

Environnements local et production aussi proches que possible

Architecture générale (cible)

Monorepo basé sur npm workspaces

Séparation claire :

apps/ : services exécutables (API, workers, frontend plus tard)

packages/ : domaine métier, ports, contrats et librairies partagées

Services locaux – état actuel

À ce stade du projet, seuls les services suivants sont présents :

PostgreSQL : base de données principale

Keycloak : authentification OIDC (mode développement)

MinIO : stockage S3 compatible (documents)

Ces services sont fournis via Docker Compose.

Services à venir

Les composants suivants seront ajoutés dans les prochaines étapes :

API Backend (Fastify + TypeScript)

Worker Node (orchestration asynchrone / queue Postgres)

Workers Python (OCR et extraction documentaire)

Frontend (Next.js)

Stack technique cible

Backend :

Node.js + TypeScript

Fastify

Prisma

PostgreSQL

Queue Postgres (pg-boss ou équivalent)

Traitement documentaire :

Workers Python (OCR, parsing)

Échanges via contrats JSON versionnés

Infrastructure :

Docker / Docker Compose

Stockage S3 compatible

Authentification OIDC (Keycloak)

CI/CD GitHub Actions

Déploiement VPS via SSH

Démarrage en local

Prérequis :

Windows 11

Docker Desktop

Node.js (via nvm)

Git

Lancer l’infrastructure locale :

docker compose up -d

npm install
npm run dev:api
npm run dev:worker

Services accessibles :

Keycloak : http://localhost:8180

MinIO Console : http://localhost:9001

PostgreSQL : localhost:5432

Les dépendances internes utilisent 0.0.0 (et non workspace:*) car npm (11.6.x) peut lever EUNSUPPORTEDPROTOCOL sur workspace:.

Structure actuelle du repository

controle-fiscal-docs/
├─ ops/
├─ docker-compose.yml
├─ package.json
├─ README.md
├─ .nvmrc
├─ .gitignore
└─ .editorconfig

État du projet

Infrastructure locale prête

Monorepo initialisé

API backend à créer

Workers asynchrones à venir

Frontend à venir

Projet privé – usage personnel.