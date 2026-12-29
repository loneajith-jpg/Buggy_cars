Bug ID: BUG-001
 Title: Registration form uses “Login” field instead of “Email” as unique identifier
 Description:
 The registration page currently asks users to provide a “Login” field along with first name, last name, password, and confirm password. In standard e-commerce workflows, email is used as the primary login identifier instead of a custom username. This creates redundancy and may confuse users.
Steps to Reproduce:
Navigate to https://buggy.justtestit.org/register

Observe the registration form fields.

Expected Result:
 Registration form should include Email as the unique identifier (with proper validation for email format).
Actual Result:
 Registration form includes a Login field instead of Email.
Severity: Medium
 Priority: Medium
 Category: UI/UX / Usability
 Environment: Windows 10, Chrome 140.0, Edge 140.0
Screenshot: (attach one of the form)
Suggested Fix/Workaround:
Replace “Login” field with Email field.

Apply proper email format validation.

Screenshot_file='BUG_001.png'

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Bug ID: BUG-002
Title: Password field missing placeholder text while Login field includes it

Description:
On the registration page, the Login field includes a placeholder (“Login”) for user guidance. However, the Password and Confirm Password fields do not include any placeholder text.
This creates inconsistency and reduces usability, as users may expect similar visual guidance across all fields.

Steps to Reproduce:

Navigate to https://buggy.justtestit.org

Observe the Login field → placeholder text is shown.

Observe the Password and Confirm Password fields → no placeholder text.

Expected Result:

All input fields should follow a consistent style.

Password and Confirm Password should include meaningful placeholder text (e.g., Enter password, Re-enter password).

Actual Result:

Only the Login field shows placeholder text.

Password fields have no placeholder, which may confuse users.

Severity: Low
Priority: Low
Category: UI/UX / Consistency
Environment:

OS: Windows 10 (10.0.19045.6332)

Browser: Chrome 140.0, Edge 140.0

Screenshot:


Suggested Fix / Workaround:

Add appropriate placeholder text for Password and Confirm Password fields.

Ensure placeholder usage is consistent across all form fields.

Screenshot_file='BUG_002.png'

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Bug ID: BUG-003
Title: Page briefly redirects to Login screen on refresh before returning to previous page

Description:
After logging in with valid credentials, the application allows entry as expected. However, when refreshing the page, the application momentarily redirects to the Login page before switching back to the previously visited page.
This behavior is confusing to the user and indicates improper handling of authentication/session state during page reloads.

Steps to Reproduce:

Navigate to https://buggy.justtestit.org/

Log in with a valid username and password.

Navigate to any internal page (e.g., Profile or Dashboard).

Refresh the browser page.

Expected Result:

The user should remain on the same page without seeing the Login screen.

Session management should validate the user token silently in the background.

Actual Result:

On refresh, the application first loads the Login page.

After a moment, it redirects back to the previous page.

Severity: Medium
Priority: Medium
Category: Functional / Session Handling

Environment:

OS: Windows 10 (10.0.19045.6332)

Browsers: Chrome 140.0, Edge 140.0, Firefox (latest)



Suggested Fix / Workaround:

Ensure proper session persistence during page reloads.

Maintain authentication state in a secure, persistent storage (e.g., cookies with HttpOnly flag or localStorage tokens).

Handle session validation before rendering the login screen to avoid flickering.

Screenshot_file='BUG_003.png'

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


Bug Report

Bug ID: BUG-004
Title: "Buggy car rating" title link behaves inconsistently across pages

Description:
The application header displays a common title "Buggy car rating" across all pages.
However, the navigation behavior of this title is inconsistent:

When clicked from the Lamborghini page, nothing happens.

When clicked from the Profile page, it redirects correctly to the Home page.
This inconsistency confuses users and breaks expected navigation flow.

Steps to Reproduce:

Log in with valid username and password.

From the home page, click on the Lamborghini image → navigates to Lamborghini page.

Click on the "Buggy car rating" title in the header.

Result: No navigation occurs.

From the same session, go to Profile page.

Click on the "Buggy car rating" title again.

Result: Redirects to the Home page as expected.

Expected Result:

The "Buggy car rating" title should behave consistently across all pages.

It should always navigate to the Home page when clicked.

Actual Result:

On the Lamborghini page, the title click does nothing.

On the Profile page, the title click correctly redirects to the Home page.

Severity: Medium
Priority: Medium
Category: Functional / Navigation

Environment:

OS: Windows 10 (10.0.19045.6332)

Browsers: Chrome 140.0, Edge 140.0, Firefox (latest)


Suggested Fix / Workaround:

Ensure that the "Buggy car rating" title has a consistent navigation link (e.g., always redirect to Home page).

Apply this fix across all pages for uniformity.

Screenshot_file='BUG_004.png'


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Bug ID: BUG-005
Title: Logout does not redirect user to login page; stale Profile page is still accessible

Description:
When a logged-in user clicks the Logout button from the Profile module, the application removes the session (API token is refreshed/invalidated). However, the UI remains stuck on the Profile page. If the user clicks Login again, the login API call succeeds and the user is automatically logged back in — but the page still visually remains in the Profile module.

This creates confusion and potential security concerns, since a logged-out user should not still see their profile page.

Steps to Reproduce:

Navigate to https://buggy.justtestit.org/

Log in with valid username and password.

Go to Profile module.

Click Logout.

Observe that:

The session is invalidated (API token reset).

But the UI remains on the Profile module.

Click Login again.

The login API call happens, but the UI still shows Profile page.

Expected Result:

After logout, the user should be redirected to the login page.

Profile or other private modules should no longer be visible without logging in again.

Actual Result:

UI remains on the Profile page even after logout.

Clicking Login again calls login API successfully, but the UI doesn’t reset and still shows the stale Profile module.

Severity: High (Session handling & security issue)
Priority: High (Must fix to avoid unauthorized access)
Category: Authentication / Session Management / UI-UX
Environment: Windows 10, Chrome 140.0, Edge 140.0, Firefox 129.0
Screenshot/Video: (attach recording showing logout → stale profile page)

Suggested Fix/Workaround:

On Logout:

Clear session/token from frontend storage (local/session storage).

Redirect user to the login page.

On Login:

Ensure UI reloads the correct module (home/dashboard), not the stale Profile page.

 This is a UI + API mismatch issue:

API correctly invalidates the token.

UI fails to reset state → shows stale Profile page.

Screenshot_file='BUG_005.png'


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Bug ID: BUG-006
Title: Gender dropdown allows manual text input instead of restricting to predefined options

Description:
In the Profile module, the Gender field is implemented as a dropdown containing predefined options: Male and Female. However, the field currently allows users to type arbitrary text values (e.g., “QWER”, “HBRF”) instead of being restricted to selecting only from the available options.

This causes data inconsistency and potential issues in downstream processes (e.g., reporting, validation, or integrations) since invalid gender values can be saved or attempted to be submitted.

Steps to Reproduce:

Navigate to https://buggy.justtestit.org/

Screenshot_file='BUG_006.png'












----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Bug ID: BUG-007
 Title: Whitespace-only Login is accepted as a valid username

Description:
The Login field is required, but a value made only of spaces is treated as valid input. When the other fields are filled with valid data the Register button becomes enabled, so a login that looks blank can be submitted.

Steps to Reproduce:

Navigate to https://buggy.justtestit.org/register

Enter only spaces in the Login field (for example four spaces) and press Tab.

Fill First Name, Last Name, Password and Confirm Password with valid values.

Observe the Login field and the Register button.

Expected Result:
A whitespace-only Login should be treated as empty: the "Login is required" message should be shown and the Register button should stay disabled.

Actual Result:
No error message is shown. The Login field is marked valid (ng-valid) and the Register button becomes enabled.

Severity: Medium
 Priority: Medium
 Category: Validation / Data integrity
 Environment: Chromium 140.0 (Playwright, headless), Linux
Screenshot: Login field containing only spaces, no error message, Register button enabled.
Suggested Fix/Workaround:
Trim the value before running the required validator, or add a validator that rejects values with no visible characters.

Covered by REG_001, REG_002 and REG_003 in tests/registration/01-username.spec.ts (marked test.fail).

Screenshot_file='BUG_007.png'

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Bug ID: BUG-008
 Title: Login field accepts a single character (no minimum length)

Description:
The test plan for REG_004 expects a minimum length warning when the Login is shorter than 2 characters. The site has no minimum length rule, so a one-character login such as "d" is accepted.

Steps to Reproduce:

Navigate to https://buggy.justtestit.org/register

Enter a single character (for example "d") in the Login field and press Tab.

Fill First Name, Last Name, Password and Confirm Password with valid values.

Observe the Login field and the Register button.

Expected Result:
A warning about the minimum length should be shown. The test plan quotes "Input should be 50 character long"; its own scenario says "length less than 2", so the plan's number is inconsistent and the intended message is a minimum length warning.

Actual Result:
No warning is shown. The Login field is marked valid (ng-valid) and the Register button becomes enabled.

Severity: Medium
 Priority: Medium
 Category: Validation
 Environment: Chromium 140.0 (Playwright, headless), Linux
Screenshot: Login field containing the single character "d", no warning, Register button enabled.
Suggested Fix/Workaround:
Add a minimum length validator (2 characters) to the Login field and show the corresponding message.

Covered by REG_004 in tests/registration/01-username.spec.ts (marked test.fail).

Screenshot_file='BUG_008.png'

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Bug ID: BUG-009
Title: Whitespace-only First Name is accepted as valid input

Description:
The First Name field is required, but a value made only of spaces is treated as valid input. When the other fields are filled with valid data, no error is shown and the Register button becomes enabled.

Steps to Reproduce:
1. Navigate to https://buggy.justtestit.org/register
2. Enter only spaces in the First Name field (for example three spaces) and press Tab.
3. Fill Login, Last Name, Password, and Confirm Password with valid values.
4. Observe the First Name field and the Register button.

Expected Result:
A whitespace-only First Name should be treated as empty: "First Name is required" should be shown and the Register button should stay disabled.

Actual Result:
No error message is shown and the Register button becomes enabled.

Severity: Medium
Priority: Medium
Category: Validation / Data integrity
Environment: Chromium 140.0 (Playwright, headless), Linux
Suggested Fix/Workaround:
Trim the value before running the required validator, or add a validator that rejects whitespace-only values.

Covered by REG_FN_001, REG_FN_002, and REG_FN_003 in tests/registration/02-first_name.spec.ts (marked test.fail).

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Bug ID: BUG-010
Title: First Name field accepts a single character (no minimum length)

Description:
The First Name field has no minimum length validation, so a single character such as "g" is accepted.

Steps to Reproduce:
1. Navigate to https://buggy.justtestit.org/register
2. Enter a single character (for example "g") in the First Name field and press Tab.
3. Fill Login, Last Name, Password, and Confirm Password with valid values.
4. Observe the First Name field and the Register button.

Expected Result:
A minimum length warning should be shown for First Name shorter than 2 characters and the Register button should stay disabled.

Actual Result:
No warning is shown and the Register button becomes enabled.

Severity: Low
Priority: Low
Category: Validation
Environment: Chromium 140.0 (Playwright, headless), Linux
Suggested Fix/Workaround:
Add a minimum length validator (2 characters) to the First Name field and display the corresponding message.

Covered by REG_FN_004 in tests/registration/02-first_name.spec.ts (marked test.fail).

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Bug ID: BUG-011
Title: First Name field has no maximum length validation (> 50 characters accepted)

Description:
The First Name field does not enforce a maximum length of 50 characters, unlike the Login field.

Steps to Reproduce:
1. Navigate to https://buggy.justtestit.org/register
2. Enter more than 50 characters in the First Name field and press Tab.
3. Fill Login, Last Name, Password, and Confirm Password with valid values.
4. Observe the First Name field and the Register button.

Expected Result:
A maximum length warning should be shown (over 50 characters) and the Register button should stay disabled.

Actual Result:
No warning is shown and the Register button becomes enabled.

Severity: Medium
Priority: Medium
Category: Validation / Data integrity
Environment: Chromium 140.0 (Playwright, headless), Linux
Suggested Fix/Workaround:
Add a maxlength validator (50 characters) to the First Name field and display a matching error message.

Covered by REG_FN_006, REG_FN_008, REG_FN_010, REG_FN_015, REG_FN_017, REG_FN_019, REG_FN_022, REG_FN_023, REG_FN_024, REG_FN_026, REG_FN_028, REG_FN_030, REG_FN_033, REG_FN_037, and REG_FN_039 in tests/registration/02-first_name.spec.ts (marked test.fail).

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Bug ID: BUG-012
Title: Whitespace-only Last Name is accepted as valid input

Description:
The Last Name field is required, but a value made only of spaces is treated as valid input. When the other fields are filled with valid data, no error is shown and the Register button becomes enabled.

Steps to Reproduce:
1. Navigate to https://buggy.justtestit.org/register
2. Enter only spaces in the Last Name field (for example three spaces) and press Tab.
3. Fill Login, First Name, Password, and Confirm Password with valid values.
4. Observe the Last Name field and the Register button.

Expected Result:
A whitespace-only Last Name should be treated as empty: "Last Name is required" should be shown and the Register button should stay disabled.

Actual Result:
No error message is shown and the Register button becomes enabled.

Severity: Medium
Priority: Medium
Category: Validation / Data integrity
Environment: Chromium 140.0 (Playwright, headless), Linux
Suggested Fix/Workaround:
Trim the value before running the required validator, or add a validator that rejects whitespace-only values.

Covered by REG_LN_001, REG_LN_002, and REG_LN_003 in tests/registration/03-last_name.spec.ts (marked test.fail).

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Bug ID: BUG-013
Title: Last Name required alert displays "First Name is required"

Description:
The validation alert element rendered under the #lastName input contains the wrong label text ("First Name is required") instead of "Last Name is required".

Steps to Reproduce:
1. Navigate to https://buggy.justtestit.org/register
2. Inspect the DOM alert under #lastName (or make Last Name invalid after interacting with it).

Expected Result:
The alert message for #lastName should read "Last Name is required".

Actual Result:
The alert message reads "First Name is required".

Severity: Low
Priority: Medium
Category: UI/UX / Copy
Environment: Chromium 140.0 (Playwright, headless), Linux
Suggested Fix/Workaround:
Update the Last Name validation alert copy from "First Name is required" to "Last Name is required".

Covered by REG_LN_001, REG_LN_002, and REG_LN_003 in tests/registration/03-last_name.spec.ts (marked test.fail).

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Bug ID: BUG-014
Title: Last Name field accepts a single character (no minimum length)

Description:
The Last Name field has no minimum length validation, so a single character such as "g" is accepted.

Steps to Reproduce:
1. Navigate to https://buggy.justtestit.org/register
2. Enter a single character (for example "g") in the Last Name field and press Tab.
3. Fill Login, First Name, Password, and Confirm Password with valid values.
4. Observe the Last Name field and the Register button.

Expected Result:
A minimum length warning should be shown for Last Name shorter than 2 characters and the Register button should stay disabled.

Actual Result:
No warning is shown and the Register button becomes enabled.

Severity: Low
Priority: Low
Category: Validation
Environment: Chromium 140.0 (Playwright, headless), Linux
Suggested Fix/Workaround:
Add a minimum length validator (2 characters) to the Last Name field and display the corresponding message.

Covered by REG_LN_004 in tests/registration/03-last_name.spec.ts (marked test.fail).

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Bug ID: BUG-015
Title: Last Name field has no maximum length validation (> 50 characters accepted)

Description:
The Last Name field does not enforce a maximum length of 50 characters, unlike the Login field.

Steps to Reproduce:
1. Navigate to https://buggy.justtestit.org/register
2. Enter more than 50 characters in the Last Name field and press Tab.
3. Fill Login, First Name, Password, and Confirm Password with valid values.
4. Observe the Last Name field and the Register button.

Expected Result:
A maximum length warning should be shown (over 50 characters) and the Register button should stay disabled.

Actual Result:
No warning is shown and the Register button becomes enabled.

Severity: Medium
Priority: Medium
Category: Validation / Data integrity
Environment: Chromium 140.0 (Playwright, headless), Linux
Suggested Fix/Workaround:
Add a maxlength validator (50 characters) to the Last Name field and display a matching error message.

Covered by REG_LN_006, REG_LN_008, REG_LN_010, REG_LN_015, REG_LN_017, REG_LN_019, REG_LN_022, REG_LN_023, REG_LN_024, REG_LN_026, REG_LN_028, REG_LN_029, REG_LN_030, REG_LN_033, REG_LN_037, and REG_LN_039 in tests/registration/03-last_name.spec.ts (marked test.fail).

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Bug ID: BUG-016
Title: Whitespace-only Password is accepted by the registration form

Description:
The Password field is required, but a value made only of spaces is treated as valid by the client-side form. When Confirm Password matches and the other fields are valid, no error is shown and the Register button becomes enabled.

Steps to Reproduce:
1. Navigate to https://buggy.justtestit.org/register
2. Enter only spaces in both Password and Confirm Password and press Tab.
3. Fill Login, First Name, and Last Name with valid values.
4. Observe the Password field and the Register button.

Expected Result:
A whitespace-only Password should be treated as empty: "Password is required" should be shown and the Register button should stay disabled.

Actual Result:
No error message is shown and the Register button becomes enabled.

Severity: Medium
Priority: Medium
Category: Validation / Security
Environment: Chromium 140.0 (Playwright, headless), Linux
Suggested Fix/Workaround:
Reject whitespace-only passwords in client-side validation before enabling Register.

Covered by REG_P_001, REG_P_002, and REG_P_003 in tests/registration/04-password.spec.ts (marked test.fail).

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Bug ID: BUG-017
Title: Registration form has no client-side password strength validation

Description:
The registration form enables the Register button for weak passwords (for example lowercase-only, digits-only, special-only, emojis-only, or trimmed length < 8) whenever Confirm Password matches.

Steps to Reproduce:
1. Navigate to https://buggy.justtestit.org/register
2. Enter a weak password (for example "jetyuikjhf" or "asW@#3  ") in both Password and Confirm Password.
3. Fill Login, First Name, and Last Name with valid values.
4. Observe the Password field and the Register button.

Expected Result:
The form should enforce password strength rules (length >= 8 and uppercase, lowercase, number, and special character) and keep the Register button disabled for weak passwords.

Actual Result:
The form only checks required and matching Confirm Password, enabling the Register button for weak passwords.

Severity: Medium
Priority: Medium
Category: Validation / Security
Environment: Chromium 140.0 (Playwright, headless), Linux
Suggested Fix/Workaround:
Add client-side password policy validators matching the backend rules and display clear guidance on the Password field.

Covered by the weak-password rows in tests/registration/04-password.spec.ts (marked test.fail).
