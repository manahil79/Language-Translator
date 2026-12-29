const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");
const translateBtn = document.getElementById("translateBtn");
const copyBtn = document.getElementById("copyBtn");
const speakBtn = document.getElementById("speakBtn");
const swapBtn = document.getElementById("swapBtn");
const clearBtn = document.getElementById("clearBtn");
const charCount = document.getElementById("charCount");

// 1. Character counter
inputText.addEventListener("input", () => {
  charCount.textContent = `${inputText.value.length} / 500`;
});

// 2. Translate function
async function translateText() {
  const text = inputText.value.trim();
  if (!text) {
    outputText.value = "";
    return;
  }

  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang.value}|${targetLang.value}`;
  outputText.value = "Translating...";

  try {
    const res = await fetch(url);
    const data = await res.json();
    outputText.value = data.responseData.translatedText;
  } catch (error) {
    outputText.value = "Error: Internet connection check karein.";
  }
}

translateBtn.addEventListener("click", translateText);

// Ctrl + Enter shortcut
inputText.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.key === "Enter") {
    translateText();
  }
});

// 3. Swap languages aur text
swapBtn.addEventListener("click", () => {
  const tempLang = sourceLang.value;
  sourceLang.value = targetLang.value;
  targetLang.value = tempLang;

  const tempText = inputText.value;
  inputText.value = outputText.value;
  outputText.value = tempText;
  charCount.textContent = `${inputText.value.length} / 500`;
});

// 4. Copy button (bina alert ke)
copyBtn.addEventListener("click", () => {
  if (!outputText.value) return;
  navigator.clipboard.writeText(outputText.value);
  copyBtn.textContent = "Copied!";
  setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
});

// 5. Speak button
speakBtn.addEventListener("click", () => {
  if (!outputText.value) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(outputText.value);
  utterance.lang = targetLang.value;
  speechSynthesis.speak(utterance);
});

// 6. Clear button
clearBtn.addEventListener("click", () => {
  inputText.value = "";
  outputText.value = "";
  charCount.textContent = "0 / 500";
  speechSynthesis.cancel();
});