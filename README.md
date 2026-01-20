# MDD - Monde de Dév

Réseau social pour développeurs

## Description

MDD (Monde de Dév) est une plateforme permettant aux développeurs de s'abonner à des sujets de programmation, publier des articles et échanger via des commentaires.

## 🚀 Getting Started

### Prerequisites

- Node.js 22+
- npm ou yarn
- PostgreSQL

### Installation

```bash
git clone https://github.com/openclassrooms/P5-DFSJS.git
cd P5-DFSJS
npm install
```

### Configuration

1. Copier le fichier d'environnement :
```bash
cp .env.example .env
```

2. Configurer les variables dans `.env` :
```env
DATABASE_URL="postgresql://user:password@localhost:5432/mdd_db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here"
```

3. Initialiser la base de données :
```bash
npx prisma generate
npx prisma db push
```

### Lancement

```bash
npm run dev
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000).

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Langage**: TypeScript 5.4+
- **Base de données**: PostgreSQL
- **ORM**: Prisma
- **Styling**: Tailwind CSS 4.0
- **Validation**: Zod

## 📋 Features

- Authentification utilisateur (inscription/connexion)
- Gestion de profil
- Abonnement à des thèmes
- Publication d'articles
- Commentaires sur articles
- Fil d'actualité personnalisé

## 🏗️ Project Structure

```
P5-DFSJS/
├── app/               # App Router (Next.js 15)
│   ├── layout.tsx
│   └── page.tsx
├── prisma/            # Database schema
│   └── schema.prisma
├── lib/               # Utilities
├── public/            # Static files
└── package.json
```

## 📚 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## 📝 License

MIT License
