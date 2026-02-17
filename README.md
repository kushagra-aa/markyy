# Markyy

Markyy is a production-ready, minimal bookmark manager focused on security, speed, and architectural simplicity. It provides a secure personal space for saving and managing links with instant realtime synchronization across devices.

## Live Demo

**Deployment URL:** https://markyy-k.vercel.app/

_Note: Access requires a Google account for authentication._

## Tech Stack

- **Framework:** Next.js (App Router)
- **Backend-as-a-Service:** Supabase (Auth, Postgres, Realtime)
- **Styling:** Tailwind CSS
- **Validation:** Zod
- **Type Safety:** TypeScript

## Architecture Overview

Markyy follows a streamlined architecture that eliminates the need for a traditional REST/GraphQL API layer by leveraging direct database interactions and server-side logic.

- **Direct Database Access:** Security is enforced at the database level, allowing the frontend to communicate directly with Supabase via Server Actions.
- **Data Mutations:** Next.js Server Actions handle all creation and deletion logic, ensuring mutations are executed on the server with full type safety.
- **Route Protection:** A server-side middleware pattern (`proxy.ts`) ensures that only authenticated sessions can access the dashboard.
- **Client-Side Realtime:** Supabase Realtime handles UI updates, ensuring that any change made in one tab is immediately reflected in others without manual refreshing.

## Security Model

Security is primary and enforced via **PostgreSQL Row Level Security (RLS)**. This ensures that even if a client-side request is compromised, the database only serves data belonging to the authenticated user.

Key RLS policies:

- **SELECT:** `auth.uid() = user_id` (Users can only read their own bookmarks)
- **INSERT:** `auth.uid() = user_id` (Users can only save bookmarks to their own account)
- **DELETE:** `auth.uid() = user_id` (Users can only delete their own bookmarks)

Authorization is managed via Supabase Auth (Google OAuth), providing a secure, industry-standard authentication flow without the overhead of managing user credentials.

## Realtime Synchronization

The application implements a robust realtime strategy:

- **Optimistic vs. Event-driven:** While the UI is updated immediately via Server Actions, a secondary Postgres CDC (Change Data Capture) subscription ensures global state consistency across multiple browser sessions.
- **Lifecycle Management:** Subscriptions are initialized on mount and strictly disposed of on unmount to prevent memory leaks and unnecessary connection overhead.

## Project Structure

```bash
├── src/
│   ├── app/            # Next.js App Router (Routes & Layouts)
│   ├── actions/        # Server Actions (Mutations)
│   ├── components/     # UI Components (Form, List, Modal)
│   ├── lib/            # Shared utilities (Supabase clients)
│   ├── types/          # TypeScript definitions
│   └── proxy.ts        # Route protection logic
├── PLAN/               # Technical specifications
└── README.md           # Documentation
```

## Setup Instructions

1. **Clone the repository:**

   ```bash
   git clone https://github.com/kushagra-aa/markyy.git
   cd markyy
   ```

2. **Install dependencies:**

   ```bash
   pnpm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the development server:**
   ```bash
   pnpm dev
   ```

## Key Engineering Decisions

- **Server Actions over REST:** Decided to use Next.js Server Actions to minimize boilerplate. This reduces the number of fetch calls and provides a cleaner, more integrated developer experience.
- **Monospace Aesthetic:** Chose a developer-centric typography and UI to signal the tool's intended audience and focus on utility.
- **Zod for Schema Validation:** Implemented strict schema validation on both input and server-side to prevent malformed data from reaching the database.
- **Client-side Modal System:** Developed a custom, lightweight modal system for dangerous actions (delete) to maintain design consistency and avoid heavy third-party UI libraries.

## Challenges and Solutions

### Session Consistency in Server Actions

**Challenge:** Early implementation faced issues where the Supabase session wasn't correctly identified within Server Actions due to cookie handling.
**Solution:** Migrated to the `@supabase/ssr` package, implementing a cookie-aware server client that correctly propagates authentication headers across server-side contexts.

### Secure Multi-tenant Isolation

**Challenge:** Ensuring that users could not perform actions on bookmarks belonging to others.
**Solution:** Instead of relying on client-side filtering, RLS was implemented on the `bookmarks` table. This provides an absolute security boundary at the storage layer.

## Future Improvements

- **Bookmark Tags:** Support for categorizing links via tags.
- **Folder Hierarchies:** Organization system for large collections.
- **Full-Text Search:** Implementation of Postgres FTS for quick link retrieval.
- **Browser Extension:** Direct "Save to Markyy" functionality.

## Use of AI

AI tools were used as development accelerators during this project.

Specifically:

- Initial boilerplate scaffolding
- Supabase SSR configuration patterns
- RLS policy drafting
- Realtime subscription setup references
- Documentation structuring

All architectural decisions, security policies, and implementation logic were reviewed, validated, and manually adjusted to ensure correctness.

Key areas where manual validation was critical:

- Row Level Security (RLS) enforcement
- Cookie-based Supabase SSR session handling
- Realtime filtering by user_id
- Next.js proxy migration (middleware deprecation)

AI was used to speed up setup and documentation, not to replace understanding or design decisions.

## Author

**Kushagra Agnihotri**
Senior Software Engineer focused on building scalable, secure web applications.
