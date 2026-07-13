const { GoogleGenerativeAI, SchemaType } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const responseSchema = {
    type: SchemaType.OBJECT,
    properties: {
        matchScore: {
            type: SchemaType.INTEGER,
            description: "A score from 0 to 100 indicating how well the candidate matches the job description",
        },
        extractedSkills: {
            type: SchemaType.ARRAY,
            items: { type: SchemaType.STRING },
            description: "List of skills found in the resume",
        },
        skillGaps: {
            type: SchemaType.ARRAY,
            items: { type: SchemaType.STRING },
            description: "List of skills required by job description but missing in the resume",
        },
        interviewQuestions: {
            type: SchemaType.ARRAY,
            items: {
                type: SchemaType.OBJECT,
                properties: {
                    question: { type: SchemaType.STRING, description: "The interview question" },
                    answer: { type: SchemaType.STRING, description: "Suggested ideal answer for the candidate" }
                },
                required: ["question", "answer"]
            },
            description: "List of personalized interview questions and suggested answers",
        },
        optimizedResumeHTML: {
            type: SchemaType.STRING,
            description: "A complete HTML document of a rewritten, ATS-optimized resume. Must include inline CSS for styling and be ready to render in a browser or convert to PDF.",
        }
    },
    required: ["matchScore", "extractedSkills", "skillGaps", "interviewQuestions", "optimizedResumeHTML"],
};

const analyzeResume = async (resumeText, jobDescription) => {
    try {
        const model = genAI.getGenerativeModel({
            model: "gemini-flash-latest",
            generationConfig: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            }
        });

        const prompt = `
        You are an expert technical recruiter and ATS system.
        I am providing you with a candidate's resume text and a job description.
        
        Task:
        1. Calculate a match score (0-100) based on how well the candidate's skills and experience align with the job description.
        2. Extract all relevant skills from the resume.
        3. Identify skill gaps between the resume and the job description.
        4. Generate 5-10 tailored interview questions for this candidate. For each question, provide an ideal suggested answer that the candidate could use based on their experience.
        5. Rewrite the resume into a highly professional, ATS-optimized HTML format. Make it visually appealing using inline CSS (avoid external stylesheets). The HTML should include sections for Summary, Experience, Education, and Skills, tailored to highlight matches with the job description.

        Resume Text:
        ${resumeText}

        Job Description:
        ${jobDescription}
        `;

        const result = await model.generateContent(prompt);
        const response = result.response.text();
        return JSON.parse(response);
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw error;
    }
};

module.exports = { analyzeResume };
