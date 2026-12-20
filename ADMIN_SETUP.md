# Admin setup — Essence by Achiaa

The store admin lives at **`/admin`** (for example `https://your-site.com/admin`).
After signing in, the dashboard has four sections:

| Section | What it does |
| --- | --- |
| **Orders** | Every order placed on the website. See new orders, change status (New → Confirmed → Paid → Dispatched → Delivered, or Cancelled), add the delivery fee, keep a private note, and message or call the customer. Shows sales this month and in total. |
| **Products** | Add, edit and delete products: name, category, price, description, photo, in stock, best seller, new arrival. |
| **New Arrivals** | Quickly choose which products appear in "New arrivals" on the homepage. |
| **Announcements** | The slim message bar at the top of the site. |

When a customer checks out, the order is saved to the dashboard **and** sent to the store's WhatsApp.

---

## One-time setup (Firebase project `essence-7a0a6`)

You need to do these steps once, in the [Firebase console](https://console.firebase.google.com/project/essence-7a0a6).

### 1. Create the Firestore database
1. Open **Build → Firestore Database → Create database**.
2. Choose a location close to Ghana (for example `europe-west1` or `africa-south1`).
3. Start in **production mode**. The real rules are deployed in step 5.

### 2. Turn on Storage (for product photos)
**Build → Storage → Get started**. Accept the defaults.

### 3. Turn on email/password sign-in and create the admin account
1. **Build → Authentication → Sign-in method → Email/Password → Enable**.
2. **Authentication → Users → Add user**. Enter Achiaa's email (`essencebyachiaa@gmail.com`) and any temporary password.
3. Copy the new user's **User UID** (a long code shown in the users list).
4. Achiaa then opens `/admin`, types her email, and clicks **"Forgot password? / First time signing in?"**. She gets an email to set her own password, so nobody else ever needs to know it.

### 4. Make that account an admin
1. Go to **Firestore Database → Start collection**.
2. For the collection ID, type `admins`.
3. For the document ID, paste the **User UID** from step 3.
4. Add one field: `email` (string) = the admin's email. The field is just a label; what matters is that the document exists.
5. Save.

Only accounts listed in `admins` can open the dashboard or read orders. To add another admin later, repeat steps 3–4.

### 5. Deploy the security rules
From this project folder, with the [Firebase CLI](https://firebase.google.com/docs/cli) installed:

```bash
npx firebase-tools login
npx firebase-tools use essence-7a0a6
npx firebase-tools deploy --only firestore:rules,firestore:indexes,storage
```

This uploads `firestore.rules`, `firestore.indexes.json` and `storage.rules`. They let:
- **anyone** view products and place an order;
- **only admins** see orders, change products and announcements, and upload photos.

### 6. Check it works
1. Visit `/admin` and sign in. You should land on **Orders**.
2. Add a product under **Products**. The website switches from the sample catalogue to your real products.
3. Place a test order on the site, then refresh **Orders**. It should appear as **New**.

---

### Troubleshooting
- **"Not authorised" after signing in:** the `admins/{UID}` document is missing, or its ID doesn't exactly match the user's UID.
- **"Could not load orders":** the database or rules from steps 1 and 5 aren't set up yet.
- **The shop still shows sample products:** there are no products in Firestore yet, or the database can't be reached.
