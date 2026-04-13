# React Architecture Practice

## 📚 Course Information

* **Course:** React Avanzado (SOFT-749)
* **Practice:** 1 - Arquitectura y Patrones de Componentes

---

## 🚀 Project Overview

This project demonstrates a scalable React architecture using:

* Feature-based folder structure
* Atomic Design principles (Atoms & Molecules)
* Container/Presentational pattern
* Compound Components
* TypeScript for type safety

---

## 🧱 Architecture

### 📁 Feature-Based Structure

Each feature is self-contained:

src/features/tasks/

* components/
* hooks/
* utils/
* types.ts
* index.ts

---

### 🎨 Atomic Design

#### Atoms

Reusable basic components:

* Button

#### Molecules

Composed components:

* Card
* Tabs (Compound Component)

---

### 🧠 Patterns Used

#### Container / Presentational

* `TaskListContainer` → handles logic and state
* `TaskListPresentation` → handles UI rendering

#### Compound Components

* `Tabs`

  * Tabs.Header
  * Tabs.Tab
  * Tabs.Content

---

## ⚙️ Setup Instructions

```bash
npm install
npm run dev
```

---

## 🧪 Features Implemented

* Task list rendering
* Toggle task completion
* Reusable UI components
* Tabs navigation component

---

## 🧠 Technologies Used

* React
* TypeScript
* Vite

---

## ✨ Bonus Features

* Compound Component (Tabs)
* Clean architecture with alias (`@/`)
* Reusable and scalable component design

---
