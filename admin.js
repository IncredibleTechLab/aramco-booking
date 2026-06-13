// ADMIN LOGIN SYSTEM

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin";

let isAdminLoggedIn =
  localStorage.getItem("adminLoggedIn") === "true";

// ADMIN LOGIN MODAL HTML

document.addEventListener("DOMContentLoaded", () => {
  createAdminLoginModal();
  updateAdminButton();

  const adminBtn =
    document.getElementById("adminLoginBtn");

  if (adminBtn) {
    adminBtn.addEventListener("click", () => {
      if (isAdminLoggedIn) {
        openAdminPanel();
      } else {
        openAdminLogin();
      }
    });
  }
});

// CREATE ADMIN LOGIN POPUP

function createAdminLoginModal() {
  const modal =
    document.createElement("div");

  modal.id = "adminModal";

  modal.innerHTML = `
    <div class="admin-modal-box">

      <h2>Admin Login</h2>

      <input
        type="text"
        id="adminUsername"
        placeholder="Username">

      <input
        type="password"
        id="adminPassword"
        placeholder="Password">

      <button
        class="book-btn"
        onclick="adminLogin()">
        Login
      </button>

      <button
        class="secondary-btn"
        onclick="closeAdminLogin()">
        Close
      </button>

    </div>
  `;

  document.body.appendChild(modal);

  addAdminModalCSS();
}

// ADMIN MODAL CSS

function addAdminModalCSS() {
  const style =
    document.createElement("style");

  style.innerHTML = `
    #adminModal{
      position:fixed;
      inset:0;
      background:rgba(0,0,0,.85);
      z-index:5000;
      display:none;
      align-items:center;
      justify-content:center;
      padding:20px;
    }

    .admin-modal-box{
      width:100%;
      max-width:420px;
      background:linear-gradient(180deg,#0d1b13,#07100b);
      border:1px solid #1f4a31;
      border-radius:25px;
      padding:28px;
      box-shadow:0 25px 70px rgba(0,0,0,.6);
      text-align:center;
    }

    .admin-modal-box h2{
      margin-bottom:20px;
      color:#18d26e;
    }

    .admin-modal-box input{
      width:100%;
      padding:14px;
      margin-bottom:14px;
      border-radius:14px;
      border:1px solid #1f4a31;
      background:#050806;
      color:white;
      outline:none;
    }

    .admin-modal-box button{
      width:100%;
      margin-top:10px;
    }

    #adminPanel{
      display:none;
      padding:78px 7%;
    }

    .admin-dashboard{
      background:linear-gradient(180deg,#0d1b13,#07100b);
      border:1px solid #1f4a31;
      border-radius:28px;
      padding:25px;
      box-shadow:0 22px 60px rgba(0,0,0,.45);
    }

    .admin-top{
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:15px;
      flex-wrap:wrap;
      margin-bottom:20px;
    }

    .admin-stats{
      display:grid;
      grid-template-columns:repeat(3,1fr);
      gap:14px;
      margin-bottom:20px;
    }

    .admin-stat{
      background:#050806;
      border:1px solid #1f4a31;
      border-radius:16px;
      padding:16px;
      text-align:center;
    }

    .admin-stat h3{
      color:#ffd84d;
      font-size:26px;
    }

    .admin-stat p{
      color:#a9c8b6;
      font-size:13px;
    }

    .admin-booking-card{
      background:#050806;
      border:1px solid #1f4a31;
      border-radius:18px;
      padding:16px;
      margin-bottom:12px;
    }

    .admin-booking-card.pending{
      border-color:#ff9f43;
    }

    .admin-booking-card.confirmed{
      border-color:#18d26e;
    }

    .admin-booking-card.cancelled{
      border-color:#ff5b5b;
      opacity:.75;
    }

    .admin-actions{
      display:flex;
      gap:8px;
      flex-wrap:wrap;
      margin-top:12px;
    }

    .admin-actions button{
      border:1px solid #1f4a31;
      background:#10251b;
      color:#18d26e;
      border-radius:10px;
      padding:9px 12px;
      font-weight:900;
      cursor:pointer;
    }

    .admin-actions .confirm{
      background:rgba(24,210,110,.16);
    }

    .admin-actions .cancel{
      background:rgba(255,159,67,.16);
      color:#ffc58a;
    }

    .admin-actions .delete{
      background:rgba(255,91,91,.16);
      color:#ff9b9b;
    }

    @media(max-width:650px){
      .admin-stats{
        grid-template-columns:1fr;
      }

      #adminPanel{
        padding:55px 5%;
      }
    }
  `;

  document.head.appendChild(style);
}

// OPEN LOGIN

function openAdminLogin() {
  document.getElementById("adminModal")
    .style.display = "flex";
}

// CLOSE LOGIN

function closeAdminLogin() {
  document.getElementById("adminModal")
    .style.display = "none";
}

// LOGIN CHECK

function adminLogin() {
  const username =
    document.getElementById("adminUsername").value;

  const password =
    document.getElementById("adminPassword").value;

  if (
    username === ADMIN_USERNAME &&
    password === ADMIN_PASSWORD
  ) {
    localStorage.setItem("adminLoggedIn", "true");
    isAdminLoggedIn = true;

    closeAdminLogin();
    updateAdminButton();
    createAdminPanel();
    openAdminPanel();

    showAdminNotification(
      "Admin login successful."
    );

  } else {
    alert("Wrong admin username or password.");
  }
}

// LOGOUT ADMIN

function adminLogout() {
  localStorage.removeItem("adminLoggedIn");
  isAdminLoggedIn = false;

  updateAdminButton();

  const panel =
    document.getElementById("adminPanel");

  if (panel) {
    panel.style.display = "none";
  }

  showAdminNotification(
    "Admin logged out."
  );
}

// UPDATE NAV BUTTON

function updateAdminButton() {
  const btn =
    document.getElementById("adminLoginBtn");

  if (!btn) return;

  btn.innerText =
    isAdminLoggedIn
    ? "Admin Panel"
    : "Admin Login";
}

// CREATE ADMIN PANEL

function createAdminPanel() {
  if (document.getElementById("adminPanel")) return;

  const section =
    document.createElement("section");

  section.id = "adminPanel";

  section.innerHTML = `
    <div class="admin-dashboard">

      <div class="admin-top">

        <div>
          <h2>Admin Dashboard</h2>
          <p style="color:#a9c8b6">
            Manage booking requests and confirmations
          </p>
        </div>

        <button
          class="secondary-btn"
          onclick="adminLogout()">
          Logout
        </button>

      </div>

      <input
        type="date"
        id="adminDate">

      <div class="admin-stats">

        <div class="admin-stat">
          <h3 id="adminTotal">0</h3>
          <p>Total Bookings</p>
        </div>

        <div class="admin-stat">
          <h3 id="adminConfirmed">0</h3>
          <p>Confirmed</p>
        </div>

        <div class="admin-stat">
          <h3 id="adminRevenue">LKR 0</h3>
          <p>Revenue</p>
        </div>

      </div>

      <div id="adminBookingsList"></div>

    </div>
  `;

  document.body.appendChild(section);

  const today =
    new Date().toISOString().split("T")[0];

  document.getElementById("adminDate").value = today;

  document
    .getElementById("adminDate")
    .addEventListener("change", () => {
      if (typeof listenBookingsByDate === "function") {
        listenBookingsByDate(
          document.getElementById("adminDate").value
        );
      }
    });
}

// OPEN ADMIN PANEL

function openAdminPanel() {
  createAdminPanel();

  document.getElementById("adminPanel")
    .style.display = "block";

  document
    .getElementById("adminPanel")
    .scrollIntoView({
      behavior:"smooth"
    });

  if (typeof listenBookingsByDate === "function") {
    listenBookingsByDate(
      document.getElementById("adminDate").value
    );
  }
}

// RENDER ADMIN BOOKINGS FROM FIREBASE

function renderAdminBookings(bookings) {
  if (!isAdminLoggedIn) return;

  const list =
    document.getElementById("adminBookingsList");

  if (!list) return;

  list.innerHTML = "";

  const total =
    bookings.length;

  const confirmed =
    bookings.filter(
      b => b.status === "Confirmed"
    );

  const revenue =
    confirmed.reduce(
      (sum,b) => sum + Number(b.price || 0),
      0
    );

  document.getElementById("adminTotal")
    .innerText = total;

  document.getElementById("adminConfirmed")
    .innerText = confirmed.length;

  document.getElementById("adminRevenue")
    .innerText =
    "LKR " + revenue;

  if (bookings.length === 0) {
    list.innerHTML =
    `<p style="color:#a9c8b6">
      No bookings for this day.
    </p>`;
    return;
  }

  bookings.forEach(booking => {

    const card =
    document.createElement("div");

    card.className =
    "admin-booking-card " +
    booking.status.toLowerCase();

    card.innerHTML = `
      <h3>${booking.name}</h3>

      <p>
        <b>Phone:</b>
        ${booking.phone}
      </p>

      <p>
        <b>Date:</b>
        ${booking.date}
      </p>

      <p>
        <b>Time:</b>
        ${formatTime(booking.time)}
      </p>

      <p>
        <b>Hours:</b>
        ${booking.hours}
      </p>

      <p>
        <b>Purpose:</b>
        ${booking.purpose}
      </p>

      <p>
        <b>Status:</b>
        ${booking.status}
      </p>

      <p>
        <b>Price:</b>
        LKR ${booking.price || 0}
      </p>

      <div class="admin-actions">

        <button
          class="confirm"
          onclick="updateBookingStatus('${booking.id}','Confirmed')">
          Confirm
        </button>

        <button
          class="cancel"
          onclick="updateBookingStatus('${booking.id}','Cancelled')">
          Cancel
        </button>

        <button
          onclick="updateBookingStatus('${booking.id}','Pending')">
          Pending
        </button>

        <button
          class="delete"
          onclick="deleteFirebaseBooking('${booking.id}')">
          Delete
        </button>

      </div>
    `;

    list.appendChild(card);
  });
}

// IF ALREADY LOGGED IN

document.addEventListener("DOMContentLoaded", () => {
  if (isAdminLoggedIn) {
    createAdminPanel();
  }
});