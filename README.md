# UniFind

**A web-based campus support platform for the University of Ghana, Legon.**

UniFind helps students and staff report lost or found items, submit support requests, track helpdesk tickets, and receive notifications, all in one place. The goal is to make campus support more organised, more transparent, and easier to access.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [User Roles](#user-roles)
- [Status Workflows](#status-workflows)
- [Non-Functional Requirements](#non-functional-requirements)
- [Constraints & Assumptions](#constraints--assumptions)
- [Getting Started](#getting-started)
---

## Overview

UniFind provides two main services:

| Service | What it does |
|---|---|
| **Lost & Found** | Report lost or found items, search posts, and submit claims safely. |
| **Campus Helpdesk** | Raise support requests for issues like Wi-Fi, accommodation, academic records, printing, and fees. |

The full requirements are in the project's Software Requirements Specification (SRS).

---

## Features

The system is organised into seven modules.

### 1. Authentication
- Register with a University of Ghana student email address
- Sign in and sign out
- Email and password validation
- Protected pages are blocked for unauthorised users

### 2. Dashboard
- Number of items reunited
- Helpdesk performance overview
- The user's open requests
- Quick links to Lost & Found and the Helpdesk

### 3. Lost & Found
- Create lost-item or found-item posts with a **title, category, location, date, description**, and an **optional image**
- Search and filter posts by type, category, and date
- Submit private claims on items
- Notifications for activity on your posts or claims

### 4. Helpdesk
- Create support tickets with a **subject, category, description, priority**, and supporting details
- Each ticket gets a **unique reference number**
- Messaging between users and agents inside the ticket
- Expected response times shown for each ticket

### 5. Notifications & Activity
- Alerts for ticket updates, claim updates, and post activity
- A personal activity history page

### 6. Helpdesk Operations
- Agent queue showing assigned and unassigned tickets
- Assign tickets to teams or staff
- Update ticket status
- Highlights tickets at risk of missing their service-level (SLA) target

### 7. Administration
- Total items reunited
- Ticket-resolution performance and average response time
- Posts that need moderation

---

## User Roles

| Role | Capabilities |
|---|---|
| **Student** | Main users. Register and sign in, create lost/found posts, search listings, submit claims, create and track tickets, receive notifications, view personal activity. |
| **Staff** | Same core features as students, plus requests related to campus services. |
| **Helpdesk Agent** | View incoming tickets, assign them to teams, update status, reply to users, and monitor tickets close to their response deadline. |
| **Administrator** | Oversee the platform: view statistics, monitor helpdesk performance, review items needing moderation, and track resolved requests and response times. |

---

## Status Workflows

**Lost & Found items**

```
Lost / Found  →  Claimed  →  Resolved  →  Archived
```

**Helpdesk tickets**

```
Open  →  In Progress  ⇄  Awaiting User  →  Resolved  →  Closed
```


---

## Constraints & Assumptions

**Constraints**
- Users must have a valid University of Ghana email address.
- The first version may use **mock data** while the backend is under development.
- Image uploads are limited to formats such as **JPG and PNG**.
- The system requires an internet connection.

**Assumptions**
- Students and staff have a device and internet access.
- The University provides or approves the authentication system.
- Helpdesk staff are available to manage requests.
- Administrators handle moderation and service monitoring.

---

## Getting Started

> Setup instructions will be added once the tech stack is finalised.

```bash
# Clone the repository
git clone https://github.com/<your-org>/unifind.git
cd unifind

# Install dependencies and run (to be updated)
```


