const summarizeBtn = document.getElementById("summarizeBtn");
const statusDiv = document.getElementById("status");
const summaryBox = document.getElementById("summaryBox");
const summaryType = document.getElementById("summaryType");
const copyBtn = document.getElementById("copyBtn");
const loader = document.getElementById("loader");
const questionInput = document.getElementById("questionInput");
const askBtn = document.getElementById("askBtn");
const answerBox = document.getElementById("answerBox");

summarizeBtn.addEventListener("click", async () => {
  statusDiv.innerText = "Reading webpage...";
  summaryBox.innerText = "";
  loader.style.display = "block";
  summarizeBtn.disabled = true;
  summarizeBtn.innerText = "Summarizing...";

  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    chrome.tabs.sendMessage(
      tab.id,
      { action: "GET_PAGE_TEXT" },
      async (response) => {
        if (chrome.runtime.lastError) {
          statusDiv.innerText = "Could not read this page.";
          summaryBox.innerText = "Try refreshing the page and clicking again.";
          resetButton();
          return;
        }

        if (!response || !response.text) {
          statusDiv.innerText = "No readable text found.";
          summaryBox.innerText = "This page may not have normal article text.";
          resetButton();
          return;
        }

        statusDiv.innerText = "Generating AI summary...";

        try {
          const apiResponse = await fetch("http://localhost:3000/summarize", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              title: response.title,
              text: response.text,
              type: summaryType.value
            })
          });

          const data = await apiResponse.json();

          if (!apiResponse.ok) {
            throw new Error(data.error || "Failed to summarize.");
          }

          statusDiv.innerText = "Summary ready.";
          summaryBox.innerText = data.summary;
        } catch (error) {
          statusDiv.innerText = "AI summary failed.";
          summaryBox.innerText = error.message;
        }

        resetButton();
      }
    );
  } catch (error) {
    statusDiv.innerText = "Something went wrong.";
    summaryBox.innerText = error.message;
    resetButton();
  }
});

askBtn.addEventListener("click", async () => {
  const question = questionInput.value.trim();

  if (!question) {
    answerBox.innerText = "Please type a question first.";
    return;
  }

  answerBox.innerText = "Reading webpage and thinking...";
  askBtn.disabled = true;
  askBtn.innerText = "Answering...";

  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    chrome.tabs.sendMessage(
      tab.id,
      { action: "GET_PAGE_TEXT" },
      async (response) => {
        if (chrome.runtime.lastError) {
          answerBox.innerText = "Could not read this page. Try refreshing it.";
          resetAskButton();
          return;
        }

        if (!response || !response.text) {
          answerBox.innerText = "No readable text found on this page.";
          resetAskButton();
          return;
        }

        try {
          const apiResponse = await fetch("http://localhost:3000/ask", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              title: response.title,
              text: response.text,
              question
            })
          });

          const data = await apiResponse.json();

          if (!apiResponse.ok) {
            throw new Error(data.error || "Failed to answer question.");
          }

          answerBox.innerText = data.answer;
        } catch (error) {
          answerBox.innerText = error.message;
        }

        resetAskButton();
      }
    );
  } catch (error) {
    answerBox.innerText = error.message;
    resetAskButton();
  }
});

function resetAskButton() {
  askBtn.disabled = false;
  askBtn.innerText = "Ask Question";
}

copyBtn.addEventListener("click", async () => {
  const text = summaryBox.innerText;

  if (!text || text === "Choose a mode and click summarize.") {
    statusDiv.innerText = "Nothing to copy yet.";
    return;
  }

  await navigator.clipboard.writeText(text);
  statusDiv.innerText = "Summary copied to clipboard.";
});

function resetButton() {
  summarizeBtn.disabled = false;
  summarizeBtn.innerText = "Summarize Page";
  loader.style.display = "none";
}