'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <main style={styles.main}>
      <div style={styles.container}>
        <h1 style={styles.title}>Engineer Board Counter Demo</h1>
        <p style={styles.description}>
          A production-ready Next.js application demonstrating clean architecture
          principles
        </p>

        <div style={styles.counterSection}>
          <span style={styles.counterValue} aria-label="counter value">
            {count}
          </span>
          <div style={styles.counterButtons}>
            <button
              type="button"
              style={styles.plusButton}
              onClick={() => setCount((c) => c + 1)}
            >
              +
            </button>
            <button
              type="button"
              style={styles.plusThreeButton}
              onClick={() => setCount((c) => c + 3)}
            >
              +3
            </button>
          </div>
        </div>

        <div style={styles.features}>
          <div style={styles.feature}>
            <h3>🏗️ Clean Architecture</h3>
            <p>
              Separated layers: Domain, Application, Infrastructure, and
              Interfaces
            </p>
          </div>
          <div style={styles.feature}>
            <h3>🔒 Type Safety</h3>
            <p>Strict TypeScript with no any types</p>
          </div>
          <div style={styles.feature}>
            <h3>🗄️ PostgreSQL + Prisma</h3>
            <p>Type-safe database access with Prisma ORM</p>
          </div>
          <div style={styles.feature}>
            <h3>🐳 Docker Ready</h3>
            <p>Containerized PostgreSQL for easy setup</p>
          </div>
        </div>

        <div style={styles.links}>
          <Link href="/api/engineers" style={styles.link}>
            View API Docs →
          </Link>
        </div>

        <div style={styles.apiExamples}>
          <h2 style={styles.subtitle}>Quick Start</h2>
          <div style={styles.codeBlock}>
            <pre>
              {`# Start the database
npm run docker:up

# Run migrations
npm run prisma:migrate

# Seed sample data
npm run db:seed

# Start the dev server
npm run dev`}
            </pre>
          </div>

          <h2 style={styles.subtitle}>API Endpoints</h2>
          <ul style={styles.endpointList}>
            <li>
              <code>GET /api/engineers</code> - List all engineers
            </li>
            <li>
              <code>POST /api/engineers</code> - Create a new engineer
            </li>
            <li>
              <code>GET /api/engineers/[id]</code> - Get engineer by ID
            </li>
            <li>
              <code>POST /api/engineers/[id]/increment</code> - Increment
              counter
            </li>
            <li>
              <code>GET /api/engineers/[id]/activities</code> - Get activities
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}

const styles = {
  main: {
    minHeight: '100vh',
    padding: '2rem',
    backgroundColor: '#f5f5f5',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    backgroundColor: 'white',
    padding: '3rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#333',
  },
  description: {
    fontSize: '1.2rem',
    color: '#666',
    marginBottom: '2rem',
  },
  counterSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    marginBottom: '3rem',
    padding: '1.5rem',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    border: '1px solid #e0e0e0',
  },
  counterValue: {
    fontSize: '2rem',
    fontWeight: 'bold',
    minWidth: '3rem',
    textAlign: 'center',
    color: '#111',
  },
  counterButtons: {
    display: 'flex',
    gap: '0.75rem',
  },
  plusButton: {
    padding: '0.6rem 1.2rem',
    fontSize: '1.1rem',
    fontWeight: '600',
    color: 'white',
    backgroundColor: '#374151',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  plusThreeButton: {
    padding: '0.6rem 1.2rem',
    fontSize: '1.1rem',
    fontWeight: '600',
    color: 'white',
    backgroundColor: '#22c55e',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    marginBottom: '3rem',
  },
  feature: {
    padding: '1.5rem',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    border: '1px solid #e0e0e0',
  },
  links: {
    marginBottom: '3rem',
  },
  link: {
    display: 'inline-block',
    padding: '1rem 2rem',
    backgroundColor: '#0070f3',
    color: 'white',
    borderRadius: '6px',
    fontWeight: '600',
    transition: 'background-color 0.2s',
  },
  apiExamples: {
    marginTop: '3rem',
  },
  subtitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    marginBottom: '1rem',
    color: '#333',
  },
  codeBlock: {
    backgroundColor: '#1e1e1e',
    color: '#d4d4d4',
    padding: '1.5rem',
    borderRadius: '6px',
    marginBottom: '2rem',
    overflow: 'auto',
  },
  endpointList: {
    listStyle: 'none',
    padding: 0,
  },
} as const;
