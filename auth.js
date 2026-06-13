// AUTH SYSTEM
// This file handles simple user session + optional Firebase anonymous auth.

// USER SESSION

let currentUser = null;

// START AUTH

document.addEventListener("DOMContentLoaded", () => {
  initAuth();
});

// INIT AUTH

function initAuth() {
  const savedUser =
    localStorage.getItem("aramcoUser");

  if (savedUser) {
    currentUser =
      JSON.parse(savedUser);
  }

  firebaseAnonymousLogin();
}

// FIREBASE ANONYMOUS LOGIN
// Enable Anonymous Authentication in Firebase Console
// Authentication > Sign-in method > Anonymous > Enable

function firebaseAnonymousLogin() {
  if (!auth) return;

  auth.onAuthStateChanged(user => {
    if (user) {
      currentUser = {
        uid:user.uid,
        type:"guest"
      };

      localStorage.setItem(
        "aramcoUser",
        JSON.stringify(currentUser)
      );
    } else {
      auth.signInAnonymously()
        .then(result => {
          currentUser = {
            uid:result.user.uid,
            type:"guest"
          };

          localStorage.setItem(
            "aramcoUser",
            JSON.stringify(currentUser)
          );
        })
        .catch(error => {
          console.error(
            "Anonymous login failed:",
            error
          );
        });
    }
  });
}

// GET CURRENT USER ID

function getCurrentUserId() {
  if (currentUser && currentUser.uid) {
    return currentUser.uid;
  }

  return "guest_" + Date.now();
}

// SAVE USER BOOKING REFERENCE

function saveUserBookingReference(bookingId) {
  let myBookings =
    JSON.parse(
      localStorage.getItem("myBookings")
    ) || [];

  myBookings.push(bookingId);

  localStorage.setItem(
    "myBookings",
    JSON.stringify(myBookings)
  );
}

// CHECK IF ADMIN

function checkAdminAccess() {
  return localStorage
    .getItem("adminLoggedIn") === "true";
}