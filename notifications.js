// NOTIFICATION SYSTEM
// Works on GitHub / Cloudflare / Firebase hosting

// CREATE TOAST UI

document.addEventListener("DOMContentLoaded", () => {
  createToastBox();
  requestBrowserNotificationPermission();
});

// TOAST BOX

function createToastBox() {
  if (document.getElementById("toastBox")) return;

  const toast =
    document.createElement("div");

  toast.id = "toastBox";

  toast.innerHTML = `
    <div id="toastTitle"></div>
    <div id="toastMessage"></div>
  `;

  document.body.appendChild(toast);

  addToastCSS();
}

// TOAST CSS

function addToastCSS() {
  const style =
    document.createElement("style");

  style.innerHTML = `
    #toastBox{
      position:fixed;
      top:90px;
      right:20px;
      width:min(360px,90%);
      background:linear-gradient(135deg,#0d1b13,#143b24);
      border:1px solid #18d26e;
      color:white;
      padding:16px;
      border-radius:18px;
      box-shadow:0 22px 60px rgba(0,0,0,.45);
      z-index:9000;
      display:none;
      animation:toastSlide .35s ease both;
    }

    #toastTitle{
      color:#ffd84d;
      font-weight:900;
      margin-bottom:6px;
      font-size:16px;
    }

    #toastMessage{
      color:#d9ffe6;
      line-height:1.5;
      font-size:14px;
    }

    @keyframes toastSlide{
      from{
        opacity:0;
        transform:translateX(40px);
      }
      to{
        opacity:1;
        transform:translateX(0);
      }
    }

    @media(max-width:650px){
      #toastBox{
        top:80px;
        right:12px;
        left:12px;
        width:auto;
      }
    }
  `;

  document.head.appendChild(style);
}

// SHOW TOAST

function showToast(title, message) {
  const box =
    document.getElementById("toastBox");

  const toastTitle =
    document.getElementById("toastTitle");

  const toastMessage =
    document.getElementById("toastMessage");

  if (!box) return;

  toastTitle.innerText = title;
  toastMessage.innerText = message;

  box.style.display = "block";

  setTimeout(() => {
    box.style.display = "none";
  }, 4500);
}

// BROWSER NOTIFICATION PERMISSION

function requestBrowserNotificationPermission() {
  if (!("Notification" in window)) return;

  if (Notification.permission === "default") {
    Notification.requestPermission();
  }
}

// SHOW BROWSER NOTIFICATION

function showBrowserNotification(title, message) {
  if (!("Notification" in window)) return;

  if (Notification.permission === "granted") {
    new Notification(title, {
      body: message
    });
  }
}

// USER NOTIFICATION

function showUserNotification(message) {
  showToast(
    "Booking Notification",
    message
  );

  showBrowserNotification(
    "Aramco Booking",
    message
  );
}

// ADMIN NOTIFICATION

function showAdminNotification(message) {
  showToast(
    "Admin Notification",
    message
  );

  showBrowserNotification(
    "Admin Panel",
    message
  );
}

// NEW BOOKING NOTIFICATION

function notifyNewBooking(booking) {
  const message =
    `${booking.name} requested booking on ${booking.date} at ${formatTime(booking.time)}.`;

  showAdminNotification(message);
}

// CONFIRMATION NOTIFICATION

function notifyBookingConfirmed(booking) {
  const message =
    `Your booking on ${booking.date} at ${formatTime(booking.time)} has been confirmed.`;

  showUserNotification(message);
}

// CANCEL NOTIFICATION

function notifyBookingCancelled(booking) {
  const message =
    `Your booking on ${booking.date} at ${formatTime(booking.time)} has been cancelled.`;

  showUserNotification(message);
}