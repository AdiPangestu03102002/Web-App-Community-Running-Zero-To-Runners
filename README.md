# 🏃 ZTR Race Hub
### Running Community & Race Management Platform

ZTR Race Hub is a web-based application developed for **Zero To Runners Cirebon (ZTR)** to centralize running community information, race events, runner data, and community activities.

This project is built using Google Apps Script, JavaScript, HTML, CSS, and Google Sheets.

---

## 📸 Application Preview

 <img width="1344" height="360" alt="image" src="https://github.com/user-attachments/assets/481a9956-a131-4537-8a77-a205f5950937" />
 <img width="1346" height="546" alt="image" src="https://github.com/user-attachments/assets/9312cf5c-290b-41df-971b-7f12963132ff" />
 <img width="1343" height="501" alt="image" src="https://github.com/user-attachments/assets/8e6bf14d-434a-4ed0-aab9-afb03a920c2f" />
 <img width="1352" height="578" alt="image" src="https://github.com/user-attachments/assets/4045331c-74e8-43b0-a337-398ed210b935" />
 <img width="1355" height="577" alt="image" src="https://github.com/user-attachments/assets/aa1dcd59-2e11-4aa6-826e-f520960997df" />
<img width="1344" height="581" alt="image" src="https://github.com/user-attachments/assets/0eeed3a6-f0a9-4e01-9e79-09d859f625ae" />
<img width="1344" height="549" alt="image" src="https://github.com/user-attachments/assets/0c1e1086-0daf-476c-aae1-799450f7863e" />






---

## 🛠️ Tech Stack

| Technology | Description |
|---|---|
| Google Apps Script | Backend and application logic |
| JavaScript | Interactive functionality |
| HTML5 | Web page structure |
| CSS3 | UI styling and responsive design |
| Google Sheets | Database and data management |
| Google Drive | File and image storage integration |

---

# 🚀 Installation & Setup Guide

Follow these steps to set up and run ZTR Race Hub using Google Apps Script.

## 1. Prerequisites

Before getting started, make sure you have:

- A Google Account.
- Access to Google Apps Script.
- Access to Google Sheets.
- A GitHub account (for accessing the source code).

## 2. Create a Google Spreadsheet

1. Open [Google Sheets](https://sheets.google.com/).
2. Create a new spreadsheet.
3. Set up the required sheets according to the application's database structure.
4. Prepare the columns and headers based on the application's source code.
5. Copy the Spreadsheet ID from its URL.

Example URL:

`https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`

Save the Spreadsheet ID for the next configuration step.

## 3. Create a Google Apps Script Project

1. Open [Google Apps Script](https://script.google.com/).
2. Click **New Project**.
3. Give the project a name, for example `ZTR Race Hub`.
4. Open the Apps Script editor.
5. Add the source code files from this repository.

Depending on the project structure, files may include:

- `.gs` — Backend application logic.
- `.html` — Frontend interface.
- `.css` — Styling.
- `.js` — Client-side functionality.

Make sure all required files are included.

## 4. Configure the Application

Configure the application to connect with your Google Spreadsheet.

Use the Spreadsheet ID created in Step 2.

Example configuration:

```javascript
const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID';
```

> Note: This is an example configuration. Adjust the variable name and configuration method to match the actual source code.

Also check the application's configuration for:
- Spreadsheet references.
- Google Drive folder IDs.
- Admin authentication.
- Image upload settings.
- Event and runner data settings.

## 5. Configure Google Drive

If the application uses Google Drive for storing race flyers, runner photos, or event documentation:

1. Open [Google Drive](https://drive.google.com/).
2. Create the required storage folders.
3. Copy each folder ID.
4. Update the folder ID references in the application source code.
5. Ensure the application has the necessary access permissions.

## 6. Deploy as a Web Application

After all source code and configurations are ready:

1. Open your Google Apps Script project.
2. Click **Deploy**.
3. Select **New deployment**.
4. Choose **Web app** as the deployment type.
5. Configure the deployment settings:
   - Execute as: Me.
   - Who has access: Choose the appropriate access level for your application.
6. Click **Deploy**.
7. Authorize the requested Google permissions.
8. Copy the generated Web App URL.

Your application is now accessible through its deployment URL.

## 7. Updating the Application

Whenever you make changes to the source code:

1. Open your Google Apps Script project.
2. Edit the necessary files.
3. Save the changes.
4. Open **Deploy → Manage deployments**.
5. Edit the existing deployment.
6. Select a new version.
7. Click **Deploy**.

Use the existing deployment URL to access the updated application.

---

# ✨ Main Features

| Feature | Description |
|---|---|
| Race Flyer Directory | Collection of running event flyers |
| Tracking Flyer | Runner registration and participation tracking |
| Event | Running event information |
| Agenda ZTR | Upcoming and past community agendas |
| ZTR Moments | Community activity documentation |
| Finisher | Runner achievements and race documentation |
| About Us | Community profile and information |
| Admin Dashboard | Application and data management |

---

# 🔐 Security & Configuration Notes

- Never upload sensitive credentials or private authentication tokens to a public repository.
- Do not expose administrator passwords or private account information.
- Review Google Sheets and Google Drive sharing permissions.
- Configure Web App access according to your security requirements.
- Keep sensitive configuration values outside publicly accessible source code.

---

# 📂 Project Structure

The source code can be organized according to the following structure:

```text
ztr-race-hub/
│
├── Code.gs
├── Index.html
├── Styles.html
├── JavaScript.html
│
├── README.md
└── screenshots/
    ├── home.png
    ├── dashboard.png
    └── tracking.png
```

*Note: The structure above is an example. Adjust it to match the actual files in your Google Apps Script project.*

---

# 👨‍💻 Developer

**Adi Pangestu**

- Project: ZTR Race Hub
- Organization: Zero To Runners Cirebon
- Platform: Google Apps Script
- Category: Web Application Development

---

### About ZTR

Zero To Runners Cirebon is a running community that provides an inclusive, supportive, and comfortable environment for beginner runners.

**NO PACE, NO PRESSURE. JUST START.**

---

⭐ If you find this project useful, feel free to explore the repository and learn from its implementation.
