# AI-Powered Code Reviewer 🚀

An intelligent code review assistant that leverages Google's Gemini AI to provide comprehensive code analysis and suggestions.

## Features ✨

- **Real-time Code Analysis**: Instant feedback on your code
- **Markdown Formatted Output**: Well-structured, easy-to-read code reviews
- **Interactive Code Editor**: Built-in code editor with syntax highlighting
- **Modern UI**: Clean and responsive interface
- **AI-Powered Insights**: Leverages Google Gemini AI for intelligent code analysis

## Tech Stack 🛠️

### Frontend
- React
- Vite
- Prism.js (for code syntax highlighting)
- React-Markdown
- Axios
- CSS3

### Backend
- Node.js
- Express.js
- Google Generative AI (@google/generative-ai)
- CORS
- dotenv

## Getting Started 🏁

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)
- Google Gemini API Key

### Installation

1. Clone the repository
```bash
git clone https://github.com/nikhil-rf/AI-Powered-Code-Reviewer.git
cd AI-Powered-Code-Reviewer
```

2. Setup Backend
```bash
cd Backend
npm install
```

3. Create a `.env` file in the Backend directory
```env
GOOGLE_GEMINI_KEY=your_gemini_api_key_here
```

4. Setup Frontend
```bash
cd ../Frontend
npm install
```

### Running the Application

1. Start the Backend server
```bash
cd Backend
npm run start
```
The server will start on http://localhost:3000

2. Start the Frontend development server
```bash
cd Frontend
npm run dev
```
The frontend will be available at http://localhost:5173

## How to Use 💡

1. Open the application in your browser
2. Write or paste your code in the left editor panel
3. Click the "Review" button
4. Get detailed code review feedback in the right panel, including:
   - Code quality analysis
   - Best practices suggestions
   - Performance improvements
   - Security considerations
   - Readability enhancements

## Project Structure 📁

```
├── Backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   └── app.js
│   └── server.js
└── Frontend/
    ├── src/
    │   ├── assets/
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    └── index.html
```

## Features in Detail 🔍

- **Code Analysis**: Identifies potential bugs, anti-patterns, and code smells
- **Best Practices**: Suggests industry-standard coding practices
- **Performance Tips**: Highlights performance bottlenecks and optimization opportunities
- **Security Review**: Identifies potential security vulnerabilities
- **Style Guide**: Ensures consistent code formatting and naming conventions
- **Modern Practices**: Recommends modern frameworks and patterns when beneficial

## Contributing 🤝

Contributions are welcome! Please feel free to submit a Pull Request.

## License 📝

This project is licensed under the ISC License

## Acknowledgments 🙏

- Google Gemini AI for powering the code analysis
- React and Vite communities for excellent development tools
- All contributors and users of this project
