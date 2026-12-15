// Topic label, followed by [question, answer, optional links] entries.
const TOPICS = [
  ["Projects", [
    ["What did you build in NeuroNudge?","I built a student wellness platform with burnout scoring, a support chatbot, and appointment booking. The chatbot can give a simpler fallback response if the AI call fails.",[["View NeuroNudge","https://github.com/mehulprajapati2610/neuronudge"]]],
    ["What is Q-Sketch?","I co-developed Q-Sketch so learners can build two-qubit circuits with X, H, and CNOT gates, inspect measurement probabilities, and solve target-state puzzles. It also has a Concept Editor for personal notes. We used React, Tailwind CSS, Supabase, and PostgreSQL.",[["View GitHub","https://github.com/aarchee93/Qsketch"],["Try Live Demo","https://qsketch.netlify.app/"]]],
    ["What did you build in DoseHope?","I built a medicine donation and expiry-tracking platform. Donors can list unused medicines, and volunteers can review and track donations. The backend uses Java, Spring Boot, and MySQL, with JWT authentication and role-based access.",[["View DoseHope","https://github.com/mehulprajapati2610/DoseHopeProject"]]],
    ["Which project shows your Java backend work?","Start with NeuroNudge. Its Java and Spring Boot backend has 15+ secure REST APIs, JWT authentication, Google OAuth, and asynchronous notifications.",[["View NeuroNudge","https://github.com/mehulprajapati2610/neuronudge"]]]
  ]],
  ["How I Build with AI", [
    ["How do you use AI to build software faster?","I use AI to compare approaches, draft repetitive code, and explore likely causes when something breaks. For my portfolio, I used it to review the first screen at desktop and phone widths, then turned that review into a small set of changes instead of rebuilding the page."],
    ["Where have you integrated AI into a product?","In NeuroNudge, an LLM helps power the support chatbot. If the AI call fails, the app can still return a simpler response. I designed for that failure so one unavailable service wouldn’t leave the user with nothing."],
    ["How do you check that AI-assisted changes actually work?","I check the proposed change against the existing code, run it through the same flow a user would, and verify the result before shipping. If the feature depends on an external service, I also check what happens when that service fails."]
  ]],
  ["Skills & Tech Stack", [
    ["What technologies do you work with?","Java and Spring Boot for backend APIs, React and JavaScript for frontend work, and Python with Pandas and NumPy for data analysis. I’ve used MySQL, PostgreSQL, and MongoDB across projects."],
    ["What kinds of problems do you like solving?","I like taking an unclear problem, breaking it into a plan I can test, and building the pieces it needs. That might mean an API, an interface, or figuring out why something that worked locally breaks after deployment."],
    ["How do you choose a database?","I look at how the app reads and relates its data. DoseHope uses MySQL for structured donation records. NeuroNudge uses MongoDB, and Q-Sketch uses PostgreSQL through Supabase for signed-in users’ progress and notes."],
    ["What are you currently learning?","I’m going deeper into system design, Spring Boot, and application security, and getting more practice deploying and debugging my projects."]
  ]],
  ["Education & Experience", [
    ["What’s your educational background?","I’m pursuing a B.Tech in Computer Science and Engineering at Silver Oak College of Engineering & Technology, graduating in 2027. My CGPA is 9.99/10."],
    ["What did you do in your internships?","At CodeAlpha, I worked on data redundancy detection, input validation, debugging, and a rule-based chatbot. At CSRBOX, I cleaned and analyzed data with Pandas and NumPy, then visualized and reported the findings."],
    ["What roles are you looking for?","I’m looking for software engineering internships where I can build backend systems or full-stack applications, including products that use AI."]
  ]],
  ["Resume & Contact", [
    ["Can I see your resume?","Yes. You can download my current resume below.",[["Download Resume","resume-mehul-prajapati.pdf",true]]],
    ["How can I reach you?","You can reach me by email or on LinkedIn.",[["Email me","mailto:prajapatimehul2610@gmail.com"],["LinkedIn","https://www.linkedin.com/in/mehul-prajapati-515945347/"]]]
  ]]
];
