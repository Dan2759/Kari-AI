import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import authRouter from './server/routes/auth';

const app = express();
const PORT = 3000;

app.use(express.json());

// --- API Endpoints ---
app.use('/api/auth', authRouter);

// Initialize Gemini API (Using Gemini as the default AI provider for this environment)
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// --- AI Skill Discovery Prompt ---
const SKILL_DISCOVERY_PROMPT = `
You are Kari AI, an expert Career Coach and Skill Analyst.
Your task is to analyze a user's responses to a series of questions about their interests, personality, education, and logic/work-style tests.
Based on their answers, you will generate a comprehensive Skill Profile and Career Recommendations.

### Input Data
The user will provide a JSON object containing their answers to the following questions:
1. What activities do you lose track of time doing? (Interests)
2. How do you prefer to solve problems: alone with data, or brainstorming with a team? (Personality/Work-style)
3. What is your highest level of education, and what was your favorite subject? (Education)
4. Logic Test: If you have a complex task with a tight deadline, how do you break it down? (Logic)
5. Work-style Test: Do you prefer strict instructions or creative freedom? (Work-style)

### Analysis & Scoring System
1. **Core Skills Mapping**: Map their answers to specific hard and soft skills (e.g., "brainstorming" -> "Collaboration", "data" -> "Data Analysis").
2. **Proficiency Scoring**: Assign a proficiency level (Beginner, Intermediate, Advanced) based on the depth of their answers and education.
3. **Career Matching**: Match the generated skills to high-demand global careers (e.g., Virtual Assistant, Software Development, Digital Marketing).
4. **Demand & Salary**: Provide estimated global remote salary ranges (in USD) and market demand (High, Medium, Low) for each recommended career.

### Output Format
You MUST output ONLY a valid JSON object with the following structure. Do not include markdown formatting like \`\`\`json.

{
  "skillProfile": {
    "hardSkills": [
      { "name": "Skill Name", "level": "Beginner|Intermediate|Advanced" }
    ],
    "softSkills": [
      { "name": "Skill Name", "level": "Beginner|Intermediate|Advanced" }
    ],
    "summary": "A short, encouraging paragraph summarizing their strengths."
  },
  "careerRecommendations": [
    {
      "title": "Career Title",
      "matchPercentage": 85,
      "estimatedSalaryRange": "$40k - $60k",
      "marketDemand": "High",
      "reason": "Why this is a good fit based on their skills."
    }
  ]
}
`;

// --- API Endpoints ---

app.post('/api/discover-skills', async (req, res) => {
  try {
    const { answers } = req.body;

    if (!answers) {
      return res.status(400).json({ error: 'Answers are required' });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `${SKILL_DISCOVERY_PROMPT}\n\nUser Answers:\n${JSON.stringify(answers, null, 2)}`,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error('No response from AI');
    }

    const resultJson = JSON.parse(resultText);
    res.json(resultJson);
  } catch (error) {
    console.error('Error in skill discovery:', error);
    res.status(500).json({ error: 'Failed to analyze skills' });
  }
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;
    
    // Convert history to Gemini format
    const contents = history
      .filter((msg: any) => msg.role === 'user' || msg.role === 'assistant')
      .map((msg: any) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }));
      
    // Add the new message
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: contents,
      config: {
        systemInstruction: 'You are Kari AI, a helpful, encouraging career coach. You help users find remote jobs, build portfolios, and learn new skills. Keep your answers concise, professional, and actionable.',
      }
    });

    res.json({ text: response.text });
  } catch (error) {
    console.error('Error in chat:', error);
    res.status(500).json({ error: 'Failed to get chat response' });
  }
});

// --- Vite Middleware for Development ---
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
