ARAMCO FUTSAL CRICKET ARENA
FULL FIREBASE LIVE BOOKING SYSTEM
SETUP GUIDE

====================================

1. FILES INCLUDED
   ====================================

```text
index.html
style.css
script.js
firebase.js
admin.js
firebase-config.js
auth.js
notifications.js
chatbot.js
README_SETUP.txt
firestore-rules.txt
images/
```

====================================
2. CREATE FOLDER STRUCTURE
==========================

Create a folder:

```text
aramco-booking-system
```

Inside create:

```text
images/
```

Add these images:

```text
logo.png
chatbot-logo.png
indoor-bg.jpg
ground1.jpg
ground2.jpg
ground3.jpg
ground4.jpg
viewing.jpg
prayer.jpg
gathering.jpg
```

====================================
3. CREATE FIREBASE PROJECT
==========================

Go to:

https://console.firebase.google.com

Click:

```text
Create Project
```

Project Name:

```text
aramco-booking
```

Press Continue → Create.

====================================
4. ENABLE FIRESTORE DATABASE
============================

Open Firebase project

Go to:

```text
Firestore Database
```

Click:

```text
Create Database
```

Choose:

```text
Start in Test Mode
```

Location:

Choose nearest region.

Press:

```text
Enable
```

====================================
5. ENABLE AUTHENTICATION
========================

Go to:

```text
Authentication
```

Click:

```text
Get Started
```

Open:

```text
Sign-in Method
```

Enable:

```text
Anonymous Authentication
```

Save.

====================================
6. ADD WEB APP
==============

Go to:

```text
Project Settings
```

Click:

```text
</> Web App
```

App Name:

```text
aramco-booking
```

Copy Firebase Config.

Open:

```text
firebase-config.js
```

Replace:

```javascript
apiKey
authDomain
projectId
storageBucket
messagingSenderId
appId
```

with your real Firebase keys.

====================================
7. ADD FIRESTORE RULES
======================

Go to:

```text
Firestore Database
```

Open:

```text
Rules
```

Delete everything.

Paste code from:

```text
firestore-rules.txt
```

Press:

```text
Publish
```

====================================
8. ADMIN LOGIN
==============

Default Login:

```text
Username: admin
Password: admin
```

To change admin password:

Open:

```text
admin.js
```

Change:

```javascript
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin";
```

====================================
9. PRICING SETTINGS
===================

Day Time:

```text
LKR 1000 / hour
```

Night Time After 6PM:

```text
LKR 1500 / hour
```

Change price:

Open:

```text
script.js
```

Edit:

```javascript
const DAY_PRICE = 1000;
const NIGHT_PRICE = 1500;
```

====================================
10. WHATSAPP NUMBER
===================

Current:

```text
0759999477
```

Change number in:

```text
script.js
chatbot.js
index.html
firebase.js
```

Search:

```text
94759999477
```

Replace with your number.

====================================
11. HOST ON GITHUB
==================

Create GitHub repository.

Upload all files.

Enable:

```text
Settings > Pages
```

Branch:

```text
main
```

Save.

Website:

```text
https://yourusername.github.io/repository-name
```

====================================
12. HOST ON CLOUDFLARE
======================

Go to:

https://dash.cloudflare.com

Open:

```text
Workers & Pages
```

Click:

```text
Create Application
```

Select:

```text
Pages
```

Upload project folder.

Deploy.

You will get:

```text
https://yourproject.pages.dev
```

====================================
13. HOW BOOKING WORKS
=====================

Customer books →

```text
PENDING
```

Admin gets notification →

Admin approves →

```text
CONFIRMED
```

Slot becomes:

```text
BOOKED
```

Everyone can see live booked time.

====================================
14. FEATURES INCLUDED
=====================

✓ Firebase Live Save
✓ Admin Dashboard
✓ Admin Login
✓ Stay Logged In
✓ Live Booking Status
✓ 30 Minute Slots
✓ WhatsApp Booking
✓ Google Maps
✓ Mobile UI
✓ Chatbot
✓ Gallery
✓ Prayer Place
✓ Viewing Point
✓ Notifications
✓ Revenue Dashboard
✓ Cloudflare Ready
✓ GitHub Ready
