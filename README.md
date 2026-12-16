# Visitor Registration Wizard with Status Board

[Live Demo](https://visitor-registration-wizard.vercel.app/)


Register visitors, review their details and manage each visit from one screen. The status board lets you simulate the host's decision and handle check-in and check-out.

The app uses Angular 22, TypeScript and SCSS. It runs entirely in the browser with a small list of sample employees. **Refreshing the page clears all visits.**

## Prerequisites

You only need a browser to use the deployed app.

To run the project locally, install **npm** and **one** of the following [Node.js versions supported by Angular 22](https://angular.dev/reference/versions).

| Node.js release | Minimum version in that release |
| --- | --- |
| 22.x | 22.22.3 |
| 24.x (recommended) | 24.15.0 |
| 26.x | 26.0.0 |

This project was tested with **Node.js 24.24.0** and **npm 11.21.3**.

Check your installed versions before running the setup commands.

```sh
node --version
npm --version
```

## Run locally

### 1. Get the source code

If you already have a copy of the project, open a terminal in the folder containing `package.json` and skip to step 2. Otherwise, use Git to clone the repository.

```sh
git clone https://github.com/roudrini-mukherjee/visitor-registration-wizard.git
cd visitor-registration-wizard
```

### 2. Install dependencies

`npm ci` installs the package versions recorded in `package-lock.json`, including the project's Angular CLI.

```sh
npm ci
```

### 3. Start the app

`npx ng serve` uses the project's Angular CLI to start a local development server. No global Angular CLI installation is required.

```sh
npx ng serve
```

Open [localhost:4200](http://localhost:4200) in your browser. Keep the terminal running while you use the app. Press `Ctrl+C` to stop the server.

## Try a visit

1. Enter a name with at least three characters and a ten-digit contact number. The optional `+91` prefix is supported.
2. Select a purpose, search for a host by name and choose an employee from the results.
3. Review the details. Use **Edit** to change either section. The wizard keeps the other section's values.
4. Select **Submit**. The new visit appears as **Pending** and the form resets for the next visitor.

## Visit status

| Current status | Available action | Result |
| --- | --- | --- |
| Pending | Approve | Approved |
| Pending | Reject | Denied |
| Approved | Check In | Checked in |
| Checked in | Check Out | Checked out |

Denied and checked-out visits have no further actions. The **All** filter includes every visit. **Pending** shows visits awaiting a decision. **On premises** counts only visitors who have checked in and have yet to check out.

To try the filters, start with an empty board. Register two visitors and approve one while viewing **Pending**. The approved visitor leaves that list. Switch to **All** and select **Check In** for that visitor. The counts should now be **All 2**, **Pending 1** and **On premises 1**.

## Implementation

- `VisitorWizard` uses Reactive Forms for validation and keeps the form values while switching steps.
- `VisitService` stores visits in an Angular signal. It checks each requested status change against the allowed actions before updating a visit.
- `StatusBoard` uses computed signals to derive the filtered lists and counts from the visits. It uses the same action rules as the service to decide which buttons to show.

## Tests and production build

Run these commands from the project root. If the development server is still running, use a second terminal.

Run the test suite once with Vitest.

```sh
npx ng test --watch=false
```

The tests cover component creation, the page heading, registration, unique visit IDs, the check-in and check-out flow, and invalid status changes.

Create a production build.

```sh
npm run build
```

The generated files are under `dist/visitor-registration-wizard/`.
