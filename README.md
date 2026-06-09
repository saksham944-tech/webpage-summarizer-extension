# Webpage Summarizer Extension

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
![HTML](https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google%20Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)
![Chrome Extension](https://img.shields.io/badge/Chrome%20Extension-4285F4?style=for-the-badge&logo=google-chrome&logoColor=white)

> An AI-powered Chrome extension that extracts readable content from any webpage and generates clean summaries using Gemini AI.

**Live Demo:** Coming Soon

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Future Scope](#future-scope)
- [Author](#author)
- [License](#license)

## Features

- AI-powered webpage summarization using Google Gemini API
- Multiple summary modes:
  - **Short Summary**
  - **Detailed Explanation**
  - **Bullet Points**
  - **Explain Like I'm 10**
  - **Study Notes**
- Extracts readable text directly from webpages via content script
- Clean and beginner-friendly Chrome Extension popup interface
- Node.js and Express backend server for secure API handling
- Secure API key management using environment variables
- Fallback model support for better reliability and uptime

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript, Chrome Extension Manifest V3
- **Backend:** Node.js, Express.js, CORS
- **API & Utilities:** Google Gemini API, Dotenv

## Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/saksham944-tech/webpage-summarizer-extension.git
   cd webpage-summarizer-extension
   ```

2. **Set up the backend**

   ```bash
   cd backend
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file inside the `backend` folder and add your API key:

   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the backend server**

   ```bash
   npm start
   ```

5. **Load the Chrome Extension**

   - Open Chrome and navigate to `chrome://extensions`
   - Enable **Developer Mode** (toggle in the top-right corner)
   - Click **Load unpacked**
   - Select the main project folder (`webpage-summarizer-extension`)
   - The extension icon should now appear in your Chrome toolbar

## Usage

1. Make sure the backend server is running (`npm start` in the `backend` folder)
2. Open any article or blog webpage in Chrome
3. Click the **Webpage Summarizer** extension icon in the toolbar
4. Choose your preferred summary type from the dropdown menu
5. Click **Summarize Page**
6. The AI-generated summary will appear inside the popup

## Project Structure

```
webpage-summarizer-extension/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
├── content.js
├── manifest.json
├── popup.html
├── popup.css
├── popup.js
├── icon.png
├── .gitignore
└── README.md
```

## Future Scope

- [ ] Add summary history using Chrome storage
- [ ] Download summary as TXT or PDF
- [ ] Improve webpage content extraction accuracy
- [ ] Add dark mode and better UI themes
- [ ] Deploy backend server online
- [ ] Add support for PDF summarization
- [ ] Add support for YouTube transcript summarization
- [ ] Add copy summary button

## Author

**Saksham Gupta**

- GitHub: [@saksham944-tech](https://github.com/saksham944-tech)
- Repository: [webpage-summarizer-extension](https://github.com/saksham944-tech/webpage-summarizer-extension)

## License

This project is licensed under the MIT License.