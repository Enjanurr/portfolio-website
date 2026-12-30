// TODO: Confirm the client's permission before publishing this case study.

export const PICKLE_COURT_CASE_STUDY = {
  title: "Pickle Court",
  summary:
    "A pickleball court booking web app built for a real client who runs courts, supporting bookers (players), court owners, and admins.",
  roles:
    "Players browse and book courts; each court owner manages only their own venue and courts; admins manage the entire system.",
  // TODO: replace with a screenshot of an owner viewing their own venue, and confirm the PHP rates are demo values before publishing.
  image: "/pickle-court.png",
  imageAlt:
    "Pickle Court owner portal availability grid showing hourly court slots and statuses",
  whatIBuilt: [
    "Live availability grid showing open, held, reserved, and blocked hours across courts.",
    "Booking flow for open hours, including non-consecutive hours on the same court.",
    "15-minute reservation hold while payment is being completed.",
    "Payment receipt upload reviewed by the owner with approve and reject actions.",
    "Owner tools for managing courts, rates, walk-ins, maintenance blocks, and the payment queue.",
  ],
  hardParts: [
    "Preventing double-booking at the database level with a PostgreSQL constraint.",
    "Cookie-based JWT authentication with refresh token rotation and reuse detection.",
    "Per-owner data isolation checked on the server for every request.",
    "Role-based access control separating players, court owners, and admins.",
    "Automated tests run against a real database.",
    "Planning and maintenance documentation for handover and ongoing updates.",
  ],
  stack: [
    "React",
    "Vite",
    "Express",
    "PostgreSQL",
    "Supabase",
    "Private File Storage",
  ],
  status:
    "Running locally and being prepared for the client's launch. Live demo on request.",
  // TODO: Replace with a screen recording or walkthrough clip when ready.
  recordingNote:
    "Walkthrough recording coming soon — live demo available on request.",
  // TODO: [PLACEHOLDER] Add GitHub URL only after confirming the repository is yours to share.
  githubUrl: undefined as string | undefined,
} as const;
