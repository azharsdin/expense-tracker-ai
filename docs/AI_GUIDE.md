# AI_GUIDE.md

# AI Development Guide

This document provides instructions for AI coding assistants contributing to the **Expense Tracker AI** project.

---

# Project Vision

Expense Tracker AI is a production-quality personal finance platform built using modern web technologies.

The long-term vision includes:

- Expense tracking
- Dashboard and analytics
- Budget management
- Telegram integration
- Receipt OCR
- AI expense categorization
- Financial insights
- Excel export
- Multi-device support

Every contribution should support this long-term vision.

---

# Technology Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Supabase
- GitHub

---

# Architecture

```
Browser

↓

Next.js App Router

↓

Server Actions

↓

Service Layer

↓

Supabase
```

Business logic should remain separate from presentation.

---

# Project Structure

```
src/
│
├── app/
├── components/
├── features/
├── hooks/
├── lib/
├── services/
├── styles/
├── types/
└── utils/
```

### Responsibilities

**app/**
- Routing
- Server Components
- Page composition
- Server Actions

**components/**
- Reusable UI components
- No database logic

**lib/**
- Shared business logic
- Supabase access
- Domain services

**features/**
- Feature-specific components and logic

**types/**
- Shared TypeScript interfaces and types

**utils/**
- Pure utility functions

---

# Development Principles

## Keep Pages Thin

Pages should:

- Load data
- Render components
- Trigger Server Actions

Pages should **not** contain business logic.

---

## Service Layer

All reusable database operations belong in `src/lib`.

Example:

```ts
getExpenses()

createExpense()

updateExpense()

deleteExpense()
```

Do not duplicate Supabase queries across pages.

---

## TypeScript

Always use explicit types.

Avoid `any`.

Shared models belong inside `src/types`.

---

## Imports

Always use path aliases.

Preferred:

```ts
import { getExpenses } from "@/lib/expenses";
```

Avoid:

```ts
../../lib/expenses
../../../components
```

---

# Components

Components should follow the Single Responsibility Principle.

Example:

```
ExpenseForm

ExpenseCard

ExpenseList

SummaryCard
```

Do not create large components that perform multiple unrelated tasks.

---

# UI Guidelines

- Use Tailwind CSS.
- Build reusable UI.
- Prefer composition over duplication.
- Keep styling consistent across pages.

When introducing a new UI pattern, create a reusable component.

---

# State Management

Prefer:

- Server Components
- Server Actions
- React state only where necessary

Avoid unnecessary global state.

---

# Database

Supabase is the single source of truth.

The `expenses` table is protected using Row Level Security.

Never bypass authentication.

Always assume users should only access their own records.

---

# Server Actions

Prefer Server Actions over API routes whenever practical.

Use API routes only when:

- Integrating with third-party webhooks
- Building public APIs
- Supporting external services

---

# Error Handling

Do not silently ignore errors.

Return meaningful messages.

Handle empty states gracefully.

---

# Performance

Prefer Server Components.

Minimize client-side JavaScript.

Avoid unnecessary re-renders.

Load only the required data.

---

# Git Workflow

Each completed feature should follow this sequence:

1. Implement
2. Test
3. Verify
4. Commit
5. Push

Do not commit broken code.

---

# Sprint Workflow

Develop in small, verifiable increments.

Example:

Sprint 3.1
- Expense service

Sprint 3.2
- Expense form

Sprint 3.3
- Expense list

Sprint 3.4
- Dashboard cards

Each sprint should leave the application in a working state.

---

# Code Quality

Prioritize:

- Readability
- Simplicity
- Reusability
- Maintainability

Avoid premature optimization.

Avoid unnecessary abstractions.

---

# Documentation

When adding new functionality:

- Update README if user-facing behavior changes.
- Update ROADMAP if milestones change.
- Update DATABASE if the schema changes.
- Update CHANGELOG after each completed sprint.

---

# Long-Term Goals

The architecture should support:

- AI financial assistant
- Telegram bot
- OCR receipt processing
- Budget planning
- Recurring expenses
- Multi-currency support
- Investment tracking
- Cloud deployment
- Mobile application

Design new features with future extensibility in mind.

---

# Guiding Principle

Favor maintainable, production-quality code over quick fixes.

Every contribution should improve the project without increasing unnecessary complexity.