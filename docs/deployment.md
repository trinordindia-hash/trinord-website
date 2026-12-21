# Deployment

- Deploy `frontend` to Vercel with `frontend` as the project root. Production builds use `https://trinord-website.onrender.com` from `frontend/.env.production` for API calls and uploaded images. A Vercel `VITE_API_URL` setting overrides that file. Use the origin without an `/api` suffix and rebuild after changing it.
- Deploy `backend` to Render as a Node service with `npm start`. Render supplies `PORT`. Check `https://trinord-website.onrender.com/api/health` after deploying.
- Run `npm run dev` in both `backend` and `frontend` for local development. Vite proxies `/api` to `http://localhost:4000`. To use Render from the local frontend instead, set `VITE_API_URL=https://trinord-website.onrender.com` in `frontend/.env.development.local` and restart Vite.
- MongoDB: use MongoDB Atlas and set `MONGODB_URI`.
- Set `JWT_SECRET` on Render. If `CORS_ORIGINS` is set, it replaces the backend defaults. To allow both the deployed site and local Vite, use `http://localhost:5173,http://localhost:5174,https://www.trinord.in,https://trinord.in,https://trinord-website.onrender.com`. Render does not read the local `backend/.env` file. Apply any configuration changes on Render and redeploy the backend before deploying the frontend.
- Direct image uploads use MongoDB and accept JPEG, PNG, GIF and WebP files up to 5 MB each. You can also paste a hosted image URL or use a path under `/assets/`.

## Manage the website

Open `/admin` to see published totals and recent enquiries. The company and contact forms save independently. Fill in English text first. The public site uses English when a Marathi translation is blank.

The API reads the original catalogue from `backend/src/data/catalogue.json` and stores changes in MongoDB. Keep the original IDs stable so edits and deletions continue to apply. No catalogue seed is needed.

- **Business Areas** controls the service cards and their descriptions.
- **Featured Products** controls the public catalogue at `/products`. Only published products marked as featured appear on the homepage.
- **Hero Banners** manages advertisements and offers at the top of the homepage. Open `/admin#banners` and select **Add banner**. Use **Image only** for finished artwork or **Photo with text** for a bilingual headline and optional button. A link such as `/products`, `#contact` or a full HTTPS address makes the artwork or button clickable.
- **Gallery** supplies the gallery grid and the default slideshow when no banner is live. The company homepage message applies only to this default slideshow.
- **Enquiries** supports search, filtering, read status, phone and email links, and permanent deletion after confirmation.

### Schedule a promotion

Check **Published** to enable the banner. Leave the times blank to show it immediately without an end date. The editor uses the device's local time zone. Published banners appear in ascending display order, with newer banners first when tied. The public API excludes hidden, future and expired banners. Open pages refresh the promotion list every minute and when the tab becomes visible.

## Create or update an admin

Set `MONGODB_URI`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `backend/.env` or in the shell running the seed. Use the same database as the API. The email is the login ID. Choose a unique password of at least 8 characters and at most 72 UTF-8 bytes.

From the repository root, run these commands before the first admin login.

```sh
cd backend
npm install
npm run seed
```

Sign in at `/admin/login` with the seeded email and password. Login checks the bcrypt hash stored in MongoDB. The API only needs the two `ADMIN_*` variables when running the seed.

To reset a password, change `ADMIN_PASSWORD` and rerun `npm run seed` with the same email. Using a different email creates another admin and leaves the original account active.
