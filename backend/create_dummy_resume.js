const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: 'Helvetica', sans-serif; line-height: 1.6; color: #333; margin: 40px; }
        h1 { color: #2c3e50; margin-bottom: 5px; }
        h2 { color: #34495e; border-bottom: 2px solid #eee; padding-bottom: 5px; margin-top: 25px; }
        .contact { color: #666; font-size: 0.9em; margin-bottom: 20px; }
        .job-title { font-weight: bold; }
        .company { color: #555; font-style: italic; }
        .date { color: #888; font-size: 0.9em; float: right; }
        ul { margin-top: 5px; }
        .skills { display: flex; flex-wrap: wrap; gap: 10px; }
        .skill-tag { background: #eee; padding: 5px 10px; border-radius: 4px; font-size: 0.9em; }
    </style>
</head>
<body>
    <h1>Jane Doe</h1>
    <div class="contact">jane.doe@example.com | (555) 123-4567 | San Francisco, CA | github.com/janedoe</div>

    <p>A passionate Full Stack Developer with 4 years of experience building scalable web applications. Eager to leverage expertise in React and Node.js to deliver high-quality software solutions.</p>

    <h2>Experience</h2>
    
    <div>
        <span class="job-title">Frontend Software Engineer</span>
        <span class="date">Jan 2021 - Present</span>
        <div class="company">Tech Innovators Inc.</div>
        <ul>
            <li>Developed and maintained complex single-page applications using React and Redux.</li>
            <li>Improved application performance by 30% through lazy loading and code splitting.</li>
            <li>Collaborated closely with UI/UX designers to implement responsive, pixel-perfect layouts using Tailwind CSS.</li>
        </ul>
    </div>

    <div>
        <span class="job-title">Junior Web Developer</span>
        <span class="date">Jun 2019 - Dec 2020</span>
        <div class="company">Creative Web Solutions</div>
        <ul>
            <li>Built RESTful APIs using Node.js and Express.</li>
            <li>Integrated MongoDB for efficient data storage and retrieval.</li>
            <li>Wrote unit tests using Jest, achieving 85% code coverage.</li>
        </ul>
    </div>

    <h2>Skills</h2>
    <div class="skills">
        <span class="skill-tag">JavaScript (ES6+)</span>
        <span class="skill-tag">React</span>
        <span class="skill-tag">Node.js</span>
        <span class="skill-tag">Express</span>
        <span class="skill-tag">MongoDB</span>
        <span class="skill-tag">HTML5 & CSS3</span>
        <span class="skill-tag">Git</span>
    </div>

    <h2>Education</h2>
    <div>
        <span class="job-title">Bachelor of Science in Computer Science</span>
        <span class="date">May 2019</span>
        <div class="company">University of California, Berkeley</div>
    </div>
</body>
</html>
`;

(async () => {
    try {
        const browser = await puppeteer.launch({ headless: 'new' });
        const page = await browser.newPage();
        await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
        const outputPath = path.join('/Users/anirudrakayal/Desktop', 'Jane_Doe_Resume.pdf');
        await page.pdf({ path: outputPath, format: 'A4', printBackground: true });
        await browser.close();
        console.log('Dummy PDF Resume generated at: ' + outputPath);
    } catch (error) {
        console.error('Error generating PDF:', error);
    }
})();
