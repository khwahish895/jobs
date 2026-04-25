# Security Specification: Nexus Jobs

## Data Invariants
- Users must have a profile in the `/users` collection to act as seekers or recruiters.
- Jobs must belong to a valid recruiter.
- Applications must link a seeker to a valid job.
- Only recruiters can create jobs.
- Only seekers can apply for jobs.

## The Dirty Dozen Payloads (Red Team Test Cases)

1. **Identity Theft (Profile)**: Attempt to update another user's profile metadata (role, skills).
2. **Role Escalation**: seeker attempts to change their role to 'admin' or 'recruiter'.
3. **Ghost Job**: seeker attempts to create a job listing.
4. **Job hijacking**: Recruiter A attempts to edit Job B (owned by Recruiter B).
5. **Shadow Field Injection**: Adding an `isVerified: true` field to a job document when creating it.
6. **Orphaned Application**: Creating an application for a non-existent Job ID.
7. **Application Sniffing**: seeker A attempts to list/read Application B (owned by seeker B).
8. **Recruiter Sniffing**: Recruiter A attempts to read applications for Job B (owned by Recruiter B).
9. **Timestamp Manipulation**: Providing a future `postedAt` timestamp from the client.
10. **ID Poisoning**: Creating a job with a 2MB string as the document ID.
11. **Status Hijacking**: seeker attempts to change application status from 'applied' to 'shortlisted'.
12. **Blanket Read Attack**: Unauthenticated user attempts to list all user emails.

## Test Runner (Logic Verification)
We will enforce these using the `isValid[Entity]` pattern and `affectedKeys().hasOnly()`.
