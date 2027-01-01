let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector("#voice");

function speak(text) {
  let text_speak = new SpeechSynthesisUtterance(text);
  text_speak.rate = 1;
  text_speak.pitch = 1;
  text_speak.volume = 1;
  window.speechSynthesis.speak(text_speak);
}
let textInput = document.querySelector("#textInput");
let submitText = document.querySelector("#submitText");

submitText.addEventListener("click", () => {
  let typedMessage = textInput.value.trim().toLowerCase();
  if (typedMessage) {
    content.innerText = typedMessage;
    takeCommand(typedMessage);
    textInput.value = ""; // Clear the input box
  }
});

function wishMe() {
  let day = new Date();
  let hours = day.getHours();
  if (hours >= 0 && hours < 12) {
    speak("Good Morning Sir");
  } else if (hours >= 12 && hours < 16) {
    speak("Good Afternoon Sir");
  } else {
    speak("Good Evening Sir");
  }
}

window.addEventListener("load", () => {
  wishMe();
});

let speechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new speechRecognition();

recognition.onresult = (event) => {
  let currentIndex = event.resultIndex;
  let transcript = event.results[currentIndex][0].transcript;
  content.innerText = transcript;
  takeCommand(transcript.toLowerCase());
};

recognition.onend = () => {
  voice.style.display = "none";
  btn.style.display = "flex";
};

btn.addEventListener("click", () => {
  recognition.start();
  voice.style.display = "block";
  btn.style.display = "none";
});

function takeCommand(message) {
  voice.style.display = "none";
  btn.style.display = "flex";

  if (message.includes("hello") || message.includes("hey")) {
    speak("Hello sir, what can I help you with?");
  } else if (message.includes("who are you")) {
    speak("I am a virtual assistant, created by group 4.");
  } else if (message.includes("how are you")) {
    speak("I am fine sir, thanks for asking.");
  } else if (message.includes("open youtube")) {
    speak("Opening YouTube...");
    window.open("https://youtube.com/", "_blank");
  } else if (message.includes("open google")) {
    speak("Opening Google...");
    window.open("https://google.com/", "_blank");
  } else if (message.includes("open facebook")) {
    speak("Opening Facebook...");
    window.open("https://facebook.com/", "_blank");
  } else if (message.includes("open instagram")) {
    speak("Opening Instagram...");
    window.open("https://instagram.com/", "_blank");
  } else if (message.includes("open calculator")) {
    speak("Opening calculator...");
    window.open("https://www.google.com/search?q=calculator", "_blank");
  } else if (message.includes("open whatsapp")) {
    speak("Opening WhatsApp...");
    window.open("https://web.whatsapp.com/", "_blank");
  } else if (message.includes("time")) {
    let time = new Date().toLocaleString(undefined, {
      hour: "numeric",
      minute: "numeric",
    });
    speak("The time is " + time);
  } else if (message.includes("date")) {
    let date = new Date().toLocaleString(undefined, {
      day: "numeric",
      month: "short",
    });
    speak("Today's date is " + date);
  } else if (
    message.includes("plus") ||
    message.includes("minus") ||
    message.includes("multiply") ||
    message.includes("multiplied") ||
    message.includes("divide") ||
    /[0-9+\-*/]/.test(message)
  ) {
    let mathExp = message
      .replace(/what is/gi, "")
      .replace(/plus/gi, "+")
      .replace(/minus/gi, "-")
      .replace(/multiplied by|multiply|times/gi, "*")
      .replace(/divide|divided by/gi, "/")
      .replace(/[^-()\d/*+.]/g, "");

    try {
      if (mathExp.length > 0 && /^[\d+\-*/(). ]+$/.test(mathExp)) {
        let result = eval(mathExp);
        if (!isNaN(result)) {
          speak(`The result of ${mathExp} is ${result}`);
        } else {
          speak("Sorry, I couldn't calculate that.");
        }
      } else {
        speak("Please say a valid math expression.");
      }
    } catch (e) {
      speak("Sorry, something went wrong while calculating.");
    }
  } else {
    let cleanedMessage = message.replace(/shipra|shifra/gi, "").trim();
    let finalText =
      "This is what I found on the internet regarding " + cleanedMessage;
    speak(finalText);
    window.open(
      `https://www.google.com/search?q=${encodeURIComponent(cleanedMessage)}`,
      "_blank"
    );
  }
}

// Pressing Enter submits the typed command
textInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") submitText.click();
});
