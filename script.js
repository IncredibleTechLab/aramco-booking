// MOBILE MENU

function toggleMenu() {
  document
    .getElementById("navMenu")
    .classList.toggle("active");
}

// SETTINGS

const DAY_PRICE = 1000;
const NIGHT_PRICE = 1500;

// 24 HOURS BOOKING SYSTEM
const openHour = 0;
const closeHour = 24;

// ELEMENTS

const bookingTime =
document.getElementById("bookingTime");

const bookingDate =
document.getElementById("bookingDate");

const hours =
document.getElementById("hours");

const totalPrice =
document.getElementById("price");

const slotContainer =
document.getElementById("slotContainer");

// TODAY DATE

function getTodayDate(){
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().split("T")[0];
}

if(bookingDate){
  bookingDate.value = getTodayDate();
}

// GENERATE 30 MIN SLOT - 24 HOURS

function generateTimeSlots() {

  if(!bookingTime) return;

  bookingTime.innerHTML =
  `<option value="">
  Select Time
  </option>`;

  for(let hour = openHour;
      hour < closeHour;
      hour++) {

    for(let minute = 0;
        minute < 60;
        minute += 30) {

      let h =
      hour.toString()
      .padStart(2,"0");

      let m =
      minute.toString()
      .padStart(2,"0");

      let time =
      `${h}:${m}`;

      let option =
      document.createElement("option");

      option.value = time;
      option.innerText =
      formatTime(time);

      bookingTime
      .appendChild(option);
    }
  }
}

// FORMAT TIME

function formatTime(time){

  if(!time) return "";

  let [hour,minute] =
  time.split(":");

  hour = parseInt(hour);

  let ampm =
  hour >= 12 ? "PM" : "AM";

  let hour12 =
  hour % 12 || 12;

  return `${hour12}:${minute} ${ampm}`;
}

// CALCULATE PRICE

function updatePrice(){

  if(!bookingTime || !hours || !totalPrice) return;

  const selectedTime =
  bookingTime.value;

  const totalHours =
  parseFloat(hours.value);

  if(!selectedTime){
    totalPrice.innerText =
    "LKR 0";
    return;
  }

  const hour =
  parseInt(
    selectedTime.split(":")[0]
  );

  let rate =
  hour >= 18 ? NIGHT_PRICE : DAY_PRICE;

  let total =
  rate * totalHours;

  totalPrice.innerText =
  `LKR ${total}`;
}

// SAVE BOOKING

const bookBtn = document.getElementById("bookBtn");

if(bookBtn){
  bookBtn.addEventListener(
    "click",
    saveBooking
  );
}

function saveBooking(){

  const name =
  document
  .getElementById("name")
  .value.trim();

  const phone =
  document
  .getElementById("phone")
  .value.trim();

  const date =
  bookingDate.value;

  const time =
  bookingTime.value;

  const selectedHours =
  hours.value;

  const purpose =
  document
  .getElementById("purpose")
  .value;

  const notes =
  document
  .getElementById("notes")
  .value;

  if(
    !name ||
    !phone ||
    !date ||
    !time
  ){
    alert(
      "Please fill all fields"
    );
    return;
  }

  const booking = {
    id: Date.now(),
    name,
    phone,
    date,
    time,
    hours:selectedHours,
    purpose,
    notes,
    status:"Pending"
  };

  let bookings =
  JSON.parse(
    localStorage
    .getItem("aramcoBookings")
  ) || [];

  bookings.push(booking);

  localStorage.setItem(
    "aramcoBookings",
    JSON.stringify(bookings)
  );

  showNiceMessage(
    "Booking request sent. Waiting for admin confirmation."
  );

  sendWhatsapp(booking);

  loadSlots();
}

// NICE TOAST MESSAGE

function showNiceMessage(message){
  let box =
  document.createElement("div");

  box.style.position = "fixed";
  box.style.top = "90px";
  box.style.right = "20px";
  box.style.zIndex = "9999";
  box.style.background = "#ffffff";
  box.style.color = "#1e2d24";
  box.style.border = "2px solid #38b46a";
  box.style.padding = "15px 18px";
  box.style.borderRadius = "16px";
  box.style.boxShadow = "0 18px 45px rgba(56,180,106,.18)";
  box.style.fontWeight = "800";
  box.innerHTML = message;

  document.body.appendChild(box);

  setTimeout(() => {
    box.remove();
  }, 4000);
}

// SEND WHATSAPP

function sendWhatsapp(booking){

  let message =

`Hello Aramco Futsal Cricket Arena

Booking Request

Name: ${booking.name}

Phone:
${booking.phone}

Date:
${booking.date}

Time:
${formatTime(booking.time)}

Hours:
${booking.hours}

Purpose:
${booking.purpose}

Status:
Pending

Please confirm my booking.`;

  let url =

`https://wa.me/94759999477?text=
${encodeURIComponent(message)}`;

  window.open(
    url,
    "_blank"
  );
}

// LOAD BOOKED SLOT

function loadSlots(){

  if(!slotContainer || !bookingDate) return;

  slotContainer.innerHTML = "";

  let selectedDate =
  bookingDate.value;

  let bookings =
  JSON.parse(
    localStorage
    .getItem("aramcoBookings")
  ) || [];

  let todayBookings =
  bookings.filter(
    booking =>
    booking.date === selectedDate
  );

  for(let hour = openHour;
      hour < closeHour;
      hour++){

    for(let minute = 0;
        minute < 60;
        minute += 30){

      let h =
      hour.toString()
      .padStart(2,"0");

      let m =
      minute.toString()
      .padStart(2,"0");

      let time =
      `${h}:${m}`;

      let slot =
      document.createElement("div");

      slot.className =
      "slot";

      slot.innerHTML =
      formatTime(time);

      let booked =
      todayBookings.find(
        b =>
        b.time === time &&
        b.status ===
        "Confirmed"
      );

      let pending =
      todayBookings.find(
        b =>
        b.time === time &&
        b.status ===
        "Pending"
      );

      if(booked){

        slot.classList
        .add("booked");

        slot.innerHTML +=
        "<br>BOOKED";

      }

      else if(pending){

        slot.classList
        .add("pending");

        slot.innerHTML +=
        "<br>PENDING";
      }

      else{
        slot.innerHTML +=
        "<br>Available";
      }

      slotContainer
      .appendChild(slot);
    }
  }
}

// EVENTS

if(bookingTime){
  bookingTime.addEventListener(
    "change",
    () => {
      updatePrice();
      loadSlots();
    }
  );
}

if(hours){
  hours.addEventListener(
    "change",
    updatePrice
  );
}

if(bookingDate){
  bookingDate.addEventListener(
    "change",
    loadSlots
  );
}

// SCROLL REVEAL ANIMATION

document.addEventListener("DOMContentLoaded", () => {

  document
    .querySelectorAll(
      "section, .booking-form, .slot-view, .price-card, .facility-card, .gallery-grid img"
    )
    .forEach(el =>
      el.classList.add("reveal")
    );

  function revealOnScroll(){
    document
      .querySelectorAll(".reveal")
      .forEach(el => {

        const top =
        el.getBoundingClientRect().top;

        if(top < window.innerHeight - 80){
          el.classList.add("active");
        }

      });
  }

  window.addEventListener(
    "scroll",
    revealOnScroll
  );

  revealOnScroll();
});

// ADD FLOATING SPORTS IF NOT EXIST

document.addEventListener("DOMContentLoaded", () => {
  if(!document.querySelector(".float-ball")){
    document.body.insertAdjacentHTML(
      "beforeend",
      `
      <div class="floating-sport float-ball">⚽</div>
      <div class="floating-sport float-bat">🏏</div>
      <div class="floating-sport float-cricket">🏏</div>
      <div class="sports-pop">⚽ 🏏 Book Your Slot Now</div>
      `
    );
  }
});

// INIT

generateTimeSlots();
loadSlots();
updatePrice();

// PREMIUM SCROLL ANIMATION

document.addEventListener(
"DOMContentLoaded",
() => {

  // NORMAL ANIMATION
  document
  .querySelectorAll(
  "section, .booking-form, .price-card, .slot-view"
  )
  .forEach(el => {
    el.classList.add("reveal");
  });

  // LEFT
  document
  .querySelectorAll(
  ".facility-card:nth-child(odd)"
  )
  .forEach(el => {
    el.classList.add("reveal-left");
  });

  // RIGHT
  document
  .querySelectorAll(
  ".facility-card:nth-child(even)"
  )
  .forEach(el => {
    el.classList.add("reveal-right");
  });

  // ZOOM FOR GALLERY
  document
  .querySelectorAll(
  ".gallery-grid img"
  )
  .forEach(el => {
    el.classList.add("reveal-zoom");
  });

  function revealOnScroll(){

    const elements =
    document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right, .reveal-zoom"
    );

    elements.forEach(el => {

      const top =
      el.getBoundingClientRect().top;

      const visible =
      window.innerHeight - 90;

      if(top < visible){
        el.classList.add("active");
      }

    });
  }

  window.addEventListener(
    "scroll",
    revealOnScroll
  );

  revealOnScroll();
});
// SCROLL IMAGE + CARD APPEAR ANIMATION

document.addEventListener("DOMContentLoaded", () => {

  document
  .querySelectorAll("section, .booking-form, .slot-view, .price-card")
  .forEach(el => {
    el.classList.add("scroll-show");
  });

  document
  .querySelectorAll(".facility-card:nth-child(odd)")
  .forEach(el => {
    el.classList.add("scroll-left");
  });

  document
  .querySelectorAll(".facility-card:nth-child(even)")
  .forEach(el => {
    el.classList.add("scroll-right");
  });

  document
  .querySelectorAll(".gallery-grid img")
  .forEach(el => {
    el.classList.add("scroll-zoom");
  });

  function showOnScroll(){

    document
    .querySelectorAll(
      ".scroll-show, .scroll-left, .scroll-right, .scroll-zoom"
    )
    .forEach(el => {

      const position =
      el.getBoundingClientRect().top;

      const screenHeight =
      window.innerHeight - 80;

      if(position < screenHeight){
        el.classList.add("show");
      }

    });
  }

  window.addEventListener("scroll", showOnScroll);

  showOnScroll();

});
// AUTO AI POPUP EVERY 5 SECONDS

document.addEventListener("DOMContentLoaded", () => {
  const messages = [
    "Hi 👋 I am your AI assistant. Need help with booking?",
    "You can ask me about price, time, location and WhatsApp booking.",
    "Want to book a slot? I can guide you.",
    "Day price is LKR 1000/hr and night price is LKR 1500/hr.",
    "Click me if you need help 😊"
  ];

  let index = 0;

  function showAiPop(){
    const pop = document.getElementById("aiPopMessage");
    if(!pop) return;

    pop.innerText = messages[index];

    pop.style.display = "block";

    setTimeout(() => {
      pop.style.display = "none";
    }, 3500);

    index = (index + 1) % messages.length;
  }

  setInterval(showAiPop, 5000);

  setTimeout(showAiPop, 1500);
});