# Workout A & B: setup

About 20 minutes, once. A computer makes it easier, but a phone works too.
Do the steps in this order, because Google needs your site's address from step 1.

## 1. Put the app online (GitHub Pages, free)

1. Sign up at github.com.
2. Tap **+ → New repository**. Name it `workout`, leave it **Public**, and tap **Create repository**.
3. Tap **uploading an existing file**. Unzip `workout-app.zip` and drag in everything inside it, including the `gif` folder. Tap **Commit changes**.
4. Go to **Settings → Pages**. Under "Branch", choose `main` and `/ (root)`, then tap **Save**.
5. After 1–2 minutes your app is live at:
   `https://YOUR-GITHUB-USERNAME.github.io/workout/`

The repository is public, so anyone can see the page and your Client ID. That's fine: the Client ID isn't secret, and only your Google account can open your sheet.

## 2. Create the sheet

1. Go to sheets.google.com and create a blank spreadsheet. Name it something like "Workout log".
2. Copy its link from the address bar.

You don't need to set anything up in it. The app adds a "Log" tab with column headings the first time it saves.

## 3. Get your Google Client ID

At console.cloud.google.com:

1. **Create a project** using the project picker at the top. Any name works, for example "Workout".
2. Go to **APIs & Services → Library**, search for **Google Sheets API**, and tap **Enable**.
3. Go to **APIs & Services → OAuth consent screen** (it may be called "Google Auth Platform → Branding / Audience"):
   - Choose **External**.
   - Fill in an app name and your email for the support and developer contacts.
   - Under **Audience / Test users**, add your own Gmail address.
   - Leave it in **Testing** mode.
4. Go to **APIs & Services → Credentials → Create credentials → OAuth client ID**:
   - Application type: **Web application**
   - **Authorized JavaScript origins:** `https://YOUR-GITHUB-USERNAME.github.io`
   - **Authorized redirect URIs:** `https://YOUR-GITHUB-USERNAME.github.io/workout/` (include the slash at the end)
   - Tap **Create**, then copy the **Client ID**.

Ignore the "Client secret". It isn't needed and shouldn't go in the app.

## 4. Add your two values

1. On GitHub, open `config.js` in your repository and tap the pencil icon to edit it.
2. Paste the Client ID and the sheet link between the quotes:

   ```js
   CLIENT_ID: "1234567890-abc.apps.googleusercontent.com",
   SHEET_URL: "https://docs.google.com/spreadsheets/d/1AbC.../edit"
   ```
3. Tap **Commit changes** and wait a minute.

## 5. Install it on your iPhone

1. Open `https://YOUR-GITHUB-USERNAME.github.io/workout/` in **Safari**.
2. Tap **Sign in with Google**. Google will warn that it "hasn't verified this app". That's expected, because it's your own app in Testing mode. Tap **Continue**, then allow access to Sheets.
3. Tap **Share → Add to Home Screen**.

## Using it

- Tap the set buttons as you go and enter the weight you used.
- Tap **Finish workout**. This adds one row per exercise to your sheet: date, workout, exercise, sets done and weight.
- When you open the app, it loads your latest weights from the sheet.
- Google sign-in lasts about an hour. If you see "Sign in to save your workout", tap the button. Your workout is held on the phone until it's saved, so nothing is lost.
- Without internet, the app still opens and your workout waits on the phone. It saves to the sheet when you're back online and signed in.

## If something goes wrong

- **"redirect_uri_mismatch":** the redirect URI in Google Cloud must match your app's address exactly, including the `/` at the end.
- **"access_denied" or "app blocked":** add your Gmail as a test user (step 3.3).
- **"no permission for this sheet":** sign in with the Google account that owns the sheet.
- **Changes don't show up:** close the app fully and open it again.
