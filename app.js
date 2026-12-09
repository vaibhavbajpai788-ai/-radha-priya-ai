const chatBox = document.getElementById("chatBox");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");

const responses = {
  gita: `भगवद्गीता जीवन में कर्म, धैर्य और आत्मज्ञान का महत्व सिखाती है।

अध्याय 2, श्लोक 47 का संदेश है कि हमारा अधिकार कर्म करने में है, फल पर पूर्ण नियंत्रण में नहीं।

आप गीता के किसी अध्याय या श्लोक के बारे में पूछ सकते हैं।`,

  leela: `श्रीकृष्ण की लीलाएँ भक्ति, प्रेम, करुणा और धर्म के संदेश से जुड़ी हैं।

उनकी बाल लीलाओं, गोवर्धन लीला और कुरुक्षेत्र में दिए गए उपदेशों को अलग-अलग समझा जा सकता है।

आप किस लीला के बारे में जानना चाहेंगे?`,

  bhajan: `भक्ति संगीत के लिए आप इन पारंपरिक भजन विषयों को explore कर सकते हैं:

• राधा-कृष्ण भक्ति
• वृंदावन के भजन
• श्रीकृष्ण कीर्तन
• राधा रानी स्तुति

यहाँ भजन के विषय दिए गए हैं, ऑडियो प्लेबैक अभी उपलब्ध नहीं है।`
};

function addMessage(text, type) {
  const message = document.createElement("div");

  message.className = `message ${type}`;
  message.textContent = text;

  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getResponse(message) {
  const text = message.toLowerCase();

  if (
    text.includes("gita") ||
    text.includes("गीता") ||
    text.includes("karma") ||
    text.includes("कर्म")
  ) {
    return responses.gita;
  }

  if (
    text.includes("krishna") ||
    text.includes("कृष्ण") ||
    text.includes("leela") ||
    text.includes("लीला")
  ) {
    return responses.leela;
  }

  if (
    text.includes("bhajan") ||
    text.includes("भजन") ||
    text.includes("kirtan") ||
    text.includes("कीर्तन")
  ) {
    return responses.bhajan;
  }

  if (
    text.includes("radha") ||
    text.includes("राधा") ||
    text.includes("राधे")
  ) {
    return `राधे राधे 🙏

राधा-कृष्ण भक्ति परंपरा में प्रेम, समर्पण और भक्ति को विशेष महत्व दिया जाता है।

आप राधा रानी या कृष्ण जी के बारे में क्या जानना चाहेंगे?`;
  }

  if (
    text.includes("hello") ||
    text.includes("hi") ||
    text.includes("नमस्ते")
  ) {
    return "राधे राधे 🙏 आपका स्वागत है। आज आप किस आध्यात्मिक विषय के बारे में जानना चाहते हैं?";
  }

  return `राधे राधे 🙏

मैं अभी एक शुरुआती devotional assistant हूँ।

आप मुझसे श्रीकृष्ण, राधा रानी, भगवद्गीता और कृष्ण लीला के बारे में पूछ सकते हैं।

यह उत्तर स्थानीय जानकारी पर आधारित है, live AI-generated उत्तर नहीं।`;
}

chatForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const message = userInput.value.trim();

  if (!message) return;

  addMessage(message, "user");
  userInput.value = "";

  setTimeout(() => {
    addMessage(getResponse(message), "bot");
  }, 350);
});

function showTopic(topic) {
  const answer = responses[topic];

  if (answer) {
    addMessage(answer, "bot");
  }
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .catch(error => {
        console.error("Service worker registration failed:", error);
      });
  });
}
