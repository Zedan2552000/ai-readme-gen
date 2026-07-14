# 📄 AI README Generator

Never write a tedious `README.md` from scratch again! 

`ai-readme-gen` is a blazing-fast, zero-dependency CLI tool that uses Google's Gemini AI to scan your project directory, read your configuration files, and automatically generate a stunning, comprehensive README complete with badges, structure, and emojis.

## ✨ Features
- **Smart Context:** Automatically reads your `package.json` and main source files to understand what your project does.
- **Beautiful Output:** Generates structured Markdown with sections for Features, Installation, Usage, and more.
- **Lightning Fast:** Powered by the Gemini 1.5 Flash model.
- **Zero Configuration:** Just set your API key and run it in any directory.

## 🚀 Installation & Usage

1. **Clone this repository:**
   \`\`\`bash
   git clone https://github.com/Zedan2552000/ai-readme-gen.git
   cd ai-readme-gen
   \`\`\`

2. **Set your API Key:**
   Get a free key from [Google AI Studio](https://aistudio.google.com/) and set it in your terminal:
   \`\`\`bash
   export GEMINI_API_KEY="your_api_key_here"
   \`\`\`

3. **Link the CLI globally (Optional):**
   \`\`\`bash
   npm link
   \`\`\`

4. **Use it in any project:**
   Navigate to the project you want to document and run:
   \`\`\`bash
   ai-readme
   \`\`\`
   The tool will generate a `README_GENERATED.md` file for you to review!

## 🛠️ Built With
- Node.js (Vanilla `fetch` API and `fs`)
- Google Gemini AI API

## 📝 License
MIT License
