# TTR — International Sports Organization

A bilingual (Persian/English), dark-themed public country registry built with HTML, CSS, JavaScript and Supabase.

## Included in this starter
- Public country directory with search and continent/status filters
- Individual country profiles
- Persian and English interface
- Admin sign-in
- Admin-only create, edit and delete for country records
- Country history fields in Persian and English
- Supabase Row Level Security policies

## 1. Create Supabase project
1. Create a project at https://supabase.com/
2. Open **Project Settings → API** (or **Data API**) and copy the Project URL and publishable/anon key.
3. Open **SQL Editor**, paste `supabase-schema.sql`, and run it.

## 2. Configure the website
Open `app.js` and replace:
```js
const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";
```
with your own project URL and publishable/anon key.

The publishable/anon key is intended for browser use. Never put a `service_role` or secret key in this website.

## 3. Create the first admin
1. In Supabase, open **Authentication → Users**.
2. Add a user with the email and password you want to use for the TTR admin login.
3. Copy that user's UUID.
4. In SQL Editor, run (replace the UUID):
```sql
insert into public.admins (user_id)
values ('PASTE-ADMIN-USER-UUID-HERE');
```
Only users added to `public.admins` can insert, update or delete country records.

## 4. Publish with GitHub Pages
1. Create a GitHub repository named `TTR-Organization`.
2. Upload `index.html`, `styles.css`, `app.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main`, folder `/ (root)`, and save.
6. Wait for GitHub Pages to publish the site.

## 5. Notes
- Until Supabase credentials are configured, the page displays a setup notice and no live records.
- Flag images should use public HTTPS image URLs. Alternatively, if `iso_code` is a two-letter ISO country code, the UI attempts to display its flag emoji.
- This starter intentionally manages countries and country history only. Other TTR modules can be added later.
- For production use, consider adding audit logs, stricter input validation, and image uploads through Supabase Storage.
