#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

async function run() {
    console.log("📄 AI README Gen (Gemini)");
    
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        console.error("❌ Error: GEMINI_API_KEY environment variable is not set.");
        console.log("Get one for free at: https://aistudio.google.com/");
        process.exit(1);
    }

    try {
        console.log("🔍 Scanning current directory...");
        const files = fs.readdirSync(process.cwd());
        
        let projectInfo = "Files in directory:\\n" + files.join(", ") + "\\n\\n";
        
        // Try to read package.json if it exists to get more context
        if (files.includes('package.json')) {
            const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
            projectInfo += `Project Name: ${pkg.name}\\n`;
            projectInfo += `Description: ${pkg.description}\\n`;
            projectInfo += `Dependencies: ${Object.keys(pkg.dependencies || {}).join(', ')}\\n\\n`;
        }
        
        // Read index.js or main.js or main.py for context
        const mainFiles = ['index.js', 'main.js', 'main.py', 'app.js', 'server.js'];
        for (const file of mainFiles) {
            if (files.includes(file)) {
                const content = fs.readFileSync(file, 'utf8').substring(0, 5000);
                projectInfo += `Snippet from ${file}:\\n${content}\\n\\n`;
                break;
            }
        }

        console.log("✨ Generating README.md with AI...");
        const prompt = `You are an expert technical writer and developer. Based on the following information about a project, generate a beautiful, comprehensive, and engaging README.md file. 
Use Markdown features like emojis, badges (using shields.io if appropriate), tables, and clear sections (Features, Installation, Usage, License).

Project Information:
${projectInfo}
`;

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        if (!response.ok) {
            console.error("❌ API Error:", await response.text());
            process.exit(1);
        }

        const data = await response.json();
        const readmeContent = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!readmeContent) {
            console.error("❌ Failed to parse AI response.");
            process.exit(1);
        }

        // Clean up markdown code blocks if the AI wrapped the whole response in it
        let finalReadme = readmeContent;
        if (finalReadme.startsWith('\`\`\`markdown')) {
            finalReadme = finalReadme.replace(/^\`\`\`markdown\n/, '').replace(/\n\`\`\`$/, '');
        } else if (finalReadme.startsWith('\`\`\`')) {
            finalReadme = finalReadme.replace(/^\`\`\`\n/, '').replace(/\n\`\`\`$/, '');
        }

        fs.writeFileSync('README_GENERATED.md', finalReadme.trim());
        
        console.log("✅ Success! Generated 'README_GENERATED.md'");
        console.log("Please review it, rename it to README.md, and you're good to go!");

    } catch (error) {
        console.error("❌ Unhandled Error:", error.message);
    }
}

run();
