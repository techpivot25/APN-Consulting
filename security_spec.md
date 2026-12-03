# APN Consulting Blog CMS Security Specification (Phase 0)

## 1. Data Invariants
1. **Admin-Only CMS Mutation & Editorial Visibility**: Only verified administrators (`email_verified == true` and either primary owner `jobhatia78@gmail.com` or an existing UID in `/admins/{uid}`) may create, edit, schedule, publish, unpublish, or delete `/blogs/{blogId}` documents, or read `/blogs/{blogId}` documents whose `status` is `'draft'` or `'scheduled'`.
2. **Zero Unauthenticated Writes**: Unauthenticated and non-admin clients have zero write access across all collections (`/blogs`, `/blogAnalytics`, `/admins`, `/siteMeta`, and catch-all deny).
3. **Analytics Isolation**: All engagement analytics (`/blogAnalytics/{blogId}`) are readable and writable exclusively by verified administrators.
4. **PII & Admin Roster Isolation**: `/admins/{adminUid}` stores administrator emails and can only be read by the primary owner or the matching authenticated admin UID; only the primary owner may add or remove admin entries.
5. **Immutable Identity & Server Timestamps**: `id`, `authorId`, and `createdAt` cannot be modified after creation; `createdAt` (on create) and `updatedAt` (on create & update) must strictly equal `request.time`.
6. **Bounded Strings & Arrays**: Every string, slug, ID, and array (`introParagraphs`, `sections`, `dailyViews`) is strictly type-checked and bounded in length.

## 2. Adversarial "Dirty Dozen" Payloads (All Must Yield PERMISSION_DENIED)
1. **Unauthenticated Blog Create**: Anonymous client attempts `setDoc(/blogs/hack-1, { ...validPost, status: 'published' })`.
2. **Non-Admin Signed-In User Blog Create**: Verified user `user@example.com` (not in `/admins` and not `jobhatia78@gmail.com`) attempts `setDoc(/blogs/unauth-1, ...)` -> Denied by `isAdmin()`.
3. **Unverified Admin Email Spoof**: Token with `email: 'jobhatia78@gmail.com'` and `email_verified: false` attempts read of draft or write -> Denied by `isVerifiedEmail()`.
4. **Public Draft Listing Bypass**: Unauthenticated visitor executes `getDocs(collection(db, 'blogs'))` without `where('status', '==', 'published')` -> Denied because `allow list` checks `resource.data.status == 'published' || isBootstrappedAdmin()`.
5. **Direct Draft Read by ID**: Non-admin executes `getDoc(doc(db, 'blogs', 'testing-coe-atf-draft'))` -> Denied by `resource.data.status == 'published' || isAdmin()`.
6. **Shadow Field Injection ("Ghost Field")**: Admin attempts `setDoc` or `updateDoc` adding `{ isFeaturedOverride: true }` -> Denied by `keys().hasOnly(...)` / `affectedKeys().hasOnly(...)`.
7. **AuthorId Spoofing on Create**: Secondary admin creates post with `authorId: 'someone-else-uid'` -> Denied by `incoming().authorId == request.auth.uid`.
8. **Immortal Field Tampering**: Admin attempts update modifying `createdAt`, `authorId`, or `id` -> Denied by immutability & `affectedKeys().hasOnly(...)`.
9. **Client Timestamp Forgery**: Admin submits `updatedAt: new Date('2099-01-01')` instead of `serverTimestamp()` -> Denied by `incoming().updatedAt == request.time`.
10. **ID Poisoning / Oversized Document ID**: Admin attempts write at `/blogs/${'a'.repeat(300)}` or `/blogs/bad$id` -> Denied by `isValidId(blogId)`.
11. **Oversized Array / String Exhaustion**: Payload with `title` > 240 chars or `introParagraphs` > 30 items -> Denied by `.size()` guards.
12. **Self-Promotion to Admin**: Verified non-admin attempts `setDoc(/admins/${uid}, { uid, email, displayName: 'Fake', addedBy: uid, createdAt: serverTimestamp() })` -> Denied because `/admins` writes strictly require `isBootstrappedAdmin()`.
