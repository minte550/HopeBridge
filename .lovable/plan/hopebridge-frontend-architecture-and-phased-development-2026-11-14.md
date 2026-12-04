# HopeBridge: frontend architecture and phased development

## 1. Requirements and scope

HopeBridge connects vulnerable people with individuals and organizations offering six types of assistance: financial support, healthcare, education, mentorship, employment, and basic necessities.

The core journey is **application → administrator verification → privacy-protected publication → needs-based recommendation → assistance → documented progress**.

The current scope has four main roles:

| Role | Responsibilities |
| --- | --- |
| Beneficiary | Submit and manage their own application, see its status, and read progress recorded for their case. |
| Sponsor | Browse approved opportunities, receive needs-based recommendations, fund assistance, and follow verified outcomes. |
| Helper | Offer skills, services, mentorship, or employment support and follow their commitments. |
| Administrator | Review applications and evidence, approve publication, manage access, record official progress, and reconcile contributions. |

Individuals and organizations can act as sponsors or helpers. These are provider types, not additional privileged roles.

The earlier document proposes a Case Manager. Defer it until delegated permissions are explicitly agreed; do not give helpers verification or progress-editing powers.

**For now:** use only fictional beneficiary records and clearly mark the experience as sample data. No real medical documents, identifying details, payments, or claims of real verification. This proposal does not implement application code or activate services.

## 2. Proposed frontend architecture

Use the existing **React + TypeScript + TanStack Start/Router + Tailwind CSS** foundation. Keep page files thin and organize functionality by feature.

- **Route layer:** pages, layouts, navigation, page metadata, and loading/error boundaries.
- **Feature layer:** applications, opportunities, recommendations, support commitments, progress, and administration.
- **Shared interface layer:** accessible buttons, inputs, dialogs, navigation, badges, and feedback states.
- **Data-access layer:** typed service interfaces and query definitions, initially backed by fictional fixtures. Swap adapters later without rewriting screens.
- **State:** TanStack Query for remotely loaded records; local React state for temporary interface choices; React Hook Form and Zod for forms. The eventual server repeats all validation.
- **Design system:** semantic tokens in the global stylesheet; navy for structure and text, teal for primary actions, cream for surfaces, gold for limited emphasis. Test contrast rather than assuming every palette pairing is accessible.

### Backend compatibility — an important constraint

Your intended production backend is **Python Django REST Framework + PostgreSQL**. This Lovable project runs TanStack Start and cannot host a Django/Python server inside its runtime. The frontend architecture can accommodate a separately hosted Django API, but that backend requires separate deployment. Lovable's built-in backend option is Lovable Cloud, not Django.

Do not replace your requested backend silently. Establish hosting and integration boundaries before the real-account/data phase. No backend is provisioned in this planning stage.

## 3. Necessary pages

Build these progressively, not simultaneously.

| Area | Pages |
| --- | --- |
| Entry and discovery | `/` opportunity discovery, opportunity detail, privacy and terms |
| Accounts — later | Registration, sign-in, email confirmation, forgotten password, reset password, account settings |
| Beneficiary | Dashboard, new/edit application, application status, own verified progress |
| Sponsor | Dashboard, recommendations, support commitment, contributions and receipts, supported-case progress |
| Helper | Dashboard, service/skill offering, matched opportunities, active commitments |
| Administrator | Overview, application review queue, private application detail/evidence, beneficiary management, progress entry, contribution reconciliation, user/access management, audit history |

Public or sponsor-visible discovery exposes only approved, explicitly publishable fields. Detailed evidence belongs in restricted views. The exact anonymous-versus-signed-in browsing policy should be agreed before real records are exposed.

Every page needs loading, empty, error, and success states where applicable, plus appropriate desktop/mobile layouts and a distinct title and description.

## 4. Reusable components

- **Shared shell:** header/navigation, role-specific sidebar, page heading, breadcrumbs, mobile navigation.
- **Discovery:** category filters, search, opportunity card, verified-status badge, support-gap display, privacy-safe case summary.
- **Applications:** staged form, category selector, evidence-upload field, review summary, status timeline.
- **Support:** provider profile form, preference/resource fields, recommendation item with matching reason, commitment form, contribution record.
- **Progress:** milestone list, dated update, evidence reference, outcome summary.
- **Administration:** review table, decision dialog, evidence viewer, progress editor, audit table.
- **Feedback:** validation messages, empty states, error/retry state, confirmation dialog, notifications.

Hide unavailable actions for clarity, but never treat hidden controls as authorization.

## 5. Suggested folder structure

```text
src/
  routes/
    __root.tsx                # Shared shell and providers
    index.tsx                 # First discovery screen
    opportunities/
      $opportunityId.tsx
    _authenticated.tsx        # Future protected layout; renders Outlet
    _authenticated/
      beneficiary/
      sponsor/
      helper/
      admin/
    privacy.tsx
    terms.tsx
  components/
    ui/                       # Accessible design-system controls
    layout/                   # Shared navigation and page structure
    feedback/                 # Shared loading/empty/error displays
  features/
    opportunities/
    applications/
    recommendations/
    support/
    progress/
    administration/
    accounts/                 # Add when authentication is agreed
  data/
    fixtures/                 # Fictional records only
  lib/
    api/                      # Typed interfaces and future adapters
    validation/
  hooks/
  assets/
  test/
  styles.css                  # Palette, typography, semantic tokens
```

Each feature can contain its own components, types, schemas, query definitions, and behavior tests. Add folders only when that feature is built. Keep the generated route tree untouched. The external Django project, if chosen for production, lives separately rather than inside frontend route files.

## 6. Development steps and checkpoints

1. **Design foundation and fictional opportunity discovery.** Establish the requested palette and shared controls; build `/` with six-category filtering, search, privacy-safe fictional opportunity cards, and detail views. Verify keyboard use and mobile layout. No accounts or real commitments.
2. **Beneficiary application experience.** Build and validate the staged application and status views using fictional data. Agree which fields are necessary and which must never be published. Clearly label any temporary submissions as unsaved sample interactions.
3. **Real accounts and protected data.** Confirm profile fields and the authentication model before writing authentication code. Decide backend deployment, provision real persistence, then implement registration, session handling, recovery, and server-enforced record/role permissions.
4. **Administrator verification.** Implement private evidence review, decisions, safe publication, and audit records. Test that unapproved and sensitive data never reach discovery responses.
5. **Sponsor/helper preferences and recommendations.** Implement transparent, rules-based matching using category, urgency, available resources, relevant location, and remaining need. Never score human worth.
6. **Assistance and financial records.** Add commitments and contribution tracking. Integrate actual payments only after provider, currencies, reconciliation, and handling responsibilities are agreed.
7. **Verified progress and outcomes.** Allow only administrators to create official updates; attach documented evidence, dates, and milestones, with restricted evidence visibility and privacy-safe outcome summaries.
8. **Launch hardening.** Test role boundaries, accessibility, security, recovery, retention, backups, monitoring, and real end-to-end journeys before accepting sensitive live data.

Complete and review each checkpoint before expanding scope. The first implementation should be step 1 only.

## 7. Security and privacy considerations

- **Authorization:** enforce both role and record ownership on every server operation. Users must not assign themselves administrator privileges. Separate privileged roles from editable profile fields.
- **Privacy by design:** maintain separate private case records and explicitly allowlisted published summaries. Never send sensitive fields to the browser and merely hide them there.
- **Consent and safeguarding:** obtain informed publication consent, support withdrawal, minimize identifying details, and define safeguards for minors and people at risk. Avoid precise home locations and unnecessary health information.
- **Authentication:** secure session handling, rate limiting, appropriate email verification, password recovery, and stronger protection for administrators. Agree the authentication model before implementation.
- **Files:** private storage, permission-checked short-lived access, file-size/type limits, malware checks, and restrictions on executable uploads. Strip unnecessary image metadata.
- **Financial integrity:** record purpose, amount, currency, status, and use; reconcile payment events server-side, prevent duplicate processing, and never store card details in HopeBridge.
- **Auditability:** retain actor, action, timestamp, and decision reason for verification, access changes, contributions, and official progress; restrict audit access and avoid logging sensitive record contents.
- **Application security:** HTTPS, restrictive cross-origin policy, CSRF protection appropriate to session design, server-side validation, safe rendering, dependency maintenance, and secrets outside browser code.
- **Retention and operations:** define deletion/retention policies, encrypted transport and storage, restricted staff access, backups, restore testing, and incident procedures. Confirm applicable privacy law based on operating countries before launch.
- **Testing:** verify each role cannot read or change another user's private records; unapproved cases cannot publish; helpers/sponsors cannot record official progress; matching does not penalize health conditions; fictional development data stays separate from production.

## Decisions deferred until their feature

- Django hosting/API integration versus Lovable Cloud: resolve before backend work.
- Authentication method and required profile fields: resolve before accounts.
- Case Manager delegated scope: resolve before introducing that role.
- Public browsing policy, consent/retention, geography, currencies, and payment provider: resolve before real records or payments.