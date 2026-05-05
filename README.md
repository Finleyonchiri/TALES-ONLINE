# Tales Online IT Organization — Website

**Founder:** Finley Nyabuga  
**Motto:** Doing It Better  
**Stack:** HTML · CSS · Vanilla JS · Firebase Realtime Database

---

## Project Structure

```
tales-online/
├── index.html              ← Homepage
├── firebase-rules.json     ← Firebase Realtime DB rules
├── css/
│   ├── style.css           ← Global design system (tokens, nav, footer, components)
│   └── home.css            ← Homepage-specific styles
├── js/
│   ├── firebase.js         ← Firebase init & exports
│   └── main.js             ← Shared JS (nav, scroll reveal, counters)
└── pages/
    ├── about.html          ← About / Founder / Values / Timeline
    ├── services.html       ← All 7 divisions
    ├── community.html      ← Live member register from Firebase
    ├── elections.html      ← Live elections with voting
    └── join.html           ← Membership application form → Firebase
```

---

## Pages

| Page | Route | Purpose |
|---|---|---|
| Home | `index.html` | Hero, services overview, vision/mission, community preview |
| About | `pages/about.html` | Founder profile, values, history timeline |
| Services | `pages/services.html` | All 7 divisions detailed |
| Community | `pages/community.html` | Live member directory from Firebase |
| Elections | `pages/elections.html` | Live election cards with voting |
| Join | `pages/join.html` | Membership application form |

---

## Firebase Setup

### 1. Apply Database Rules

Go to **Firebase Console → Realtime Database → Rules** and paste the contents of `firebase-rules.json`.

### 2. Database Structure

```json
{
  "applications": {
    "-PUSH_ID": {
      "fullname": "Jane Otieno",
      "email": "jane@example.com",
      "phone": "+254 700 000000",
      "location": "Nairobi, Kenya",
      "division": "graphic-design",
      "skills": "Illustrator, brand design...",
      "motivation": "I want to...",
      "refCode": "REF-AB12CD",
      "status": "pending",
      "submittedAt": "2026-05-05T10:00:00.000Z",
      "timestamp": 1746439200000
    }
  },
  "members": {
    "-MEMBER_ID": {
      "fullname": "Jane Otieno",
      "location": "Nairobi, Kenya",
      "division": "graphic-design",
      "approvedAt": "2026-05-06T10:00:00.000Z"
    }
  },
  "elections": {
    "-ELECTION_ID": {
      "title": "Graphic Design Division Head",
      "division": "Graphic Design",
      "description": "Election for the head of the Graphic Design division.",
      "status": "open",
      "endDate": "31 May 2026",
      "candidates": {
        "cand1": {
          "name": "Jane Otieno",
          "subtitle": "2 years experience",
          "votes": 12
        },
        "cand2": {
          "name": "Peter Kamau",
          "subtitle": "Brand designer",
          "votes": 8
        }
      }
    }
  }
}
```

### 3. Admin Workflow

There is **no admin UI** in this version. To approve members:
1. Go to Firebase Console → Realtime Database
2. Find the application under `applications/`
3. Change `status` from `"pending"` to `"approved"`
4. Manually copy the member data to the `members/` node (community page reads from here)

To add an election:
1. Manually add a node under `elections/` following the structure above
2. Set `status` to `"open"`, `"upcoming"`, or `"closed"`

---

## Design System

| Token | Value |
|---|---|
| `--ivory` | `#F8F4EE` — Primary background |
| `--cream` | `#EFE8DC` — Section alternates |
| `--gold` | `#C9830A` — Primary accent |
| `--rust` | `#B84C1E` — Secondary accent |
| `--ink` | `#1A1714` — Primary text / dark sections |
| Display font | Playfair Display (serif) |
| Body font | DM Sans |
| Mono font | DM Mono |

---

## Deployment

This is a static multi-page site. Deploy on any static host:

- **GitHub Pages**: Push to repo, enable Pages from `main` branch
- **Netlify**: Drag `tales-online/` folder to netlify.com/drop
- **Firebase Hosting**: `firebase deploy --only hosting`
- **Vercel**: Import the GitHub repo

---

## What's Missing (for later)

- Admin panel (manage applications, approve/reject, create elections)
- Email notifications on approval
- Member login system (if needed later)
- Image uploads for member profiles

All of these can be added as Phase 2 without breaking the current structure.

---

*Founded by Finley Nyabuga · Tales Online IT Organization · talesme.top*
