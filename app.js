"use strict";

const wisdomItems = [
  {
    category: "karma",
    label: "कर्म और कर्तव्य",
    text: "अपने कर्तव्य को ईमानदारी और समर्पण के साथ करना जीवन का महत्वपूर्ण अभ्यास है।",
    keywords: "कर्म काम कर्तव्य मेहनत गीता"
  },
  {
    category: "karma",
    label: "धैर्य",
    text: "कठिन समय में धैर्य बनाए रखना और सही प्रयास जारी रखना समझदारी है।",
    keywords: "धैर्य समय कठिन प्रयास"
  },
  {
    category: "karma",
    label: "आत्मविश्वास",
    text: "अपने प्रयासों पर विश्वास रखें और हर अनुभव से सीखने का प्रयास करें।",
    keywords: "विश्वास आत्मविश्वास सीखना"
  },
  {
    category: "devotion",
    label: "भक्ति",
    text: "भक्ति को प्रेम, श्रद्धा, विनम्रता और अच्छे आचरण के माध्यम से समझा जा सकता है।",
    keywords: "भक्ति श्रद्धा प्रेम पूजा"
  },
  {
    category: "devotion",
    label: "समर्पण",
    text: "समर्पण का अर्थ है अपने अहंकार को कम करके सच्चाई और सद्भाव के साथ आगे बढ़ना।",
    keywords: "समर्पण अहंकार श्रद्धा"
  },
  {
    category: "devotion",
    label: "प्रेम",
    text: "सच्चा प्रेम सम्मान, विश्वास, करुणा और निस्वार्थ सद्भाव से जुड़ा होता है।",
    keywords: "प्रेम राधा कृष्ण सम्मान"
  },
  {
    category: "peace",
    label: "मन की शांति",
    text: "कुछ समय शांत रहकर अपने विचारों को समझना मन को संतुलित रखने में मदद कर सकता है।",
    keywords: "मन शांति ध्यान तनाव"
  },
  {
    category: "peace",
    label: "सकारात्मक सोच",
    text: "हर परिस्थिति में सीखने योग्य बात खोजें और समस्या के साथ उसके समाधान पर भी ध्यान दें।",
    keywords: "सकारात्मक सोच समाधान"
  },
  {
    category: "peace",
    label: "संयम",
    text: "बोलने और निर्णय लेने से पहले विचार करना विवेक और संयम का अभ्यास है।",
    keywords: "संयम विवेक निर्णय"
  },
  {
    category: "kindness",
    label: "सेवा",
    text: "दूसरों की सहायता अपनी क्षमता के अनुसार करना सेवा और मानवीय संवेदना का सुंदर रूप है।",
    keywords: "सेवा सहायता दया"
  },
  {
    category: "kindness",
    label: "करुणा",
    text: "दूसरों की परिस्थितियों को समझने का प्रयास करें और उनके प्रति संवेदनशील रहें।",
    keywords: "करुणा संवेदना दया"
  },
  {
    category: "kindness",
    label: "विनम्रता",
    text: "ज्ञान और सफलता के साथ विनम्रता बनाए रखना अच्छे व्यक्तित्व की पहचान है।",
    keywords: "विनम्रता ज्ञान सफलता"
  }
];

const categoryNames = {
  karma: "कर्म",
  devotion: "भक्ति",
  peace: "शांति",
  kindness: "करुणा"
};

const dailyReflections = [
  "अपने कर्म को ईमानदारी से करें और परिणाम को धैर्य के साथ स्वीकार करना सीखें।",
  "प्रेम और सम्मान से किया गया व्यवहार संबंधों को मजबूत बनाता है।",
  "आज किसी एक व्यक्ति की सहायता अपनी क्षमता के अनुसार करें।",
  "शांत मन से लिया गया निर्णय अक्सर अधिक विवेकपूर्ण होता है।",
  "हर दिन कुछ नया सीखने और स्वयं को बेहतर बनाने का अवसर है।",
  "विनम्रता, धैर्य और करुणा जीवन को सुंदर बनाते हैं।",
  "अपने विचारों और कार्यों में सच्चाई बनाए रखने का प्रयास करें।"
];

const topicResponses = {
  gita: `भगवद्गीता महाभारत का एक महत्वपूर्ण आध्यात्मिक संवाद है।

इसमें श्रीकृष्ण अर्जुन को कर्म, कर्तव्य, आत्मज्ञान, योग और विवेक के बारे में समझाते हैं।

इसका एक प्रसिद्ध संदेश भगवद्गीता 2.47 में कर्म पर केंद्रित है। इसका सरल भाव है कि मनुष्य को अपने कर्तव्य पर ध्यान देना चाहिए, न कि केवल परिणाम पर।`,

  radha: `राधा-कृष्ण भक्ति परंपरा में श्री राधा को प्रेम और भक्ति की महत्वपूर्ण अभिव्यक्ति के रूप में सम्मान दिया जाता है।

इस परंपरा में प्रेम, समर्पण, विनम्रता और श्रद्धा जैसे मूल्यों पर विशेष जोर मिलता है।

आप राधा रानी की भक्ति, परंपरा या उनसे जुड़े साहित्य के बारे में पूछ सकते हैं।`,

  krishna: `श्रीकृष्ण का जीवन और उनसे जुड़ी कथाएँ भारतीय आध्यात्मिक और सांस्कृतिक परंपरा का महत्वपूर्ण हिस्सा हैं।

उनकी बाल लीलाएँ, गोवर्धन लीला और भगवद्गीता का उपदेश अलग-अलग संदर्भों में समझे जा सकते हैं।

आप किस प्रसंग के बारे में जानना चाहेंगे?`,

  peace: `मन की शांति के लिए नियमित दिनचर्या, पर्याप्त विश्राम, ध्यान, सकारात्मक संवाद और संतुलित विचार उपयोगी अभ्यास हो सकते हैं।

भगवद्गीता में भी मन के संयम और अभ्यास के महत्व पर चर्चा मिलती है।

छोटे कदमों से शुरुआत करें और अपने अनुभव के अनुसार अभ्यास जारी रखें।`
};

const chatBox = document.getElementById("chatBox");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const searchInput = document.getElementById("searchInput");
const wisdomList = document.getElementById("wisdomList");
const resultCount = document.getElementById("resultCount");

let activeFilter = "all";

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function renderWisdom() {
  const query = searchInput.value.trim().toLocaleLowerCase("hi");

  const filtered = wisdomItems.filter(item => {
    const categoryMatches =
      activeFilter === "all" || item.category === activeFilter;

    const searchableText =
      `${item.label} ${item.text} ${item.keywords}`.toLocaleLowerCase("hi");

    return categoryMatches && searchableText.includes(query);
  });

  wisdomList.replaceChildren();
  resultCount.textContent = `${filtered.length} विचार`;

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "इस खोज से संबंधित कोई विचार नहीं मिला। कोई दूसरा शब्द खोजें।";
    wisdomList.appendChild(empty);
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "wisdom-card";

    const category = document.createElement("span");
    category.className = "category";
    category.textContent = categoryNames[item.category];

    const paragraph = document.createElement("p");
    paragraph.textContent = item.text;

    card.append(category, paragraph);
    wisdomList.appendChild(card);
  });
}

function normalizeText(value) {
  return value
    .toLocaleLowerCase("hi")
    .replace(/[.,!?।]/g, " ")
    .trim();
}

function getResponse(message) {
  const text = normalizeText(message);

  const has = (...words) => words.some(word => text.includes(word));

  if (has("गीता", "gita", "अर्जुन", "श्लोक", "कर्मयोग")) {
    return topicResponses.gita;
  }

  if (has("राधा", "राधे", "radha")) {
    return topicResponses.radha;
  }

  if (has("कृष्ण", "krishna", "लीला", "leela", "गोवर्धन")) {
    return topicResponses.krishna;
  }

  if (has("शांति", "चिंता", "तनाव", "मन", "ध्यान", "peace")) {
    return topicResponses.peace;
  }

  if (has("भक्ति", "भजन", "कीर्तन", "पूजा", "devotion")) {
    return `भक्ति का अर्थ श्रद्धा, प्रेम, समर्पण और अच्छे आचरण से जुड़ा है।

भक्ति परंपराओं में प्रार्थना, भजन, कीर्तन, सेवा और स्मरण जैसे अलग-अलग अभ्यास मिलते हैं।

आप इनमें से किसी विषय को और विस्तार से समझ सकते हैं।`;
  }

  if (has("प्रेम", "करुणा", "दया", "सेवा")) {
    return `प्रेम, करुणा और सेवा भारतीय आध्यात्मिक परंपराओं के महत्वपूर्ण मूल्य हैं।

दूसरों के प्रति सम्मान रखना, जरूरत के समय सहायता करना और विनम्र व्यवहार करना इन मूल्यों को जीवन में अपनाने के तरीके हैं।`;
  }

  if (has("नमस्ते", "hello", "hi", "राधे राधे")) {
    return "राधे राधे 🙏 आपका स्वागत है। आप किस आध्यात्मिक विषय को समझना चाहते हैं?";
  }

  return `राधे राधे 🙏

मैं अभी स्थानीय ज्ञान-संग्रह पर आधारित devotional assistant हूँ।

आप मुझसे इन विषयों पर सवाल पूछ सकते हैं:
• भगवद्गीता और कर्म
• राधा रानी और भक्ति
• श्रीकृष्ण और उनकी लीलाएँ
• मन की शांति और सकारात्मक विचार

ध्यान दें: मैं अभी live AI model से जुड़ा नहीं हूँ।`;
}

function sendMessage(message) {
  const cleanMessage = message.trim();

  if (!cleanMessage) return;

  addMessage(cleanMessage, "user-message");

  const response = getResponse(cleanMessage);

  window.setTimeout(() => {
    addMessage(response, "bot-message");
  }, 250);
}

chatForm.addEventListener("submit", event => {
  event.preventDefault();

  const message = userInput.value;
  if (!message.trim()) return;

  userInput.value = "";
  sendMessage(message);
  userInput.focus();
});

searchInput.addEventListener("input", renderWisdom);

document.querySelectorAll(".filter-chip").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    document.querySelectorAll(".filter-chip").forEach(chip => {
      chip.classList.toggle("active", chip === button);
    });

    renderWisdom();
  });
});

document.querySelectorAll(".topic-card").forEach(button => {
  button.addEventListener("click", () => {
    const topic = button.dataset.topic;
    const response = topicResponses[topic];

    if (response) {
      addMessage(response, "bot-message");
      document.getElementById("assistant").scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => {
    sendMessage(button.dataset.prompt);
  });
});

function setDailyReflection() {
  const dayNumber = Math.floor(Date.now() / 86400000);
  const reflection = dailyReflections[
    dayNumber % dailyReflections.length
  ];

  document.getElementById("dailyQuote").textContent = reflection;
  document.getElementById("dailyTitle").textContent = "आज का आध्यात्मिक विचार";
  document.getElementById("dailySource").textContent =
    "Radha Priya AI · दैनिक चिंतन";
}

renderWisdom();
setDailyReflection();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .catch(error => {
        console.error("Service worker registration failed:", error);
      });
  });
      }
