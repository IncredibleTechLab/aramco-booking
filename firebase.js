// FIREBASE LIVE BOOKING SYSTEM

async function saveBookingToFirebase(booking) {
  try {
    await db.collection("bookings").add({
      name: booking.name,
      phone: booking.phone,
      date: booking.date,
      time: booking.time,
      hours: booking.hours,
      purpose: booking.purpose,
      notes: booking.notes,
      status: "Pending",
      price: calculateBookingPrice(
        booking.time,
        booking.hours
      ),
      createdAt:
        firebase.firestore.FieldValue.serverTimestamp()
    });

    showUserNotification(
      "Booking request sent. Waiting for admin confirmation."
    );

  } catch (error) {
    console.error(error);
    alert("Firebase booking save failed.");
  }
}

// CALCULATE PRICE FOR FIREBASE

function calculateBookingPrice(time, hours) {
  const hour =
    parseInt(time.split(":")[0]);

  const rate =
    hour >= 18 ? 1500 : 1000;

  return rate * parseFloat(hours);
}

// LOAD BOOKINGS BY DATE LIVE

function listenBookingsByDate(date) {
  db.collection("bookings")
    .where("date", "==", date)
    .onSnapshot(snapshot => {

      const bookings = [];

      snapshot.forEach(doc => {
        bookings.push({
          id: doc.id,
          ...doc.data()
        });
      });

      renderFirebaseSlots(bookings);
      renderAdminBookings(bookings);
      renderBookingLogs(bookings);
    });
}

// RENDER LIVE SLOTS

function renderFirebaseSlots(bookings) {
  const slotContainer =
    document.getElementById("slotContainer");

  if (!slotContainer) return;

  slotContainer.innerHTML = "";

  for (let hour = 6; hour < 24; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {

      const h =
        hour.toString().padStart(2, "0");

      const m =
        minute.toString().padStart(2, "0");

      const time =
        `${h}:${m}`;

      const slot =
        document.createElement("div");

      slot.className = "slot";

      slot.innerHTML = formatTime(time);

      const confirmed =
        bookings.find(b =>
          b.time === time &&
          b.status === "Confirmed"
        );

      const pending =
        bookings.find(b =>
          b.time === time &&
          b.status === "Pending"
        );

      if (confirmed) {
        slot.classList.add("booked");
        slot.innerHTML += "<br>BOOKED";
      } else if (pending) {
        slot.classList.add("pending");
        slot.innerHTML += "<br>PENDING";
      } else {
        slot.innerHTML += "<br>Available";
      }

      slotContainer.appendChild(slot);
    }
  }
}

// UPDATE BOOKING STATUS

async function updateBookingStatus(id, status) {
  try {
    await db.collection("bookings")
      .doc(id)
      .update({
        status: status,
        updatedAt:
          firebase.firestore.FieldValue.serverTimestamp()
      });

    showAdminNotification(
      "Booking updated to " + status
    );

  } catch (error) {
    console.error(error);
    alert("Status update failed.");
  }
}

// DELETE BOOKING

async function deleteFirebaseBooking(id) {
  if (!confirm("Delete this booking?")) return;

  try {
    await db.collection("bookings")
      .doc(id)
      .delete();

    showAdminNotification(
      "Booking deleted."
    );

  } catch (error) {
    console.error(error);
    alert("Delete failed.");
  }
}

// OVERRIDE NORMAL BOOKING BUTTON FOR FIREBASE

async function firebaseBookNow() {
  const name =
    document.getElementById("name").value.trim();

  const phone =
    document.getElementById("phone").value.trim();

  const date =
    document.getElementById("bookingDate").value;

  const time =
    document.getElementById("bookingTime").value;

  const hours =
    document.getElementById("hours").value;

  const purpose =
    document.getElementById("purpose").value;

  const notes =
    document.getElementById("notes").value;

  if (!name || !phone || !date || !time) {
    alert("Please fill all booking details.");
    return;
  }

  const booking = {
    name,
    phone,
    date,
    time,
    hours,
    purpose,
    notes
  };

  await saveBookingToFirebase(booking);

  sendFirebaseWhatsapp(booking);

  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("notes").value = "";
}

// WHATSAPP MESSAGE

function sendFirebaseWhatsapp(booking) {
  const price =
    calculateBookingPrice(
      booking.time,
      booking.hours
    );

  const message = `
Hello Aramco Futsal Cricket Arena,

Booking Request

Name: ${booking.name}
Phone: ${booking.phone}
Date: ${booking.date}
Time: ${formatTime(booking.time)}
Hours: ${booking.hours}
Purpose: ${booking.purpose}
Price: LKR ${price}
Status: Pending

Please confirm my booking.
`;

  const url =
    "https://wa.me/94759999477?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank");
}

// START LIVE LISTENER

document.addEventListener("DOMContentLoaded", () => {
  const dateInput =
    document.getElementById("bookingDate");

  if (dateInput) {
    listenBookingsByDate(dateInput.value);

    dateInput.addEventListener("change", () => {
      listenBookingsByDate(dateInput.value);
    });
  }

  const bookBtn =
    document.getElementById("bookBtn");

  if (bookBtn) {
    bookBtn.onclick = firebaseBookNow;
  }
});