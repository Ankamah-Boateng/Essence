# Admin setup — Essence by Achiaa

The store admin lives at a **private address** that is not written anywhere in this repository (`/admin` itself shows "Page not found"). It comes from the setting `VITE_ADMIN_PATH`:

- **On your computer:** in the file `.env.local` (never committed), e.g. `VITE_ADMIN_PATH=/your-secret-path`.
- **On Netlify:** Site configuration → Environment variables → add `VITE_ADMIN_PATH` with the same value, then redeploy. The build refuses to run without it.

The admin sign-in is then at `https://your-site/your-secret-path` and the dashboard at `.../dashboard`. To change the address, change the setting in both places and redeploy. Hiding the address keeps casual visitors and bots away; the real protection is the admin login and the database rules.
After signing in, the dashboard has four sections:

| Section | What it does |
| --- | --- |
| **Orders** | Every order placed on the website. See new orders, change status (New → Confirmed → Paid → Dispatched → Delivered, or Cancelled), add the delivery fee, keep a private note, and message or call the customer. Shows sales this month and in total. |
| **Products** | Add, edit and delete products: name, category, price, description, photo (via Cloudinary), in stock, best seller, new arrival. |
| **New Arrivals** | Quickly choose which products appear in "New arrivals" on the homepage. |
| **Announcements** | The slim message bar at the top of the site. |

When a customer checks out, the order is saved to the dashboard **and** sent to the store's WhatsApp.

---

## One-time setup (Firebase project `essence-7a0a6`)

**Already done:** Firestore database (`europe-west1`), security rules and indexes, Email/Password sign-in, and a testing admin account.

### Add an admin (for example Achiaa, `essencebyachiaa@gmail.com`)
1. [Firebase console](https://console.firebase.google.com/project/essence-7a0a6/authentication/users) → **Authentication → Users → Add user**. Enter the email and any temporary password.
2. Copy the new user's **User UID**.
3. **Firestore Database → `admins` collection → Add document**. Paste the UID as the **Document ID** and add a field `email` (string). Save.
4. The new admin opens the private admin address, types their email, and clicks **"Forgot password? / First time signing in?"** to set their own password.

To remove an admin, delete their document from `admins`.

### Connect product photo uploads (Cloudinary, free)
Firebase Storage needs the paid Blaze plan, so product photos are hosted on Cloudinary's free plan instead.
1. Create a free account at [cloudinary.com](https://cloudinary.com/users/register_free).
2. On the **Dashboard**, copy your **Cloud name**.
3. Go to **Settings → Upload → Upload presets → Add upload preset**:
   - **Signing mode:** Unsigned
   - **Preset name:** `essence_products`
   - **Folder:** `essence/products`
   - Optional but recommended: allowed formats `jpg, jpeg, png, webp`, and a max file size of 10 MB.
   - Save.
4. Put both values in `src/data/site.js`:
   ```js
   cloudinary: { cloudName: 'your-cloud-name', uploadPreset: 'essence_products' },
   ```

Photos are resized before upload and served compressed, in the best format for each browser. Deleting a product doesn't delete its photo on Cloudinary; you can tidy those up in the Cloudinary **Media Library**.

### Customer accounts (Google sign-in)
Customers can create an account with email and password, or with **Continue with Google**. Google sign-in has to be switched on once:
1. [Firebase console](https://console.firebase.google.com/project/essence-7a0a6/authentication/providers) → **Authentication → Sign-in method → Add new provider → Google**.
2. Turn on **Enable**, choose a **support email**, and click **Save**.
3. When the site goes live on its own domain, add that domain under **Authentication → Settings → Authorized domains**.

Customer data is private: each customer can only see their own profile, wishlist, bag and orders. Your private order notes are stored separately and are never visible to customers.

### Re-deploying rules after changes
```bash
npx firebase-tools deploy --only firestore:rules,firestore:indexes --project essence-7a0a6
```

---

### Troubleshooting
- **"Not authorised" after signing in:** the `admins/{UID}` document is missing, or its ID doesn't exactly match the user's UID.
- **"Could not load orders":** your account isn't in `admins`, or the rules weren't deployed.
- **The shop still shows sample products:** there are no products in Firestore yet, or the database can't be reached.
