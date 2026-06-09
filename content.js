function getPageText() {
  const title = document.title;

  const paragraphs = Array.from(document.querySelectorAll("p"))
    .map((p) => p.innerText.trim())
    .filter((text) => text.length > 40);

  const pageText = paragraphs.join("\n\n");

  return {
    title,
    text: pageText
  };
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "GET_PAGE_TEXT") {
    const data = getPageText();
    sendResponse(data);
  }
});