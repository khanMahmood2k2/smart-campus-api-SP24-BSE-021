# FIXES

## Bug 1: Syntax error in ServiceRequest schema
- File: src/models/ServiceRequest.js
- Why it happened: A comma was missing after the `priority` field, so the file could not be parsed and the app would not start.
- Fix: Added the missing comma.

## Bug 2: requireAdmin let everyone in
- File: src/middleware/auth.js
- Why it happened: `req.user.role = 'admin'` is an assignment, not a comparison, so it was always true and even made the user an admin.
- Fix: Changed it to `===`.

## Bug 3: Unresolved stats counted Closed requests
- File: src/routes/requests.js
- Why it happened: The aggregation only excluded `Resolved` (`$ne`), but Closed is also a finished status.
- Fix: Used `$nin: ['Resolved', 'Closed']`.

## Bug 4: Status could skip steps
- File: src/utils/workflow.js
- Why it happened: `canTransition` returned `next > current`, which allowed jumping several steps forward.
- Fix: Now requires `next === current + 1`.

## Bug 5: Any student could read any request
- File: src/routes/requests.js
- Why it happened: `GET /api/requests/:id` never called the owner-or-admin check that PUT and DELETE use.
- Fix: Added `isOwnerOrAdmin` check returning 403.

## Bug 6: Error handler leaked stack traces and invalid ids returned 500
- File: src/middleware/errorHandler.js
- Why it happened: The response always included `err.stack` and the raw message, and Mongoose `CastError` (invalid id) was treated as a server error.
- Fix: Removed the stack, return a generic message for 5xx, and map `CastError`/`ValidationError` to 400.

## Bug 7: Password hash returned in user responses
- File: src/models/User.js
- Why it happened: Register, login and `/me` serialize the user document, including the `password` hash.
- Fix: Added a `toJSON` transform that deletes `password`.

## Warning 8: Mongoose duplicate index warning
- File: src/models/User.js
- Why it happened: `email` was declared unique both in the field (`unique: true`) and again with `userSchema.index(...)`.
- Fix: Removed the redundant `userSchema.index` call.
