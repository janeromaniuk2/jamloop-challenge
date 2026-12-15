
# Quality Findings

Findings from exploratory testing and UI automation of the JamLoop campaign application.

**Environment:** Google Chrome (version 159), macOS, app running locally with `pnpm dev` at `http://localhost:3000`

**Test accounts:** Customer One `1@test.com`, Customer Two `2@test.com` (password `Test123`)

| ID | Summary | Severity |
|---|---|---|
| QF-1 | Customer can view another customer's campaign by changing the URL | High |
| QF-2 | Customer can access another customer's account by editing the session cookie | High |
| QF-3 | Start Date and End Date are swapped after saving a campaign | High |
| QF-4 | Changes to Devices are not saved when editing a campaign | High |
| QF-5 | Campaigns list shows dates shifted by one day | Medium |
| QF-6 | "I forgot my password" link does nothing | Medium |

## QF-1: Customer can view another customer's campaign by changing the URL

**Severity:** High

**Description:** The campaigns list shows only the customer's own campaigns, but the Edit campaign page does not check who owns the campaign. Any logged-in customer can view another customer's budget, dates and targeting.

**Steps to reproduce:**

1. Log in as Customer Two.
2. Verify that "Campaign One" is not in the list.
3. Open `/customer/campaigns/1` in the address bar.

**Expected behavior:** The "Oops!" page is displayed, as for a campaign that does not exist. No campaign data is shown.

**Actual behavior:** The Edit campaign page opens with all the data of "Campaign One", which belongs to Customer One.

**Automated test:** One test in `test/specs/regression/campaigns/campaignsTest.mjs` covers this bug. It is skipped until the bug is fixed.

## QF-2: Customer can access another customer's account by editing the session cookie

**Severity:** High

**Description:** The `SESSION_TOKEN` cookie stores the user ID as plain text and is not signed, so the server trusts any value. A logged-in customer can change the ID and see another customer's data without a password.

**Steps to reproduce:**

1. Log in as Customer Two.
2. Open DevTools → Application → Cookies → `http://localhost:3000`.
3. In the `SESSION_TOKEN` value, change `%22id%22%3A%222%22` to `%22id%22%3A%221%22`.
4. Refresh the Campaigns page.

**Expected behavior:** The session is rejected and the login page opens.

**Actual behavior:** The campaigns of Customer One are displayed.

**Automated test:** Not automated yet. Manually verified.

## QF-3: Start Date and End Date are swapped after saving a campaign

**Severity:** High

**Description:** Saving a campaign swaps its start and end dates, even if the dates were not edited. No error is shown, so the customer may not notice that the schedule is now invalid.

**Steps to reproduce:**

1. Log in as Customer One.
2. Create a campaign with Start Date `01/15/2027` and End Date `01/24/2027`.
3. Open the campaign from the list.
4. Change only the name and click **Save Campaign**.
5. Open the campaign again.

**Expected behavior:** Start Date is `01/15/2027` and End Date is `01/24/2027`.

**Actual behavior:** Start Date is `01/24/2027` and End Date is `01/15/2027`.

**Automated test:** One test in `test/specs/regression/campaigns/editCampaignTest.mjs` covers this bug. It is skipped until the bug is fixed.

## QF-4: Changes to Devices are not saved when editing a campaign

**Severity:** High

**Description:** The Devices field can be edited, but the new value is lost on save. The form closes without an error, so the customer believes the targeting was updated.

**Steps to reproduce:**

1. Log in as Customer One.
2. Create a campaign with the devices CTV and Web Browser.
3. Open the campaign from the list.
4. Add **Mobile Device** and click **Save Campaign**.
5. Open the campaign again.

**Expected behavior:** Devices are CTV, Web Browser and Mobile Device.

**Actual behavior:** Devices are still CTV and Web Browser. No error is shown.

**Automated test:** One test in `test/specs/regression/campaigns/editCampaignTest.mjs` covers this bug. It is skipped until the bug is fixed.

## QF-5: Campaigns list shows dates shifted by one day

**Severity:** Medium

**Description:** The list converts dates to UTC, while the form uses local time. Depending on the time zone and time of day, the list shows a different date from the one entered. The same cause makes automated date checks pass or fail depending on when they run.

**Preconditions:** The local date differs from the UTC date. This happens after 7:00 PM in New York (EST). Between 10:00 AM and 7:00 PM, set the time zone to Tokyo in Chrome: DevTools → ⋮ → More tools → Sensors → Location, then refresh the page.

**Steps to reproduce:**

1. Log in as Customer One.
2. Create a new campaign with Start Date `01/15/2027` and End Date `01/24/2027`. The shift happens when the campaign is created, so changing the time zone later does not affect it.
3. Check the dates in the campaigns list.

**Expected behavior:** The list shows `2027-01-15` and `2027-01-24`.

**Actual behavior:** In New York after 7:00 PM the list shows `2027-01-16` and `2027-01-25` (one day later). With the Tokyo time zone it shows `2027-01-14` and `2027-01-23` (one day earlier).

**Automated test:** One test in `test/specs/regression/campaigns/createCampaignTest.mjs` covers this bug. It is skipped until the bug is fixed.

## QF-6: "I forgot my password" link does nothing

**Severity:** Medium

**Description:** The link on the login page has an empty address. A customer who forgets the password has no way to recover access from the login page.

**Steps to reproduce:**

1. Open `/login`.
2. Click **I forgot my password**.

**Expected behavior:** A password recovery page opens.

**Actual behavior:** The customer stays on the login page. No message is shown.

**Automated test:** One test in `test/specs/regression/login/loginTest.mjs` covers this bug. It is skipped until the bug is fixed.
