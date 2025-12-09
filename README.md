# Collaborative Notes App

A real-time, collaborative note-taking application built with React 19, typeScript and Vite. This application simulates a live environment using LocalStorage and browser events to handle synchronization and conflict resolution across multiple tabs.

## Features

**Real-time Synchronization:** Updates in one tab appear instantly in others without refreshing.
**Conflict Detection:** Implements versioning to prevent overwriting data when multiple users edit the same note.
**Responsive Dashboard:** A full-width, fluid grid layout inspired by Notion.
**Professional UI:** Custom CSS Modules, Skeleton loaders, and Toast notifications for a polished user experience.

## Tech Stack

* **Core:** React 19, TypeScript, Vite.
* **Styling:** CSS Modules (scoped styles), Feather Icons.
* **State/Data:** LocalStorage (Simulated Async API with latency).
* **Libraries:** `react-simple-wysiwyg` (Editor), `react-toastify` (Notifications).

## Setup Instructions

1.  **Clone the repository:**
    git clone https://github.com/manuel10014/collaborative-notes
    cd notes-app-vite

2.  **Install dependencies:**
    npm install --legacy-peer-deps
    # Note: We use --legacy-peer-deps in some environments due to React 19's newness

3.  **Run the application:**
    npm run dev

4.  **Test the Real-time & Conflict features:**
    * Open the app in **two different tabs**.
    * Create a note in Tab A. Watch it appear in Tab B.
    * Open the *same* note in both tabs.
    * Edit and save in Tab A.
    * Try to save in Tab B. You will see the **Conflict Resolution**.

## Architecture & Optimization Choices

Per the assessment requirements, I focused on clean code, performance, and logical robustness. Here are my key technical choices:

### 1. Conflict Resolution (The Core Logic)
To handle concurrent edits without a real backend, I implemented:

* Every note has a numeric `version` field.
* When the client loads a note, it memorizes the version (e.g., `v1`).
* On save, the API checks: `if (currentDbVersion > clientVersion) throw CONFLICT`.
* **UI Handling:** The user is presented with a choice: *Discard changes* (reload) or *Force overwrite* (increment version manually).

### 2. Performance Optimizations
* **CSS Modules:** I chose CSS Modules over global CSS or heavy UI frameworks to ensure styles are locally scoped, reducing bundle size and preventing style collisions.
* **Skeleton Loading:** Instead of a simple spinner, I implemented a Skeleton UI. This improves Perceived Performance by showing the layout structure immediately while data loads.
* **React.memo:** The `NoteCard` component is memoized to prevent unnecessary re-renders of the entire grid when a single note is updated.
* **Debounced Search/Updates:** (Implicit in architecture) The app separates reading from writing to LocalStorage to minimize I/O operations.

### 3. Data Structure
I migrated from simple numeric IDs to **UUIDs** (Strings). In a real-world distributed system, numeric IDs cause collision issues. UUIDs ensure scalability and uniqueness even in offline-first scenarios.

## A Note on AI Usage

In the spirit of transparency:
I utilized AI tools as a "Pair Programmer" to accelerate the development process. Specifically, I used it to:
* Generate the initial boilerplate for the styling (CSS Modules) to achieve the "Notion-like" aesthetic quickly.
* Troubleshoot compatibility issues between React 19 and legacy rich-text libraries.
* Fake data content.

All core logic, including the conflict resolution algorithm and state management architecture, was architected and verified by me.

**Author:** Manuel Torres