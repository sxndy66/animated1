# API and Server Actions

## Public Route

### GET `/api/health`

Returns service health JSON.

## Server Actions

Server actions live in `lib/actions`.

- `createSemesterAction`
- `getSemestersAction`
- `getArrearsAction`
- `updateArrearAction`
- `getAttendanceAction`
- `createAttendanceAction`
- `updateAttendanceAction`
- `getNotesAction`
- `createNoteAction`
- `getNotificationsAction`

All mutation actions validate input with Zod, sanitize text, and rely on Supabase RLS.
