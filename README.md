# PrepTalk

Hey everyone! 👋 Welcome to **PrepTalk**.

I built this project because I noticed how tedious it can be to manually figure out if your resume actually hits all the keywords in a job description. And let's be honest, preparing for interviews is stressful enough without guessing what they might ask you based on your background. 

PrepTalk takes your resume and the target job description, compares them, and tells you exactly what skills you're missing. On top of that, it generates custom mock interview questions specifically tailored to your gaps and strengths.

## Features

- **Resume Parsing & Gap Detection**: Upload your PDF resume, paste the job description, and get a clear match score. It extracts your current skills and explicitly points out the gaps you need to fill.
- **AI Mock Interview Questions**: Uses Gemini AI to generate highly relevant interview questions based on the intersection of your resume and the job description (with suggested answers!).
- **ATS-Optimized Formatting**: It cleans up your resume data and provides an ATS-friendly HTML preview that you can export as a PDF.
- **Dashboard & History**: Keeps track of all your past reports so you can refer back to them before different interviews.

## Tech Stack

I kept the stack modern and straightforward:
- **Frontend**: React (Vite) + Tailwind CSS + Lucide Icons. Designed with a custom "dark glass" UI theme because I got tired of standard generic white dashboards.
- **Backend**: Node.js + Express
- **Database**: MongoDB (Mongoose)
- **AI Integration**: Google Gemini API
- **PDF Generation**: Puppeteer

## How to Run It Locally

If you want to spin this up on your own machine, follow these steps:

1. **Clone the repo**
   ```bash
   git clone https://github.com/AnirudraKayal/Project-PrepTalk.git
   cd Project-PrepTalk
   ```

2. **Set up the backend**
   - Navigate to the backend folder: `cd backend`
   - Install dependencies: `npm install`
   - Create a `.env` file in the `backend` directory. You'll need to add a few things:
     ```env
     PORT=5001
     MONGO_URI=your_mongodb_connection_string
     JWT_SECRET=any_random_string_you_like
     GEMINI_API_KEY=your_gemini_api_key
     ```
   - Start the server: `npm start` (or `node server.js`)

3. **Set up the frontend**
   - Open a new terminal and navigate to the frontend folder: `cd frontend`
   - Install dependencies: `npm install`
   - Start the Vite dev server: `npm run dev`

4. **Open your browser**
   - Go to `http://localhost:5173` and you're good to go!

## Contributing

Feel free to fork this, open issues, or submit PRs if you want to add new features or find bugs. I'm always open to feedback!

---
*Built with coffee and lots of debugging.*
