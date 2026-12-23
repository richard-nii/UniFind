# UniFind – M1 Requirements

**Project:** UniFind – Campus Lost & Found and Helpdesk System
**Course:** DCIT 415 Capstone
**Milestone:** M1 – Requirements
**Team:** Erin (Project Manager / Product Owner), Nesta (Technical Lead), Faa-ez, Rophel, Franklin, Ileme, Richie

---

## Contents

1. [Introduction](#1-introduction)
2. [Stakeholder register](#2-stakeholder-register)
3. [User stories and acceptance criteria](#3-user-stories-and-acceptance-criteria)
4. [Non-functional requirements (ISO 25010)](#4-non-functional-requirements-iso-25010)
5. [Prioritised backlog](#5-prioritised-backlog)
6. [Context map](#6-context-map)
7. [Contributions](#7-contributions)

---

## 1. Introduction

UniFind is a web platform for the University of Ghana, Legon that combines a campus Lost & Found service with a campus Helpdesk. Students and staff can report lost or found items, search listings, submit private claims, raise support tickets (Wi-Fi, accommodation, academic records, printing, fees) and track progress through notifications. Helpdesk agents manage a ticket queue, and administrators monitor performance, moderation and collection points.

This release adds three features to the original scope:

1. **QR-registered valuables:** owners register a valuable and attach a unique QR label. A finder who scans it reaches a privacy-safe contact page.
2. **Anonymous owner–finder messaging:** owners and finders talk through UniFind without seeing each other's email, phone number or student ID.
3. **Chain of custody:** every handover of a found item between collection points and custodians is logged, so its history can be traced up to release to the verified owner.

This document contains the M1 requirements artefacts: the stakeholder register (Section 2), user stories with Gherkin acceptance criteria (Section 3), measurable non-functional requirements mapped to ISO 25010 (Section 4), the prioritised backlog (Section 5) and the context map (Section 6). All requirements trace to the revised UniFind SRS (FR-1 to FR-10).

**Summary:** 13 stakeholders · 31 user stories with Gherkin acceptance criteria · 9 measurable NFRs · MoSCoW backlog · system context and bounded-context map.

---

## 2. Stakeholder register

| ID | Stakeholder | Type | Interests and needs | Influence | How we engage them |
|---|---|---|---|---|---|
| SH-01 | Students | Primary | Recover lost items quickly; report found items easily; get timely Helpdesk responses; keep contact details private when using QR and messaging | High | Usability testing of key journeys; feedback form; in-app notifications |
| SH-02 | Staff (lecturers and non-teaching staff) | Primary | Same core needs as students; raise campus-service requests; may act as finders | Medium | Usability testing; in-app notifications |
| SH-03 | Item owners (students/staff who registered a valuable) | Primary | QR label that leads finders to them without exposing identity; clear status of a missing item | High | QR and messaging journey tests; privacy tests |
| SH-04 | Finders (may be unregistered, scanning a QR) | Primary | Fast, simple way to return an item without sharing personal details | Medium | Public QR page usability check |
| SH-05 | Helpdesk agents | Primary | Clear ticket queue, assignment and status updates; visibility of tickets near their response deadline | High | Workflow walkthrough of the agent queue |
| SH-06 | Collection-point custodians (admin-assigned staff) | Primary | Simple, reliable recording of item receipt, transfer and release; protection from disputes | Medium | Custody workflow walkthrough; confirmation of collection points |
| SH-07 | Administrators | Primary | Platform statistics, moderation, role and collection-point management, audit trail | High | Admin dashboard review; requirements sign-off |
| SH-08 | University management (e.g. Dean of Students, student affairs) | Secondary | Fewer lost-property complaints; organised, accountable campus support | High | Progress updates; final demo |
| SH-09 | University IT services (UG ITS) | External | Approved authentication with UG email; security and data-handling standards | High | Confirm authentication approach (SRS 5.3) |
| SH-10 | Campus security | Secondary | Traceable custody of valuable found items; identity checks at release | Medium | Consult on collection points and release procedure |
| SH-11 | Data Protection Commission (Act 843) | External / regulatory | Lawful, minimal and secure processing of personal data | Medium | Privacy requirements; Act 843 data mapping at M7 |
| SH-12 | DCIT 415 course lecturer and assessors | Secondary | Artefacts meet milestone requirements; working, explainable system | High | Milestone submissions; Week 7 checkpoint; final demo |
| SH-13 | Development team (7 members) | Internal | Clear, testable requirements; achievable scope within the semester | High | Notion workspace; GitHub issues and pull requests |

---

## 3. User stories and acceptance criteria

Each story follows the form *"As a [role], I want [goal], so that [benefit]"*, traces to the SRS, and has at least one Gherkin scenario. NFR references use the IDs in Section 4.

### 3.1 Lost & Found and QR valuables

#### US-01 – Create a lost-item post
As a student, I want to post a lost item with its details, so that others can recognise it if they find it.
**Traces to:** FR-3.1, FR-3.2

```gherkin
Scenario: Create a lost-item post with all required details
  Given I am signed in and on the "Report lost item" page
  When I enter a title, choose a category, and enter a location, a date and a description
  And I submit the form
  Then a post with status "Lost" is created
  And the post shows the title, category, location, date and description I entered

Scenario: Reject a post with a missing title
  Given I am on the "Report lost item" page
  When I leave the title empty and submit the form
  Then the message "Item title is required" is shown next to the title field
  And no post is created

Scenario: Reject an unsupported image
  Given I am on the "Report lost item" page
  When I attach a file that is not a JPG or PNG
  Then the message "Upload a JPG or PNG image" is shown
  And the details I already entered are still in the form
```

#### US-02 – Create a found-item post
As a finder, I want to post an item I have found, so that its owner can see it and claim it.
**Traces to:** FR-3.1, FR-3.2

```gherkin
Scenario: Create a found-item post
  Given I am signed in and on the "Report found item" page
  When I enter a title, category, location, date and description, and attach a JPG image
  And I submit the form
  Then a post with status "Found" is created
  And the post appears in the found-item listings with its image

Scenario: Create a found-item post without an image
  Given I am on the "Report found item" page
  When I fill in all required fields and attach no image
  And I submit the form
  Then the post is created with status "Found"
```

#### US-03 – Submit a private claim
As an owner, I want to submit a private claim on a found item, so that I can prove it is mine without exposing my proof to the public.
**Traces to:** FR-3.6, FR-1.4

```gherkin
Scenario: Submit a claim on a found item
  Given a found-item post with status "Found" that I did not create
  And I am signed in as a student
  When I select "Claim this item", describe a detail only the owner would know, and submit
  Then the post status changes to "Claimed"
  And the claim appears in my activity history

Scenario: Claim details stay private
  Given a claim has been submitted on a post
  When another signed-in student opens that post
  Then the claim description is not shown anywhere on the page

Scenario: Visitor cannot claim
  Given I am not signed in
  When I open a found-item post and select "Claim this item"
  Then I am redirected to the sign-in page
```

#### US-04 – Get notified about activity on my posts and claims
As a student, I want in-app notifications when something happens on my post or claim, so that I can respond quickly.
**Traces to:** FR-3.7, FR-5.2, FR-5.3

```gherkin
Scenario: Post creator is notified of a new claim
  Given I created a found-item post
  When another student submits a claim on it
  Then a notification naming the post title appears in my notifications
  And my unread notification count increases by 1

Scenario: Claimant is notified of the claim decision
  Given I submitted a claim on a found item
  When the claim is approved
  Then a notification that my claim was approved appears in my notifications
```

#### US-05 – Register a valuable
As an owner, I want to register a valuable with a nickname and category, so that it can carry a QR label.
**Traces to:** FR-8.1

```gherkin
Scenario: Register a valuable with the required details
  Given I am signed in and on the "Register valuable" page
  When I enter the nickname "Blue backpack" and choose a category
  And I leave the description and photo empty and submit the form
  Then "Blue backpack" appears in my list of valuables with status "Active"

Scenario: Reject a valuable without a nickname
  Given I am on the "Register valuable" page
  When I leave the nickname empty and submit the form
  Then the message "Nickname is required" is shown
  And no valuable is created
```

#### US-06 – Download a QR label
As an owner, I want a printable QR label for my valuable, so that I can attach it to the item.
**Traces to:** FR-8.2, FR-8.3

```gherkin
Scenario: Download the QR label
  Given I have a valuable with status "Active"
  When I select "Download QR label"
  Then a file downloads containing a QR code and the item nickname
  And the label shows no owner name, email address, phone number or student ID

Scenario: Each valuable gets its own QR identifier
  Given I have registered two valuables
  Then their QR identifiers are different
  And no other active valuable has the same QR identifier
```

#### US-07 – Manage the status of my valuables
As an owner, I want to mark a valuable as missing, disable its QR or archive it, so that I stay in control of who can reach me.
**Traces to:** FR-8.4, FR-8.5, NFR-08

```gherkin
Scenario: Report a valuable missing
  Given I have a valuable with status "Active"
  When I select "Report missing"
  Then its status in my list becomes "Reported Missing"

Scenario: Disable a QR identifier
  Given I have a valuable with status "Active"
  When I select "Disable QR" and confirm
  Then its status becomes "Disabled"
  And an audit entry with the time and the new status is saved

Scenario: Archive a registration
  Given I have a valuable with status "Disabled"
  When I select "Archive"
  Then its status becomes "Archived"
```

#### US-08 – See a privacy-safe page after scanning an active QR
As a finder, I want to scan a QR label and reach a simple contact page, so that I can return the valuable without learning who owns it.
**Traces to:** FR-8.6, FR-8.7, NFR-06

```gherkin
Scenario: Scan an active QR without signing in
  Given a valuable with status "Active" and nickname "Blue backpack"
  When I scan its QR code without signing in
  Then the page shows the nickname "Blue backpack" and a message form
  And neither the page nor its data responses contain the owner's name, email address, phone number, student ID or exact address

Scenario: The scan is recorded without identifying the finder
  Given a valuable with status "Active"
  When I scan its QR code without giving any contact details
  Then one scan event is saved with the QR identifier, the time and the outcome
  And the scan event contains no finder name, email address or phone number
```

#### US-09 – See a clear message for an invalid, disabled or unknown QR
As a finder, I want a clear message when a QR code cannot be used, so that I know to try another way and no owner information leaks.
**Traces to:** FR-8.5, FR-8.8, NFR-06

```gherkin
Scenario: Scan a disabled or archived QR
  Given a valuable whose QR identifier is "Disabled" or "Archived"
  When I scan its QR code
  Then the page shows "This QR code is not active"
  And no message form is shown
  And no item or owner information is shown

Scenario: Scan an unknown QR
  Given a QR identifier that does not match any valuable
  When I scan it
  Then the page shows "This QR code is not active"
  And the page is identical to the one shown for a disabled QR
```

### 3.2 Helpdesk, Admin and chain-of-custody visibility

#### US-10 – Create a Helpdesk ticket
As a student, I want to raise a support ticket with a category and priority, so that the right team can help me.
**Traces to:** FR-4.1, FR-4.2, FR-4.3

```gherkin
Scenario: Create a ticket with all required details
  Given I am signed in and on the "New ticket" page
  When I enter a subject, choose the category "Wi-Fi", choose priority "High" and enter a description
  And I submit the form
  Then a ticket is created with status "Open"
  And it is given a unique reference number that is shown on screen

Scenario: Reject a ticket without a subject
  Given I am on the "New ticket" page
  When I leave the subject empty and submit the form
  Then the message "Subject is required" is shown
  And no ticket is created
```

#### US-11 – Track my ticket and reply to the agent
As a student, I want to see my ticket's status and exchange messages with the agent, so that I know what is happening and can give more details.
**Traces to:** FR-4.4, FR-4.5, FR-4.7, FR-5.1

```gherkin
Scenario: See the current status of my ticket
  Given I have a ticket with status "In Progress"
  When I open "My tickets"
  Then the ticket is listed with its reference number and status "In Progress"

Scenario: Agent asks for more information
  Given an agent changes my ticket to "Awaiting User" and sends a message
  Then a notification about my ticket appears in my notifications
  And the agent's message is shown in the ticket thread
  When I reply in the thread
  Then my reply appears below the agent's message with the time it was sent
```

#### US-12 – View the agent queue
As a helpdesk agent, I want a queue of unassigned and assigned tickets, so that no request is missed.
**Traces to:** FR-6.1, FR-6.2

```gherkin
Scenario: Agent sees unassigned tickets
  Given 3 open tickets have no assignee
  When I open the agent queue and select "Unassigned"
  Then exactly those 3 tickets are listed with reference number, category, priority and age

Scenario: Student cannot open the agent queue
  Given I am signed in as a student
  When I open the agent queue address
  Then the message "You do not have access to this page" is shown
```

#### US-13 – Assign a ticket and update its status
As a helpdesk agent, I want to assign a ticket and update its status, so that work is owned and the student is kept informed.
**Traces to:** FR-6.3, FR-6.4, FR-4.7

```gherkin
Scenario: Assign a ticket to a team
  Given an unassigned ticket
  When I assign it to the "IT Support" team
  Then the ticket shows assignee "IT Support"
  And it moves from the Unassigned list to the Assigned list

Scenario: Resolve a ticket
  Given an assigned ticket with status "In Progress"
  When I change its status to "Resolved"
  Then the ticket status is "Resolved"
  And the student receives an in-app notification of the change
```

#### US-14 – Receive a found item into a collection point
As a custodian, I want to record when a found item is handed in, so that its custody history starts at the collection point.
**Traces to:** FR-10.2, FR-10.5, NFR-08

```gherkin
Scenario: Record receipt of a found item
  Given I am assigned as custodian for the "Balme Library" collection point
  And a found-item post with custody state "Awaiting Drop Off"
  When I record receipt of the item with a condition note "Screen cracked"
  Then the custody state becomes "Held at Collection Point"
  And a custody event is saved with the item, collection point, my ID, the time and the note

Scenario: Custodian of another point cannot receive the item
  Given I am a custodian only for the "JQB" collection point
  When I try to record receipt at "Balme Library"
  Then the action is rejected with "You are not a custodian for this collection point"
  And no custody event is saved
```

#### US-15 – Transfer and release an item
As a custodian, I want to record transfers and release an item only after the claim is approved, so that it goes to the right person.
**Traces to:** FR-10.3, FR-10.6, FR-10.8

```gherkin
Scenario: Transfer an item between collection points
  Given an item "Held at Collection Point" at "Balme Library"
  When I record a transfer to "JQB" with the receiving custodian named
  Then the custody state becomes "In Transfer"
  And a custody event records both custodians, both points and the time

Scenario: Release is blocked without an approved claim
  Given an item "Ready for Collection" with no approved claim
  When I try to mark it "Released to Owner"
  Then the action is rejected with "An approved claim is required before release"

Scenario: Release with an approved claim
  Given an item "Ready for Collection" with an approved claim
  When I mark it "Released to Owner"
  Then a release record is saved with my ID, the time and a release reference
  And the claimant receives an in-app notification that the item was released
```

#### US-16 – See limited custody status for my own item
As an owner, I want to see where my claimed item is, so that I know when and where to collect it, without seeing other people's custody records.
**Traces to:** FR-3.5, FR-10.7

```gherkin
Scenario: Claimant sees the collection point
  Given my claim on a found item is approved
  And the item is "Ready for Collection" at "Balme Library"
  When I open the item
  Then the page shows custody state "Ready for Collection" and collection point "Balme Library"
  And custodian names and condition notes are not shown

Scenario: Other students cannot see custody details
  Given I have no claim on an item that is in custody
  When I open that item
  Then no custody state or custody history is shown
```

#### US-17 – Manage collection points
As an administrator, I want to create, activate and deactivate collection points, so that custodians only use approved locations.
**Traces to:** FR-10.1

```gherkin
Scenario: Create a collection point
  Given I am signed in as an administrator
  When I create a collection point named "Balme Library Desk"
  Then it appears in the collection-point list with status "Active"

Scenario: A deactivated point cannot receive items
  Given the collection point "JQB" is deactivated
  When a custodian tries to record receipt at "JQB"
  Then the action is rejected with "This collection point is not active"
```

#### US-18 – Monitor the platform from the admin dashboard
As an administrator, I want to see reunited items, ticket performance and posts needing moderation, so that I can manage the service.
**Traces to:** FR-7.1, FR-7.2, FR-7.3, FR-7.4, FR-7.5

```gherkin
Scenario: Dashboard shows the key figures
  Given 12 items have status "Resolved" and 30 tickets were resolved this month
  When I open the admin dashboard
  Then it shows "Items reunited: 12"
  And it shows the number of tickets resolved and the average response time

Scenario: Reported posts appear for moderation
  Given a post has been reported
  When I open the moderation list
  Then the reported post is listed with the reason given
```

#### US-19 – Highlight tickets at risk of missing their target
As a helpdesk agent, I want tickets close to their response target highlighted, so that I deal with them first.
**Traces to:** FR-6.5, FR-4.6

```gherkin
Scenario: Ticket near its response target is flagged
  Given a "High" priority ticket with a response target of 4 hours
  And it has been open for 3 hours 30 minutes with no agent reply
  When I open the agent queue
  Then the ticket is marked "At risk"
  And it is listed above tickets that are not at risk

Scenario: Student sees the expected response time
  Given I create a "High" priority ticket
  Then the ticket page shows "Expected response within 4 hours"
```

### 3.3 Authentication, lost-item matching and anonymous messaging

#### US-20 – Register with a UG email
As a student, I want to register with my University of Ghana email address, so that only members of the UG community can use UniFind.
**Traces to:** FR-1.1, FR-1.3

```gherkin
Scenario: Register with a valid UG email
  Given I am on the registration page
  When I enter a valid University of Ghana email address and a password that meets the password rules
  And I submit the form
  Then an account is created for that email address
  And I am taken to the sign-in page with the message "Account created"

Scenario: Reject a non-UG email
  Given I am on the registration page
  When I enter an email address that is not a University of Ghana address
  And I submit the form
  Then the message "Use your University of Ghana email address" is shown
  And no account is created
```

#### US-21 – Sign in and sign out
As a student, I want to sign in and sign out, so that my posts, claims, tickets and conversations stay under my account.
**Traces to:** FR-1.2, FR-1.3

```gherkin
Scenario: Sign in with correct details
  Given I have a registered account
  When I enter my email address and correct password
  Then I am taken to my dashboard

Scenario: Sign in with a wrong password
  Given I have a registered account
  When I enter my email address and a wrong password
  Then the message "Incorrect email or password" is shown
  And I stay on the sign-in page

Scenario: Sign out
  Given I am signed in
  When I select "Sign out"
  Then I am taken to the sign-in page
  And pressing the browser back button does not show my dashboard
```

#### US-22 – Protect private pages
As a student, I want protected pages and my private records blocked from other people, so that my claims, tickets and messages stay private.
**Traces to:** FR-1.4, NFR-05

```gherkin
Scenario: Visitor opens a protected page
  Given I am not signed in
  When I open the "My tickets" page
  Then I am redirected to the sign-in page

Scenario: Student requests another user's claim
  Given I am signed in as a student
  When I request a claim that belongs to another user
  Then the message "You do not have access to this page" is shown
  And no details of that claim are returned
```

#### US-23 – Search for a lost item
As an owner, I want to search found-item posts with keywords, so that I can quickly check whether someone has found my item.
**Traces to:** FR-3.3, NFR-03

```gherkin
Scenario: Search returns matching posts
  Given found-item posts exist, including one titled "Black HP laptop"
  When I search for "HP laptop"
  Then the "Black HP laptop" post appears in the results
  And only posts whose title or description contains the search words are shown
  And the results appear within 2 seconds

Scenario: Search finds nothing
  Given no post matches "red umbrella"
  When I search for "red umbrella"
  Then the message "No items match your search" is shown
  And a link to create a lost-item post is shown
```

#### US-24 – Filter posts
As an owner, I want to filter posts by type, category and date, so that I only see items that could be mine.
**Traces to:** FR-3.4

```gherkin
Scenario: Apply several filters
  Given lost and found posts exist in several categories and dates
  When I set type to "Found", category to "Electronics" and the date range to the last 7 days
  Then only found posts in Electronics dated within the last 7 days are shown
  And the result count matches the number of posts shown

Scenario: Clear filters
  Given filters are applied
  When I select "Clear filters"
  Then all posts are shown again
```

#### US-25 – Message an owner from a QR page
As a finder, I want to message the owner from the QR contact page, so that I can return the valuable without sharing my contact details.
**Traces to:** FR-9.1, FR-9.2, FR-9.3, FR-8.6

```gherkin
Scenario: Finder messages the owner of an active QR
  Given a valuable with an Active QR identifier
  When a finder scans the QR and sends the message "I found your bag at the Balme Library"
  Then a conversation is created with a system-generated conversation ID
  And the owner receives an in-app notification of a new finder message
  And the finder sees no owner name, email address, phone number or student ID

Scenario: Disabled QR cannot start a conversation
  Given a valuable whose QR identifier is Disabled
  When a finder scans the QR
  Then the page shows "This QR code is not active"
  And no message form is shown
```

#### US-26 – Message the finder from a found-item post
As an owner, I want to message the finder from a found-item post, so that we can arrange a return without exchanging personal details.
**Traces to:** FR-9.1, FR-9.2

```gherkin
Scenario: Owner starts a conversation from a listing
  Given a found-item post created by a finder
  And I am signed in as a student
  When I select "Message finder" and send a message
  Then a conversation opens between me and the finder
  And neither participant's email address, phone number or student ID appears in the conversation
```

#### US-27 – Block or report a conversation
As a conversation participant, I want to block or report the other person, so that I can stop unwanted or harmful messages.
**Traces to:** FR-9.4

```gherkin
Scenario: Owner blocks a finder
  Given an open conversation between an owner and a finder
  When the owner selects "Block"
  Then the conversation status becomes Blocked
  And the finder's next message is rejected with "You can no longer message in this conversation"

Scenario: Owner reports a conversation
  Given an open conversation
  When the owner selects "Report" and gives a reason
  Then the conversation appears in the administrator moderation queue with the reason
```

#### US-28 – Close a conversation after recovery
As an owner, I want to close a conversation once I have my item back, so that no further contact can happen.
**Traces to:** FR-9.5

```gherkin
Scenario: Owner closes a conversation
  Given an open conversation about my valuable
  When I select "Close conversation"
  Then the conversation status becomes Closed
  And the message box is hidden for both participants
  And the earlier messages are still visible as read-only
```

#### US-29 – Keep messages private
As a student, I want only the participants and authorised administrators to see my messages, so that my conversations stay private.
**Traces to:** FR-9.6, NFR-05

```gherkin
Scenario: Non-participant tries to open a conversation
  Given a conversation between an owner and a finder
  When another signed-in student opens that conversation's link
  Then the message "You do not have access to this conversation" is shown
  And no message content is returned

Scenario: Administrator opens a reported conversation
  Given a conversation has been reported
  When an authorised administrator opens it from the moderation queue
  Then the messages are shown to the administrator
  And an access log entry is saved with the administrator's ID and the time
```

### 3.4 Data and workflow inputs

#### Key data entities

| Entity | Key fields | Notes |
|---|---|---|
| User | user_id, UG email, password_hash, role (student, staff, agent, admin), created_at | Password stored only as a salted hash (NFR-04) |
| Custodian assignment | user_id, collection_point_id, assigned_by, assigned_at | A permission, not a separate role |
| Post | post_id, type (Lost/Found), title, category, location, date, description, image, status, created_by | Status: Lost, Found, Claimed, Resolved, Archived |
| Claim | claim_id, post_id, claimant_id, private_proof, status, decided_by, decided_at | Proof never shown publicly |
| Valuable | valuable_id, owner_id, nickname, category, description, photo, status | Status: Active, Reported Missing, Recovered, Disabled, Archived |
| QR identifier | qr_id (random, unguessable), valuable_id, state, created_at | One active QR per valuable (FR-8.3) |
| QR scan event | scan_id, qr_id, timestamp, outcome | No finder identity stored (FR-8.7) |
| Conversation | conversation_id, source (QR or post), owner_id, finder_ref, status | Status: Open, Blocked, Closed |
| Message | message_id, conversation_id, sender_ref, body, sent_at | Visible only to participants and authorised admins |
| Report / access log | report_id, conversation_id, reason, admin_id, accessed_at | Every admin access is logged (NFR-08) |
| Ticket | ticket_id, reference_no, requester_id, subject, category, priority, status, assignee, response_target, created_at | Status: Open, In Progress, Awaiting User, Resolved, Closed |
| Ticket message | message_id, ticket_id, sender_id, body, sent_at | |
| Collection point | point_id, name, active | Locations still to be confirmed (SRS 5.3) |
| Custody event | event_id, post_id, event_type, from_point, to_point, sending_custodian, receiving_custodian, condition_note, timestamp | Append-only; never edited or deleted |
| Release record | release_id, post_id, claim_id, custodian_id, release_reference, released_at | Requires an approved claim |
| Notification | notification_id, user_id, type, related_id, read, created_at | In-app only in this release |

#### Helpdesk ticket workflow

`Open → In Progress → Awaiting User (optional, can repeat) → In Progress → Resolved → Closed`

Every status change is saved with the time and the user who made it, so response times can be measured (FR-7.4).

#### Custody workflow and history data

`Awaiting Drop Off → Held at Collection Point → In Transfer → Held at Collection Point → Ready for Collection → Released to Owner → Archived`

Each step is a new custody event. The current state is read from the latest valid event, never stored by overwriting the old one (FR-10.4).

#### US-30 – Keep an unbroken custody history
As an administrator, I want every custody change saved as a new event in time order, so that any dispute about an item can be traced.
**Traces to:** FR-10.4, NFR-07, NFR-08

```gherkin
Scenario: Custody history is shown in order
  Given an item was received, transferred and then released
  When I open its custody history
  Then 3 events are listed from oldest to newest
  And each event shows the custodian, collection point and time

Scenario: Custody events cannot be edited
  Given a saved custody event
  When anyone tries to edit or delete it
  Then the action is rejected
  And the event is unchanged
```

#### US-31 – View my activity history
As a student, I want one page listing my posts, claims, tickets and conversations, so that I can follow everything I have started.
**Traces to:** FR-5.4, FR-2.4

```gherkin
Scenario: Activity history lists my items newest first
  Given I have created a post, submitted a claim and opened a ticket
  When I open "My activity"
  Then all 3 are listed with their current status, newest first
  And items belonging to other users are not listed
```

---

## 4. Non-functional requirements (ISO 25010)

| ID | ISO 25010 category | Requirement | Metric and threshold | Validation method |
|---|---|---|---|---|
| NFR-01 | Usability – Learnability and Operability | Students and staff can complete the core journeys without help (SRS NFR-1). | At least 9 of 10 representative test users (≥ 90%) complete each task without facilitator help: create a lost/found post, submit a claim, create a ticket, register a valuable, send a QR finder message. | Moderated usability test with 10 UG students and staff using a written task script; completion recorded per task in the test report. |
| NFR-02 | Performance efficiency – Time behaviour | Main pages load quickly under normal load (SRS NFR-2). | 95th-percentile load time ≤ 3 s for main pages (dashboard, listings, item detail, ticket list), measured over ≥ 100 requests. | Load test (e.g. k6 or JMeter) in the test environment using the normal-load profile in the test plan; report the p95 per page. |
| NFR-03 | Performance efficiency – Time behaviour | Search and filter results return quickly (SRS NFR-2). | 95th-percentile response time ≤ 2 s for search and filter requests, measured over ≥ 100 requests. | Load test of the search and filter endpoints with seeded posts; report the p95. Also checked in the US-23 acceptance scenario. |
| NFR-04 | Security – Confidentiality | Passwords are stored using a one-way salted hash (SRS NFR-3). | 100% of stored passwords are salted hashes (e.g. bcrypt or Argon2); 0 plaintext or reversibly encrypted passwords. | Code review of the authentication module, plus inspection of test accounts in the database. |
| NFR-05 | Security – Confidentiality | Authorisation is enforced server-side, so a user cannot retrieve another user's ticket, claim, valuable, conversation or private custody details (SRS NFR-3, FR-1.4, FR-9.6, FR-10.7). | 0 successful cross-user retrievals across all 5 record types; every such request returns 403 (or 401 when signed out) with no record data in the response. | Automated API authorisation tests with two test accounts trying to access each other's records, run in CI on every pull request. |
| NFR-06 | Security – Confidentiality (privacy) | Public QR pages and conversations do not reveal personal data (SRS NFR-4, FR-8.6, FR-8.8, FR-9.2). | 0 occurrences of the owner's name, email, phone number, student ID or exact address in the rendered page or API responses, for active, disabled and unknown QR identifiers and in owner–finder conversations. | Privacy test: seed an owner with known personal values, scan test QRs in each state and open a conversation, then search the page HTML and network responses for those values. |
| NFR-07 | Reliability – Fault tolerance | Acknowledged data is never lost, and custody events are never partly saved (SRS NFR-5). | 100% of acknowledged posts, tickets, messages and custody events are still present after page refresh; 0 partial custody records when a write fails. | Integration tests: submit each record type, reload and check. Fault-injection test: interrupt a custody write mid-transaction and confirm it was either saved once or rejected with an error. |
| NFR-08 | Security – Accountability | Key actions leave a timestamped audit trail (SRS NFR-6). | 100% of QR state changes, custody events, release records and administrator access to reported conversations are logged with actor and timestamp; an administrator can retrieve an item's custody history in chronological order. | Automated test performs each audited action and checks the audit log entry; manual check that the custody history view matches the event order. |
| NFR-09 | Portability – Adaptability | Core journeys work across the supported browsers and screen sizes (SRS NFR-7). | All core journeys pass on the current and previous major versions of Chrome, Edge, Firefox and Safari at 360 px, 768 px and 1280 px widths (24 configurations). | Cross-browser test matrix (Playwright or manual checklist) with results recorded per configuration. |

---

## 5. Prioritised backlog

**Method:** MoSCoW.

**Rationale:** the team needs to agree a minimum viable release for the Week 8 prototype and Week 12 demo. MoSCoW separates what the release cannot ship without (Must) from what can slip (Should/Could) in a way every member can apply consistently. We did not use WSJF because the team has no reliable estimates of job size or cost of delay yet.

**Rules applied:**
- **Must:** core journeys plus the privacy and custody controls the three new features depend on.
- **Should:** important, but the release still works without it.
- **Could:** nice to have.
- **Won't (this release):** SRS future enhancements (SRS Section 6).

Each backlog item groups the user stories that deliver it. All 31 stories (US-01 to US-31) appear exactly once.

| Rank | Stories | Backlog item | Priority | Reason |
|---|---|---|---|---|
| 1 | US-20, US-21, US-22 | Register and sign in with UG email; protected pages (FR-1.1–1.4) | Must | Every other journey depends on identity and access control |
| 2 | US-01, US-02, US-23 | Create and search lost/found posts (FR-3.1–3.4) | Must | Core Lost & Found value |
| 3 | US-03 | Submit and track a private claim (FR-3.6) | Must | Needed before any item can be released |
| 4 | US-10, US-11 | Create and track a Helpdesk ticket with a reference number (FR-4.1–4.4, 4.7) | Must | Core Helpdesk value |
| 5 | US-12, US-13 | Agent ticket queue, assignment and status updates (FR-6.1–6.4) | Must | Tickets cannot be resolved without it |
| 6 | US-05, US-06 | Register a valuable and generate a QR label (FR-8.1–8.4) | Must | First of the three committed additions |
| 7 | US-07, US-08, US-09 | Privacy-safe QR finder page, including disabled/unknown QR (FR-8.5–8.8) | Must | Privacy is a hard constraint (NFR-06) |
| 8 | US-25, US-26, US-28 | Anonymous owner–finder messaging (FR-9.1–9.2, 9.5) | Must | Second committed addition; depends on 6–7 |
| 9 | US-14, US-15, US-30 | Record custody receipt, transfer and release with an approved claim (FR-10.2–10.6) | Must | Third committed addition; prevents release to the wrong person |
| 10 | US-16 | Role-based restrictions on custody records (FR-10.7) | Must | Protects private custody data |
| 11 | US-04 | In-app notifications for tickets, claims, posts and messages (FR-5.1–5.3, 9.3, 10.8) | Should | Improves response times; the release works without real-time alerts |
| 12 | US-27, US-29 | Report or block a conversation (FR-9.4, 9.6) | Should | Safety control; low expected volume at launch |
| 13 | US-17 | Admin manages collection points (FR-10.1) | Should | Can be seeded manually for the first release |
| 14 | US-31 | User dashboard and activity history (FR-2.1–2.5, 5.4) | Should | Convenience; the information exists elsewhere |
| 15 | US-18 | Admin dashboard: statistics, response times, moderation (FR-7.1–7.5) | Should | Monitoring value; not needed by end users |
| 16 | US-19 | SLA-at-risk ticket highlighting; expected response times (FR-6.5, 4.6) | Could | Useful once ticket volume grows |
| 17 | US-24 | Filter posts by type, category and date (FR-3.4) | Could | Search alone covers the minimum |
| 18 | – | Email/SMS alerts, AI matching, live chat, campus map, dark mode | Won't (this release) | Listed as future enhancements in SRS Section 6 |

---

## 6. Context map

### 6.1 System context

Who uses UniFind and which external systems it depends on.

![UniFind system context](images/system-context.png)

- **System boundary:** everything inside UniFind: accounts and roles, Lost & Found posts and claims, Helpdesk tickets and agent queue, valuable and QR registration, anonymous messaging, custody records, in-app notifications and admin dashboards.
- **Actors:** students and staff (as owners and claimants), finders (who may be unregistered when scanning a QR), helpdesk agents, custodians (an admin-assigned permission, not a separate public role) and administrators.
- **External systems:** the UG email/authentication service (method to be confirmed, SRS 5.3), an email/SMS gateway (future release; in-app only for now) and physical QR label printing (UniFind only produces the label file).
- **Outside the boundary:** physical collection points and identity checks at release are real-world processes. UniFind records them but does not perform them.

### 6.2 Bounded contexts

The system is split into bounded contexts, which are also the module structure in [`src/`](../src).

![UniFind bounded context map](images/bounded-context-map.png)

**Legend:** OHS/PL = Open Host Service / Published Language; C/S = Customer/Supplier (arrow points to the customer); CF = Conformist; events = domain events.

| Bounded context | Owns | Relationship to others |
|---|---|---|
| Identity & Access | Users, roles (student, staff, agent, admin), custodian permissions, sign-in | Upstream to every context through an Open Host Service with a published identity/role model. Sits behind an Anti-Corruption Layer facing the external UG authentication service, so a change of provider doesn't leak into the domain. |
| Lost & Found | Lost/found posts, search and filters, claims and claim approval | Supplier to Chain of Custody (an approved claim is required before release, FR-10.6) and to Messaging (conversations from found-item listings). Reads custody state for item detail (FR-3.5). |
| Valuables & QR | Valuable registrations, QR identifiers and states, scan audit events | Supplier to Messaging: an active QR opens an anonymous conversation (FR-9.1). Exposes only privacy-safe item data publicly (FR-8.6). |
| Messaging | Anonymous conversations, routing, block/report, closure | Customer of Valuables & QR and Lost & Found. Never receives contact details, only system-generated conversation IDs (FR-9.2). |
| Chain of Custody | Collection points, append-only custody events, release records | Customer of Lost & Found (claim approval). Feeds custody state back to item detail and audit data to Admin & Reporting. |
| Helpdesk | Tickets, reference numbers, states, agent queue, SLA tracking | Independent core context; uses Identity for roles. |
| Notifications | In-app notifications | Downstream of all contexts through domain events (published language); a future email/SMS gateway plugs in here only. |
| Admin & Reporting | Statistics, moderation queue, performance dashboards | Conformist, read-only consumer of the other contexts' data. |

### 6.3 Key interactions

1. **QR return:** a finder scans a QR label → Valuables & QR checks the QR is active and logs the scan → the finder sees a privacy-safe page → Messaging opens an anonymous conversation → Notifications alerts the owner.
2. **Found item to release:** a finder posts a found item → a custodian records receipt at a collection point → the owner submits a claim → claim approved in Lost & Found → custodian records release in Chain of Custody → the owner is notified.
3. **Helpdesk ticket:** a student creates a ticket → the agent queue receives it → the agent assigns it and updates its status → Notifications alerts the student → the ticket is resolved and closed.
4. **Sign-in:** a user signs in → Identity & Access verifies the UG email through the Anti-Corruption Layer → the role decides which contexts and data they can reach.

---

## 7. Contributions

| Section | Author |
|---|---|
| Introduction, stakeholder register, backlog, consolidation | Erin |
| User stories 3.1 (US-01 to US-09) | Faa-ez |
| User stories 3.2 (US-10 to US-19) | Rophel |
| User stories 3.3 (US-20 to US-29) | Franklin |
| Data and workflow inputs 3.4 (US-30 to US-31) | Ileme |
| Non-functional requirements | Richie |
| Context map | Nesta |

AI use for this milestone is disclosed in [`ai-use.md`](ai-use.md#m1--requirements).
