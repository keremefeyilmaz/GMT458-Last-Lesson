# GMT458 Web GIS - Last Lesson Assignment

Student: Kerem Efe Yilmaz
Student ID: 2220674061
Date: 22 December 2026

## 1. User Authentication
A registration and login interface was developed using
HTML, JavaScript, Node.js and Express.
Passwords are hashed using bcrypt.

## 2. Postman Tests
- Successful login: 200 OK
- Incorrect password: 401 Unauthorized
- Error message: Invalid credentials

## 3. Hometown Selection
An interactive map was developed using Leaflet
and OpenStreetMap. Authenticated users can select
their hometown and save its coordinates in SQLite.

Selected hometown: Sakarya
Latitude: 40.787820
Longitude: 30.476074

The saved coordinates were verified directly
in the SQLite database.

## 4. Claude API Error
An invalid API key was intentionally submitted
to the Anthropic API.

Observed status: HTTP 401
Error type: authentication_error
Message: invalid x-api-key

## Installation and Execution

npm ci
mkdir -p data
node index.js

Open http://localhost:3001 in a browser.
Create a test account before signing in.

## AI Assistance
ChatGPT was used for implementation guidance,
documentation and troubleshooting. The commands
and application tests were executed locally.


## 5. Implementation and Test Evidence

### User Login Form
![Login Form](evidence/00-login-form.png)

### Successful Postman Login - 200 OK
![Successful Login](evidence/01-postman-successful-login.png)

### Invalid Login - 401 Unauthorized
![Invalid Login](evidence/02-postman-invalid-login.png)

### Hometown Selection
![Hometown Map](evidence/03-hometown-map.png)

### Restored Hometown
![Saved Hometown](evidence/04-hometown-restored.png)

### SQLite Database Verification
![Database](evidence/05-sqlite-verification.png)

### Claude API Authentication Error
![Claude Error](evidence/06-claude-api-401.png)
