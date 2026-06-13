// CHATBOT SYSTEM

document.addEventListener("DOMContentLoaded", () => {
  createChatbotWindow();

  const chatbotButton =
    document.getElementById("chatbotButton");

  if (chatbotButton) {
    chatbotButton.addEventListener("click", toggleChatbot);
  }
});

// CREATE CHATBOT UI

function createChatbotWindow() {
  if (document.getElementById("chatbotWindow")) return;

  const chatbot =
    document.createElement("div");

  chatbot.id = "chatbotWindow";

  chatbot.innerHTML = `
    <div class="chatbot-header">
      <div>
        <h3>Aramco Assistant</h3>
        <p>Online Booking Help</p>
      </div>

      <button onclick="toggleChatbot()">
        ×
      </button>
    </div>

    <div class="chatbot-body" id="chatbotBody">

      <div class="bot-message">
        Hello 👋 How can I help you?
      </div>

      <div class="quick-buttons">

        <button onclick="botReply('price')">
          Price
        </button>

        <button onclick="botReply('time')">
          Time
        </button>

        <button onclick="botReply('booking')">
          Booking
        </button>

        <button onclick="botReply('location')">
          Location
        </button>

        <button onclick="botReply('whatsapp')">
          WhatsApp
        </button>

        <button onclick="botReply('facilities')">
          Facilities
        </button>

      </div>

    </div>

    <div class="chatbot-footer">

      <a
        href="https://wa.me/94759999477"
        target="_blank">
        WhatsApp
      </a>

      <a
        href="https://www.google.com/maps?q=7.477128,80.3837218"
        target="_blank">
        Google Map
      </a>

    </div>
  `;

  document.body.appendChild(chatbot);

  addChatbotCSS();
}

// CHATBOT CSS

function addChatbotCSS() {
  const style =
    document.createElement("style");

  style.innerHTML = `
    #chatbotWindow{
      position:fixed;
      right:20px;
      bottom:100px;
      width:330px;
      background:linear-gradient(180deg,#0d1b13,#07100b);
      border:1px solid #1f4a31;
      border-radius:24px;
      overflow:hidden;
      box-shadow:0 25px 65px rgba(0,0,0,.55);
      z-index:4000;
      display:none;
      animation:chatPop .25s ease both;
    }

    #chatbotWindow.active{
      display:block;
    }

    .chatbot-header{
      background:#020403;
      border-bottom:1px solid #1f4a31;
      padding:16px;
      display:flex;
      align-items:center;
      justify-content:space-between;
    }

    .chatbot-header h3{
      color:white;
      margin-bottom:4px;
    }

    .chatbot-header p{
      color:#a9c8b6;
      font-size:12px;
    }

    .chatbot-header button{
      background:#ff5b5b;
      color:white;
      border:0;
      width:32px;
      height:32px;
      border-radius:50%;
      font-size:20px;
      cursor:pointer;
    }

    .chatbot-body{
      padding:16px;
      max-height:360px;
      overflow:auto;
    }

    .bot-message,
    .user-message{
      padding:12px;
      border-radius:15px;
      margin-bottom:10px;
      line-height:1.5;
      font-size:14px;
    }

    .bot-message{
      background:#07100b;
      border:1px solid #1f4a31;
      color:#a9c8b6;
    }

    .user-message{
      background:rgba(24,210,110,.14);
      border:1px solid rgba(24,210,110,.4);
      color:#d9ffe6;
    }

    .quick-buttons{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:8px;
      margin-top:12px;
    }

    .quick-buttons button{
      padding:10px;
      border-radius:12px;
      border:1px solid #1f4a31;
      background:#07100b;
      color:#18d26e;
      font-weight:900;
      cursor:pointer;
    }

    .quick-buttons button:hover{
      background:#18d26e;
      color:#061109;
    }

    .chatbot-footer{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:8px;
      padding:0 16px 16px;
    }

    .chatbot-footer a{
      text-align:center;
      padding:11px;
      border-radius:12px;
      background:#18d26e;
      color:#061109;
      font-weight:900;
      text-decoration:none;
    }

    @keyframes chatPop{
      from{
        opacity:0;
        transform:scale(.92) translateY(15px);
      }
      to{
        opacity:1;
        transform:scale(1) translateY(0);
      }
    }

    @media(max-width:650px){
      #chatbotWindow{
        width:300px;
        right:12px;
        bottom:85px;
      }
    }
  `;

  document.head.appendChild(style);
}

// TOGGLE CHATBOT

function toggleChatbot() {
  const chatbot =
    document.getElementById("chatbotWindow");

  if (!chatbot) return;

  chatbot.classList.toggle("active");
}

// BOT MESSAGE

function addBotMessage(message) {
  const body =
    document.getElementById("chatbotBody");

  if (!body) return;

  const msg =
    document.createElement("div");

  msg.className =
    "bot-message";

  msg.innerHTML = message;

  body.appendChild(msg);

  body.scrollTop =
    body.scrollHeight;
}

// USER MESSAGE

function addUserMessage(message) {
  const body =
    document.getElementById("chatbotBody");

  if (!body) return;

  const msg =
    document.createElement("div");

  msg.className =
    "user-message";

  msg.innerText = message;

  body.appendChild(msg);

  body.scrollTop =
    body.scrollHeight;
}

// QUICK REPLIES

function botReply(type) {
  const replies = {
    price:
    "Day time price is <b>LKR 1000/hour</b>. Night time after 6PM is <b>LKR 1500/hour</b>.",

    time:
    "Opening time is <b>6AM to 12AM</b>. Booking slots are available every <b>30 minutes</b>.",

    booking:
    "To book, select your <b>date, time, hours</b> and press <b>Book Now</b>. Your request will be sent to admin for confirmation.",

    location:
    "You can view the location on the website Google Map section or click the <b>Google Map</b> button below.",

    whatsapp:
    "You can contact directly on WhatsApp: <b>075 999 9477</b>.",

    facilities:
    "Facilities include <b>indoor play area, viewing point, prayer place, gathering area, gallery, WhatsApp booking, and Google Maps</b>."
  };

  addUserMessage(type.toUpperCase());

  setTimeout(() => {
    addBotMessage(
      replies[type] ||
      "Please contact us on WhatsApp for more details."
    );
  }, 350);
}