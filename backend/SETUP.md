# Connect the Church Operations Centre to Google (Apps Script + Sheet)

The website and the Operations Centre run on GitHub Pages. All records live in the church's own Google account:
one Google Sheet (one tab per table) and private Google Drive folders for documents and proof of payment.
Use the **church's** Google account for this, not a personal one, so the records belong to the church.

## 1. Create the Sheet and the script
1. In the church's Google Drive, create a blank Google Sheet called `Church Operations Centre`.
2. In the Sheet: **Extensions > Apps Script**. Delete the sample code in `Code.gs`.
3. Paste the whole of `backend/apps-script/dist/Church-Backend.gs`, then **Save**.

## 2. Run setup (once)
1. Choose the function `setup` in the toolbar and click **Run**. Google asks for permission the first time:
   review and allow. If it only asked for permission, click **Run** again.
2. Choose `setupFolders` and **Run**. This creates the private folder `Church Operations Files` next to the Sheet.
3. Reload the Sheet. A **Church Admin** menu appears (load or remove sample data, checks).

`setup` creates every tab, the chart of accounts and the secret keys (Script Properties). The account that ran
it becomes the system owner (`OWNER_EMAIL`). Never copy the Script Properties anywhere else.

## 3. Deploy the web app
1. **Deploy > New deployment > Web app**.
2. Execute as: **Me**. Who has access: **Anyone** (otherwise browsers get "couldn't reach the server").
3. Copy the URL that ends in `/exec`.
4. Put it in `ChurchOps/appsettings.json` as `Site:ApiUrl` (or as the repository variable used by the Pages
   workflow), commit, and let GitHub Pages publish again.

## 4. Updating the backend later
Paste the new `Church-Backend.gs`, **Save**, then **Deploy > Manage deployments > pencil (Edit) on the existing
deployment > Version: New version > Deploy**. Do **not** choose "New deployment": that changes the URL.
Opening the `/exec` URL shows the running version.

## 5. First sign-in
Open `/portal/login`, choose **Forgot or set password**, use the owner email, set a password, then set up an
authenticator app (Google or Microsoft Authenticator). Keep the recovery codes somewhere safe.

## 6. Accounts for the leaders
In **Users and access**, create each leader with a temporary password and their church role:
Senior Pastor, Church Leadership, Treasurer, Finance Officer, Ministry Leader / Chairperson (tick their ministries),
Ministry Treasurer (tick their ministries), Offering Counter / Deposit Recorder, Ministry Assistant, Registration Administrator, Read-only.

Bank slips: whoever deposits or pays records it under **Bank slips & funds** with a photo of the slip.
The photos are saved in Drive under `Church Operations Files/Finance/Bank slips/Money in|Money out/<yyyy-mm>`,
named `<date> <type> <fund> R<amount> <TX number>`. The treasurer checks each one against the bank statement.

- The System Administrator (owner) manages accounts and settings but does **not** see the finances.
  Finance roles are handed out by the owner; every grant is logged and emailed to the existing finance team.
- Anyone with finance, sensitive member details or administration access must use an authenticator app.
- Nobody approves their own expense request.

## 7. Sample data
**Church Admin > Load sample data** fills the system with invented people and amounts (every row marked
`Demo = yes`, shown as "Sample"). Use it for training only and remove it (**Church Admin > Remove sample data**)
before real members are captured.
