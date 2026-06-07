// Data Models
let questions = [];

// DOM Elements
const body = document.body;
const themeToggleBtn = document.getElementById('themeToggleBtn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const sidebar = document.getElementById('sidebar');
const questionsContainer = document.getElementById('questionsContainer');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const sidebarMenu = document.getElementById('sidebarMenu');
const emptyState = document.getElementById('emptyState');

// Stats Elements
const totalQuestionsCount = document.getElementById('totalQuestionsCount');
const favoritesCount = document.getElementById('favoritesCount');
const categoriesCount = document.getElementById('categoriesCount');
const recentUpdateCount = document.getElementById('recentUpdateCount');

// Modal Elements
const addQuestionBtn = document.getElementById('addQuestionBtn');
const questionModal = document.getElementById('questionModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelModalBtn = document.getElementById('cancelModalBtn');
const questionForm = document.getElementById('questionForm');
const modalTitle = document.getElementById('modalTitle');
const saveQuestionBtn = document.getElementById('saveQuestionBtn');

// Form Inputs
const questionIdInput = document.getElementById('questionId');
const questionTextInput = document.getElementById('questionText');
const questionCategoryInput = document.getElementById('questionCategory');
const questionTagsInput = document.getElementById('questionTags');
const questionShortAnswerInput = document.getElementById('questionShortAnswer');
const questionAnswerInput = document.getElementById('questionAnswer');

// Delete Modal Elements
const deleteModal = document.getElementById('deleteModal');
const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
let questionToDelete = null;

// Export/Import
const exportBtn = document.getElementById('exportBtn');
const importBtn = document.getElementById('importBtn');
const importFileInput = document.getElementById('importFileInput');

// State
let currentCategory = 'All';

// Initial Preloaded Data
const preloadedData = [
    {
        id: "q1",
        question: "Introduction",
        shortAnswer: "I am Prince Kumar, a B.Tech CSE student from Bihar. I have strong skills in Java and web development, and I've built projects like NyayaAI and a Real Estate platform.",
        answer: "Good Morning Maam,\nIt is my pleasure to introduce myself to you.\n\nMy name is Prince Kumar. I was born and brought up in West Champaran, Bihar, which is known for the Champaran Satyagraha of 1917.\n\nI am currently pursuing Bachelor of Technology in Computer Science Engineering from Technocrats Institute of Technology. My aggregate percentage is 79.7%.\nI have a strong interest in web development, Java, and emerging technology such as Salesforces. As a fresher, I am always eager to learn and explore opportunities to apply my skills in solving real-world problems.\n\nDuring my studies, I worked on projects such as NayayAI, where I helped develop a multi-language legal assistant. I also developed an e-commerce-based real estate management platform, which strengthened my full-stack development and problem-solving skills.\n\nSome of my key strengths are adaptability, Collaboration, Time Management, Problem solving and Hardworking, which help me approach challenges beyond conventional solutions.\n\nAdditionally, I have completed certifications in Cloud Computing, Programming in java from NPTEL, Azure fundamental from Microsoft.\n\nI am passionate about leveraging technology to solve real-world problems, and my goal is to work in a dynamic environment where I can apply my knowledge to create impactful solutions.\n\nI am excited about the opportunity to contribute my skills to (Company Name) and grow professionally while adding value to the organization.\nThank you for this opportunity.",
        category: "HR Interview Questions",
        tags: ["intro", "fresher"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q2",
        question: "Career Objective",
        shortAnswer: "To leverage my problem-solving skills and academic knowledge as a Software Engineer, contributing to innovative projects while continuously learning and adding value.",
        answer: "Aspiring Software Engineer committed to leveraging my academic knowledge and hands-on experience to contribute effectively to innovative projects. With strong problem-solving abilities, a solid foundation in engineering principles, and a passion for continuous learning, I seek to enhance my technical expertise, contribute to process improvements, collaborate with diverse teams, and create value for the organization.",
        category: "HR Interview Questions",
        tags: ["objective", "goals"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q3",
        question: "Strengths",
        shortAnswer: "My key strengths are Collaboration, Time Management, Problem Solving, Adaptability, and being Hardworking.",
        answer: "Collaboration\nOne of my key strengths is collaboration. I enjoy working with different people and sharing ideas. For example, I was part of the technical team that organized a 36-hour national-level hackathon, where I worked closely with others to manage technical activities and ensure the event ran smoothly. This experience strengthened my teamwork and communication skills and showed me the importance of working together to achieve success.\n\nTime Management\nI like to plan my work and set priorities to ensure that I complete tasks within deadlines. I believe that good time management improves productivity and efficiency, helping me stay organized and achieve my goals effectively.\n\nProblem Solving\nMy strength is problem-solving. I regularly solve coding challenges to improve my analytical thinking and technical skills. For example, I have solved 800+ coding questions on various coding platforms, which has strengthened my understanding of data structures, algorithms, and logical problem-solving. This practice helps me approach challenges with confidence and efficiency.\n\nAdaptability\nMy strength is adaptability. I can quickly adjust to new situations and learn new skills when needed. For example, while working on a project, I had to implement a real-time communication feature. Since I was unfamiliar with it, I learned Socket.IO and successfully integrated it into the project. This experience showed my ability to adapt and learn new technologies quickly.\n\nHardworking\nI am committed to completing my tasks with dedication and full effort. During my studies, I consistently worked hard on assignments, projects, and development work. Whenever I face challenges, I put in extra effort to overcome them and achieve my goals.",
        category: "Behavioral Questions",
        tags: ["strengths", "skills"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q4",
        question: "Weakness",
        shortAnswer: "I can sometimes be overly meticulous with details, but I manage this by prioritizing tasks and focusing on the bigger picture.",
        answer: "My greatest weakness is that sometimes my attention to detail can be overly meticulous. However, I have learned to balance it by setting priorities and focusing on the bigger picture. I also seek feedback continuously to improve myself.",
        category: "Behavioral Questions",
        tags: ["weakness", "self-awareness"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q5",
        question: "Achievements",
        shortAnswer: "Solved 800+ coding problems, participated in multiple national hackathons, mentored juniors, and earned an NPTEL Gold Badge in Java.",
        answer: "My achievements include solving over 800+ coding problems on platforms like LeetCode and Code Chef and maintaining a 50-day coding streak on Code Chef.\nI have participated in Capgemini Brand Quest, SAP Hackfest, TCS Code Vita, and several national-level hackathons.\nI am a core member of MDC and a mentor for juniors in web development.\nI was also part of the technical team that organized a 36-hour national-level hackathon.\nAdditionally, I earned a Gold Badge in Programming in Java in the NPTEL examination, which reflects my dedication to continuous learning and skill development.",
        category: "HR Interview Questions",
        tags: ["achievements", "certifications", "hackathon"],
        isFavorite: true,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q6",
        question: "Family Background",
        shortAnswer: "I come from a supportive nuclear family of four, which has taught me the importance of discipline, hard work, and integrity.",
        answer: "I come from a nuclear family of four members. My father is employed in a private company, and my mother is a homemaker. I have one younger brother who is currently pursuing his studies in the 12th standard.\nMy family has always provided me with strong support and encouragement in my education and career aspirations. They have instilled in me important values such as discipline, hard work, and integrity, which continue to guide me in both my personal and professional life.",
        category: "HR Interview Questions",
        tags: ["personal", "family"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q7",
        question: "Native Place",
        shortAnswer: "I am from West Champaran, Bihar, a district historically significant for Mahatma Gandhi's 1917 Champaran Satyagraha.",
        answer: "My native place is West Champaran, a historical district located in Bihar. It is well known for its significance in India’s freedom movement, as Mahatma Gandhi started the Champaran Satyagraha there in 1917.\n\nThis movement played an important role in India’s struggle for independence and made West Champaran a place of great historical importance.",
        category: "HR Interview Questions",
        tags: ["personal", "background"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q8",
        question: "Where do you see yourself in 5 years?",
        shortAnswer: "I see myself as a highly skilled software professional, taking on greater responsibilities, contributing to the company's success, and expanding my knowledge.",
        answer: "In the next five years, I see myself as a skilled and responsible software professional, continuously learning and growing in my career. I want to gain valuable industry experience, strengthen my technical and problem-solving skills, and take on greater responsibilities within the organization.\n\nI aim to contribute positively to the company's success by delivering quality work, collaborating effectively with my team, and embracing new challenges. At the same time, I want to achieve financial stability, support my family, and continue expanding my knowledge in emerging technologies.\n\nI believe that hard work, discipline, adaptability, and continuous improvement will help me achieve my goals and become a confident and capable professional.",
        category: "Managerial Questions",
        tags: ["future", "goals"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q9",
        question: "What motivates you?",
        shortAnswer: "I am driven by solving challenging problems efficiently and collaborating with a passionate, innovative team.",
        answer: "I’m motivated by challenging problems. For instance, during a hackathon, I worked on optimizing a complex algorithm. The satisfaction of solving it efficiently and seeing the impact on performance drives me. I also find inspiration in collaborating with passionate colleagues.",
        category: "Behavioral Questions",
        tags: ["motivation"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q10",
        question: "How do you prioritize tasks when faced with multiple deadlines?",
        shortAnswer: "I list out all tasks, prioritize them based on urgency and importance, and use daily to-do lists to ensure no deadlines are missed.",
        answer: "When I have multiple deadlines, I first list all the tasks and prioritize them based on their importance and due dates. I focus on high-priority and urgent tasks first, while planning the remaining tasks accordingly. During my academic projects and assignments, I used a to-do list and set daily goals to ensure everything was completed on time. For example, while working on my final-year project and preparing for exams simultaneously, I allocated specific time slots for each and completed both successfully without missing any deadlines.",
        category: "Managerial Questions",
        tags: ["time-management", "priority"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q11",
        question: "Tell me about a failure and what you learned from it.",
        shortAnswer: "I once missed a deadline due to poor time management. I learned to break tasks down, set realistic goals, and seek help early.",
        answer: "Early in my career, I missed a critical deadline due to poor time management. I learned the importance of setting realistic goals, breaking tasks into smaller chunks, and seeking help when needed. Since then, I’ve consistently met project deadlines.",
        category: "Behavioral Questions",
        tags: ["failure", "learning"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q12",
        question: "How do you handle stress or tight deadlines?",
        shortAnswer: "I handle stress by staying organized, breaking tasks into smaller steps, and strictly prioritizing by urgency without procrastinating.",
        answer: "I handle stress and tight deadlines by staying organized and focusing on one task at a time. I break large tasks into smaller, manageable steps and prioritize them based on urgency. I also maintain a schedule and avoid procrastination to stay on track. For example, currently I am preparing for campus placements while also studying for my 6th-semester final exams. By managing my time effectively and following a planned schedule, I am able to balance both responsibilities without feeling overwhelmed.",
        category: "Behavioral Questions",
        tags: ["stress", "deadlines"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q13",
        question: "Why do you want to work for our company?",
        shortAnswer: "I admire your company's commitment to innovation and its collaborative culture, and I am particularly excited about your recent product launches.",
        answer: "I’ve researched your company extensively and am impressed by your commitment to innovation and customer satisfaction. Your collaborative culture aligns with my values, and I’m excited about contributing to your mission. Specifically, your recent product launch caught my attention, and I’d love to be part of that success.",
        category: "HR Interview Questions",
        tags: ["company", "motivation"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q14",
        question: "Tell me about a time when you demonstrated leadership skills.",
        shortAnswer: "I led the technical team for a 36-hour national hackathon, coordinating activities and ensuring smooth execution through effective communication.",
        answer: "I demonstrated leadership skills while being part of the technical team that organized a 36-hour national-level hackathon. I took responsibility for coordinating technical activities, assisting participants, and ensuring that tasks were completed smoothly. I worked closely with team members, communicated effectively, and helped resolve issues during the event. Through teamwork and proper coordination, we successfully conducted the hackathon without major challenges.",
        category: "Leadership Questions",
        tags: ["leadership", "hackathon"],
        isFavorite: true,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q15",
        question: "Why did you choose this career path?",
        shortAnswer: "I have a natural passion for problem-solving and building tech solutions, which I discovered and developed through my academic projects.",
        answer: "I chose a career in software development because I enjoy problem-solving and building solutions using technology. During my studies, I developed an interest in programming and worked on various projects, which strengthened my passion for software development. I am excited about continuously learning new technologies and creating applications that can solve real-world problems.",
        category: "HR Interview Questions",
        tags: ["career", "passion"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q16",
        question: "How do you handle failure or setbacks?",
        shortAnswer: "I view setbacks as learning opportunities. I analyze my mistakes, seek guidance when needed, and adapt my approach to ensure success.",
        answer: "I see failures and setbacks as opportunities to learn and improve. Whenever I face a challenge, I analyze what went wrong, identify areas for improvement, and work on them. For example, while working on a project, I faced difficulties implementing a new feature because I was unfamiliar with the required technology. Instead of giving up, I learned the necessary concepts, sought guidance when needed, and successfully completed the feature. This experience taught me the importance of persistence and continuous learning.",
        category: "Behavioral Questions",
        tags: ["failure", "mindset"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q17",
        question: "What can we expect from you in the first 90 days?",
        shortAnswer: "You can expect me to quickly understand my role, learn company processes, build strong team relationships, and start contributing to projects.",
        answer: "In the first 90 days, I would focus on understanding the role, learning company processes, and building strong relationships with the team. I would also aim to start contributing meaningfully as soon as possible.",
        category: "Managerial Questions",
        tags: ["expectations", "first-90-days"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q18",
        question: "Do you have any questions for us?",
        shortAnswer: "Could you tell me more about the team I’ll be working with and the growth opportunities available in this role?",
        answer: "Yes, I’d love to know more about the team I’ll be working with, the growth opportunities in this role, and how success is measured within the company.",
        category: "HR Interview Questions",
        tags: ["closing", "questions"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q19",
        question: "What is the title of your project?",
        shortAnswer: "My major project is NyayaAI (AI Legal Assistant). I also built EduConnect Nexus and a Real Estate Platform.",
        answer: "The title of my major project is NyayaAI, which is an AI-Driven Multilingual Legal Assistant. It is a full-stack platform designed to securely connect everyday citizens with legal experts.\nApart from my major project, I also have two minor projects. The first is EduConnect Nexus, which is a centralized AI intelligence platform to automate campus workflows. The second is a Real Estate Platform, where I focused on full-stack development and secure fintech payment integrations.\nNote: This directly uses the exact titles from your resume so there are no contradictions during your interview.",
        category: "Project Questions",
        tags: ["project", "titles"],
        isFavorite: true,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q20",
        question: "Can you explain your major project in detail?",
        shortAnswer: "NyayaAI is an AI-driven multilingual legal assistant. As the backend developer, I built the REST APIs, real-time chat, and the Gemini AI pipeline.",
        answer: "1. Project Introduction: Thank you for asking. The title of my major project is NyayaAI, which is an AI-Driven Multilingual Legal Assistant. It is a complete, unified legal ecosystem designed to securely connect everyday citizens with legal experts.\n\n2. Problem Statement: The main problem we wanted to solve is the lack of easy access to legal help. Many people struggle to find the right lawyers or understand complex laws, especially due to language barriers. We noticed that getting a quick, reliable, and multilingual legal consultation from home was very difficult for a common person.\n\n3. Team and My Role: To solve this problem, a team of three members worked on this project. While my teammates focused on designing the frontend and user interface, my specific role was the Backend Developer. I was entirely responsible for handling the server architecture, managing the database, and building the AI logic.\n\n4. Technology Used: For the technology stack, I used Node.js and Express.js to build our REST APIs, and MongoDB for secure data storage. Since real-time communication was important, I implemented Socket.io so that users could do live messaging with lawyers. For the AI part, I engineered a robust multi-agent Python backend using the Gemini 2.0 Flash model. This AI pipeline automatically understands a user's legal questions and provides answers in 5 different regional languages. I also added offline fallback capabilities to make sure the system is always reliable.\n\n5. Application Result: As a result, we successfully created a highly secure and context-aware platform. The final application allows users to read a digital legal knowledge hub in their own language and seamlessly book real-time consultations. It greatly speeds up the legal process and takes a big step toward making justice accessible for everyone.",
        category: "Project Questions",
        tags: ["major-project", "nyayaai", "details"],
        isFavorite: true,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q21",
        question: "What specific problem does your project solve?",
        shortAnswer: "It bridges the gap between everyday citizens and legal experts by removing language barriers and providing secure, real-time consultations.",
        answer: "The main problem NyayaAI solves is the huge gap between common citizens and legal experts. Finding legal help today is tough because of the language barrier, high costs, and the physical difficulty of finding the right lawyer.\nMy project solves these exact issues. First, our Gemini AI backend answers basic legal questions in 5 regional languages, which completely breaks the language barrier. Second, our real-time chat feature lets users securely consult with actual lawyers from their homes. Finally, our digital knowledge hub educates people about their basic legal rights in simple terms.",
        category: "Project Questions",
        tags: ["nyayaai", "problem-solving"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q22",
        question: "What technologies or tools did you use for this project?",
        shortAnswer: "We used the MERN stack (Node.js, React, MongoDB), Socket.io for live messaging, and Python with Gemini 2.0 Flash for the AI engine.",
        answer: "For NyayaAI, we used a modern full-stack approach. On the frontend, we used React.js to build responsive, role-based dashboards for both users and lawyers.\nSince I worked heavily on the backend, my primary tools were Node.js, Express.js, and MongoDB to build secure APIs and manage the database. I also utilized Socket.io to power the real-time messaging feature.\nFinally, for the artificial intelligence part, I used Python to engineer our backend pipeline and integrated the Gemini 2.0 Flash model to handle the multilingual automated support.",
        category: "Technical Questions",
        tags: ["technologies", "mern", "ai"],
        isFavorite: true,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q23",
        question: "What was your specific role in this project?",
        shortAnswer: "I was the Backend Developer, responsible for server architecture, database management, real-time private chat, and engineering the Python AI pipeline.",
        answer: "My specific role in our team of three was the Backend Developer. While my teammates handled the frontend design, I was completely responsible for the server logic and database architecture.\nMy daily work involved building secure REST APIs using Node.js and managing our MongoDB database. My two biggest contributions to the project were implementing the real-time private chat using Socket.io, and engineering the Python AI pipeline. By integrating the Gemini 2.0 Flash model, I enabled our platform to automatically analyse and answer legal questions in multiple regional languages.",
        category: "Project Questions",
        tags: ["role", "backend"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q24",
        question: "What challenges did you face and how did you overcome them?",
        shortAnswer: "We hit API rate limits with the AI. I solved it by building a smart offline fallback system containing 50,000 local legal responses.",
        answer: "The biggest technical challenge I faced was dealing with the prompt limits of our Generative AI API key. Whenever we reached our API limit, our automated legal assistant would fail, which was a huge problem for users needing quick help.\nTo solve this, I engineered a smart offline fallback system. I built our own database containing a ballpark figure of 50,000 legal data trends and common responses. Now, whenever our API reaches its limit, the system instantly detects it, switches to offline mode, and provides highly accurate answers directly from our local database. This completely fixed our downtime issues.",
        category: "Technical Questions",
        tags: ["challenges", "problem-solving"],
        isFavorite: true,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q25",
        question: "How can your project be improved in the future?",
        shortAnswer: "I plan to develop it into a mobile app with offline capabilities to help rural citizens who lack reliable internet connectivity.",
        answer: "Currently, NyayaAI is a web-based platform, so a major future improvement is developing it into a dedicated mobile application. We want to do this because rural areas often suffer from poor internet connectivity.\nBy building a mobile app, we can store our lightweight, offline AI database directly on the user's phone. This way, even completely without an internet connection, rural citizens can open the app on their phones and instantly get answers to their basic legal problems in their regional language.",
        category: "Project Questions",
        tags: ["future-scope", "improvements"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q26",
        question: "How can this project generate income in the future?",
        shortAnswer: "We will use a commission-based model for paid human lawyer consultations, plus a premium subscription service for lawyers to boost their profiles.",
        answer: "To generate income, NyayaAI can use a strong two-step business model.\nFirst, we will use a commission-based model. While the automated AI legal advice is completely free for citizens, we will charge a small platform fee or percentage whenever a user books a real-time, paid consultation with a human lawyer.\nSecond, we can introduce a premium subscription for lawyers. Lawyers can pay a small monthly fee to boost their profiles, appear higher in search results, and get a 'verified expert' badge, which will help them get more clients.",
        category: "Project Questions",
        tags: ["monetization", "business-model"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q27",
        question: "Tell me about your project, EduConnect Nexus.",
        shortAnswer: "It is an AI platform to automate campus workflows, featuring automated ticket routing based on complaint sentiment and OCR for student doubts.",
        answer: "EduConnect Nexus is my first minor project. It is a centralized AI intelligence platform designed to automate everyday academic workflows on a college campus.\nI built a secure, role-based system for both students and staff. The most interesting part was creating the AI Support Layer. I used Generative AI to understand the intent and sentiment behind student complaints, which allowed the system to automatically route their tickets based on urgency. I also added an OCR feature, allowing students to upload images and get their doubts resolved instantly.",
        category: "Project Questions",
        tags: ["minor-project", "educonnect"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q28",
        question: "Tell me about your Real Estate Platform project.",
        shortAnswer: "It is a full-stack platform featuring Stripe API for secure deposits, MongoDB atomic transactions, and Cloudinary for fast property image loading.",
        answer: "My second minor project is a Real Estate Platform, which is a full-stack web application for buying and listing properties.\nMy main focus here was backend stability and fintech integration. I successfully integrated the Stripe API to handle highly secure property booking deposits. To ensure data safety during multiple people booking at once, I implemented 'Atomic Transactions' in MongoDB. I also optimized the frontend by using Cloudinary to load HD property images incredibly fast, resulting in a smooth user experience.",
        category: "Project Questions",
        tags: ["minor-project", "real-estate", "ecommerce"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "q29",
        question: "What are the limitations of your major project?",
        shortAnswer: "The AI cannot replace a professional human lawyer's final judgment, and currently, the system only supports 5 regional languages.",
        answer: "One of the main limitations of NyayAI is its reliance on Generative AI for initial legal advice. While our Gemini model is extremely helpful for spreading basic legal awareness, AI can sometimes misinterpret complex human emotions or unique case details. Therefore, it cannot replace the final, professional judgement of a real human lawyer.\nAnother current limitation is our language support. Right now, our AI pipeline only supports 5 regional languages. India has over 20 major languages, meaning we must expand our language training data to reach every citizen.",
        category: "Project Questions",
        tags: ["limitations", "honesty"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q0",
        question: "Suppose your night shift is over, but a client calls you regarding an issue. How would you handle it?",
        shortAnswer: "If a client calls after my shift, I would listen to the issue and help if it is urgent. If further support is needed, I would ensure a proper handover to the concerned team so that the client's issue is resolved without delay.",
        answer: "If a client calls me after my shift ends, I would first understand the urgency of the issue. If it is a critical matter and I can help immediately, I would assist the client to ensure their concern is addressed. If the issue requires extended support, I would properly document the details and coordinate with the next shift team or the appropriate colleague to ensure a smooth handover. My priority would be to maintain client satisfaction while following company policies and processes.",
        category: "TCS Questions",
        tags: ["scenario", "client-handling", "tcs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q1",
        question: "Why should TCS hire you over other candidates?",
        shortAnswer: "As a fresher, I offer strong learning ability, adaptability, and a problem-solving mindset. With project experience and consistent coding practice, I am ready to learn quickly and contribute effectively to TCS.",
        answer: "As a fresher, I may not have industry experience, but I bring a strong willingness to learn, adaptability, and a positive attitude. During my academic journey, I worked on projects, solved 800+ coding problems, and continuously improved my technical skills. I am a quick learner, a good team player, and ready to take responsibility. I believe my dedication, problem-solving mindset, and eagerness to contribute make me a suitable candidate for TCS.",
        category: "TCS Questions",
        tags: ["tcs", "hiring", "fresher"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q2",
        question: "If you receive an offer from another company with a higher salary, what will you do?",
        shortAnswer: "While salary matters, my priority as a fresher is learning and career growth. TCS offers excellent opportunities for both, so I would focus on long-term development rather than only compensation.",
        answer: "Salary is important, but at the beginning of my career, learning opportunities, work culture, and career growth are more important to me. TCS is a globally recognized organization that provides excellent training and exposure to various technologies. Therefore, I would consider long-term growth and learning before making any decision, and TCS would remain one of my top choices.",
        category: "TCS Questions",
        tags: ["tcs", "salary", "career-growth"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q3",
        question: "Are you willing to relocate anywhere in India, including remote locations?",
        shortAnswer: "Yes, I am open to relocating anywhere in India. I view it as an opportunity to learn, grow, and gain new experiences while contributing to the company.",
        answer: "Yes, I am completely willing to relocate anywhere in India based on business requirements. As a fresher, I see relocation as an opportunity to learn, gain exposure to different work environments, and interact with diverse teams. My focus is on building my career and contributing to the organization, so I am ready to adapt to any location assigned by TCS.",
        category: "TCS Questions",
        tags: ["tcs", "relocation", "adaptability"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q4",
        question: "How will you adjust if you are posted in South India and don't know the local language?",
        shortAnswer: "I would communicate in English at work and gradually learn the local language. I believe adaptability and a willingness to learn help in adjusting to any environment.",
        answer: "I believe adaptability is an important professional skill. Even if I don't know the local language initially, I would communicate in English, which is commonly used in professional environments. At the same time, I would make an effort to learn basic phrases of the local language to interact better with colleagues and the local community. I am confident that with a positive attitude, I can adjust quickly.",
        category: "TCS Questions",
        tags: ["tcs", "language", "adaptability"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q5",
        question: "Are you comfortable working in night shifts and rotational shifts?",
        shortAnswer: "Yes, I am comfortable with night and rotational shifts. I understand the needs of global clients and am ready to adapt to business requirements.",
        answer: "Yes, I am comfortable working in night shifts and rotational shifts if the job requires it. I understand that TCS serves global clients across different time zones, and flexibility is important. As a fresher, I am prepared to adapt to the company's requirements and maintain productivity while managing my schedule responsibly.",
        category: "TCS Questions",
        tags: ["tcs", "shifts", "flexibility"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q6",
        question: "Suppose your shift is over and a client calls with a critical issue. What will you do?",
        shortAnswer: "I would assess the urgency of the issue, provide immediate help if possible, and ensure a proper handover to the concerned team so the client receives timely support.",
        answer: "If a client contacts me with a critical issue after my shift ends, I would first understand the urgency and impact of the problem. If I can provide immediate assistance, I would do so to ensure customer satisfaction. If additional support is needed, I would document the issue properly and coordinate with the concerned team or next shift to ensure a smooth handover and timely resolution.",
        category: "TCS Questions",
        tags: ["scenario", "client-handling", "tcs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q7",
        question: "What will you do if your manager assigns you a task outside your comfort zone?",
        shortAnswer: "I would treat it as a learning opportunity, understand the requirements, learn the necessary skills, and give my best effort to complete the task successfully.",
        answer: "I would see it as an opportunity to learn and grow. First, I would understand the requirements of the task and identify the skills needed. Then, I would research, learn, seek guidance when necessary, and put in extra effort to complete it successfully. As a fresher, I believe stepping outside my comfort zone helps me develop both technically and professionally.",
        category: "TCS Questions",
        tags: ["scenario", "learning", "tcs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q8",
        question: "How do you handle pressure when multiple deadlines are approaching?",
        shortAnswer: "I manage pressure by prioritizing tasks and following a planned schedule. Currently, I am balancing placement preparation and semester exams, which has improved my time-management skills.",
        answer: "I handle pressure by staying organized and prioritizing tasks based on urgency and importance. Currently, I am preparing for campus placements while also studying for my 6th-semester final exams. To manage both effectively, I follow a schedule, set daily goals, and focus on one task at a time. This helps me stay productive and meet deadlines without feeling overwhelmed.",
        category: "TCS Questions",
        tags: ["pressure", "time-management", "tcs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q9",
        question: "If you make a mistake that impacts the project, how would you handle it?",
        shortAnswer: "I would take responsibility, fix the issue, learn from the mistake, and implement measures to prevent it from happening again.",
        answer: "If I make a mistake, I would first take responsibility for it instead of avoiding it. I would analyze the root cause, inform the concerned team members if necessary, and work on resolving the issue as quickly as possible. After that, I would learn from the experience and take preventive measures to avoid making the same mistake in the future.",
        category: "TCS Questions",
        tags: ["mistake", "responsibility", "tcs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q10",
        question: "What would you do if you disagree with your team leader's decision?",
        shortAnswer: "I would respectfully share my perspective, but if the final decision is different, I would support it professionally and focus on the team's success.",
        answer: "If I disagree with my team leader's decision, I would respectfully share my viewpoint along with logical reasons and supporting facts. I believe open communication helps in making better decisions. However, if the final decision remains unchanged, I would respect it and work professionally towards achieving the team's goals, because team success is more important than individual opinions.",
        category: "TCS Questions",
        tags: ["teamwork", "disagreement", "tcs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q11",
        question: "Suppose two team members are having a conflict. How would you handle the situation?",
        shortAnswer: "I would listen to both team members, understand the issue, and encourage open communication so that we can find a solution and keep the project moving forward.",
        answer: "If two team members have a conflict, I would first listen to both sides without taking sides. I would try to understand the root cause of the disagreement and encourage open communication. Then, I would help them focus on the common goal of completing the project successfully. I believe respectful discussion and teamwork are the best ways to resolve conflicts and maintain a positive work environment.",
        category: "TCS Questions",
        tags: ["conflict", "teamwork", "tcs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q12",
        question: "If your teammate is not contributing to the project, what would you do?",
        shortAnswer: "I would first understand their challenges and offer help. If the issue continues to impact the project, I would inform the team lead professionally.",
        answer: "If a teammate is not contributing, I would first talk to them privately and try to understand if they are facing any difficulties. If needed, I would offer support and encourage collaboration. My goal would be to help them become productive rather than immediately escalating the issue. If the problem continues and affects the project, I would inform the team lead professionally.",
        category: "TCS Questions",
        tags: ["teamwork", "collaboration", "tcs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q13",
        question: "Describe a situation where you took initiative without being asked.",
        shortAnswer: "During a project, I created a task plan and tracked progress without being asked, which improved coordination and helped the team meet deadlines.",
        answer: "During my academic project, I noticed that our team lacked proper task tracking, which was causing delays. Without being asked, I created a task schedule and regularly monitored progress. This improved coordination among team members and helped us complete the project on time. This experience taught me the importance of taking initiative when needed.",
        category: "TCS Questions",
        tags: ["initiative", "leadership", "tcs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q14",
        question: "Tell me about a time when you demonstrated leadership skills.",
        shortAnswer: "While organizing a 36-hour national-level hackathon, I coordinated technical activities and worked closely with my team to ensure the event ran smoothly.",
        answer: "I demonstrated leadership while being part of the technical team that organized a 36-hour national-level hackathon. I coordinated with team members, helped manage technical arrangements, and assisted participants whenever issues arose. By communicating effectively and ensuring tasks were completed on time, I contributed to the successful execution of the event.",
        category: "TCS Questions",
        tags: ["leadership", "hackathon", "tcs"],
        isFavorite: true,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q15",
        question: "If a project deadline is tomorrow and the work is incomplete, what steps would you take?",
        shortAnswer: "I would prioritize critical tasks, coordinate with the team, and focus on completing the most important deliverables while keeping stakeholders informed.",
        answer: "In such a situation, I would first identify the most critical tasks required for project completion. Then, I would prioritize those tasks, coordinate with team members, and focus on completing the essential deliverables. I would also communicate the progress clearly to the team lead. My goal would be to use the available time efficiently and deliver the best possible outcome.",
        category: "TCS Questions",
        tags: ["deadline", "priority", "tcs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q16",
        question: "How would you handle an unhappy client?",
        shortAnswer: "I would listen carefully, understand the issue, communicate professionally, and work with the team to provide a timely solution.",
        answer: "If a client is unhappy, I would first listen carefully to their concerns without interrupting. I would acknowledge the issue, remain professional, and gather all necessary information. Then, I would work with the concerned team to find a solution and keep the client updated on the progress. I believe clear communication and timely action are key to rebuilding trust.",
        category: "TCS Questions",
        tags: ["client-handling", "communication", "tcs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q17",
        question: "Suppose you are given a task with very little information. How would you proceed?",
        shortAnswer: "I would analyze the available information, seek clarification where needed, and do research to fully understand the task before proceeding.",
        answer: "If I receive a task with limited information, I would first analyze the available details and identify any gaps. Then, I would ask relevant questions to my manager or team members for clarification. I would also do my own research and gather information from reliable sources. This approach helps ensure that I understand the requirements correctly before starting the task.",
        category: "TCS Questions",
        tags: ["problem-solving", "clarification", "tcs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q18",
        question: "If you have to learn a completely new technology within a week, what would be your approach?",
        shortAnswer: "I would create a learning plan, study the fundamentals, practice through hands-on projects, and focus on the skills needed for the task.",
        answer: "I would start by understanding the fundamentals and creating a structured learning plan. I would use documentation, online courses, and practical exercises to gain hands-on experience. During my projects, I have learned new technologies whenever required, so I am confident in my ability to learn quickly. I would focus on the concepts most relevant to the project and seek guidance when needed.",
        category: "TCS Questions",
        tags: ["learning", "adaptability", "tcs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q19",
        question: "What would you do if you were assigned to a project that does not match your interests?",
        shortAnswer: "I would accept the project positively, treat it as a learning opportunity, and contribute fully while developing new skills.",
        answer: "As a fresher, I believe every project is an opportunity to learn something new. Even if a project is not directly aligned with my interests, I would approach it positively and give my best effort. I would focus on gaining knowledge, improving my skills, and contributing to the team's success. Learning from different domains can also help me become a more versatile professional.",
        category: "TCS Questions",
        tags: ["adaptability", "attitude", "tcs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tcs_q20",
        question: "Where do you see yourself in the next 3–5 years, and how does TCS fit into that vision?",
        shortAnswer: "In 3–5 years, I want to become a skilled software professional and take on greater responsibilities. I believe TCS can help me achieve this through its learning opportunities and diverse projects.",
        answer: "In the next 3–5 years, I see myself as a skilled software professional with strong technical expertise and the ability to handle greater responsibilities. I want to continuously learn new technologies, contribute to impactful projects, and grow into a leadership role over time. TCS provides excellent learning opportunities, global exposure, and a strong work culture, which makes it an ideal place to achieve these goals.",
        category: "TCS Questions",
        tags: ["future", "goals", "tcs"],
        isFavorite: true,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_table",
        question: "Complete MERN Stack Interview Comparison Table",
        shortAnswer: "A complete cheat sheet of 54 MERN stack comparisons covering Session vs JWT, Auth vs Auth, React, Node, Git, databases, etc.",
        answer: "Topic | Option 1 | Option 2 | Key Difference\n--- | --- | --- | ---\nSession vs JWT | Session stores data on server | JWT stores data in token | Stateful vs Stateless\nAuthentication vs Authorization | Verifies identity | Verifies permissions | Who you are vs What you can access\nCookie vs Local Storage | Sent automatically with requests | Not sent automatically | Server communication vs Client storage\nLocal Storage vs Session Storage | Persists after browser close | Removed when tab closes | Permanent vs Temporary\nJWT vs OAuth | Authentication token format | Authorization framework | Token vs Access delegation\nGET vs POST | Retrieve data | Send/Create data | Read vs Create\nPUT vs PATCH | Update entire resource | Update specific fields | Full update vs Partial update\nHTTP vs HTTPS | Unsecured | Encrypted using SSL/TLS | Less secure vs Secure\nSQL vs MongoDB | Table-based database | Document-based database | Relational vs NoSQL\nCollection vs Document | Group of documents | Single record | Table vs Row equivalent\nMongoDB vs MySQL | Flexible schema | Fixed schema | NoSQL vs Relational\nMongoose vs MongoDB | ODM Library | Database | Interface vs Storage\nReact vs JavaScript | UI Library | Programming Language | Framework Tool vs Language\nReact vs Angular | Library | Framework | Lightweight vs Full Framework\nVirtual DOM vs Real DOM | React copy of DOM | Actual browser DOM | Faster vs Slower updates\nProps vs State | Passed from parent | Managed inside component | Read-only vs Mutable\nFunctional vs Class Components | Uses Hooks | Uses Classes | Modern vs Traditional\nuseState vs useEffect | Manage state | Handle side effects | State vs Effects\nControlled vs Uncontrolled Components | Managed by React state | Managed by DOM | React Control vs DOM Control\nClient Side Rendering vs Server Side Rendering | Render in browser | Render on server | Faster navigation vs Better SEO\nNode.js vs Express.js | Runtime environment | Web framework | Engine vs Framework\nNode.js vs Java | Runtime for JS | Programming Language | JS Runtime vs Language\nExpress.js vs Plain Node.js | Simplified development | More manual coding | Less code vs More code\nSynchronous vs Asynchronous | Executes sequentially | Executes without blocking | Blocking vs Non-blocking\nCallback vs Promise | Function-based async | Object-based async | Nested vs Cleaner\nPromise vs Async/Await | Uses then/catch | Synchronous-looking syntax | Older vs Modern\nEvent Loop vs Call Stack | Manages async tasks | Executes functions | Coordinator vs Executor\nlet vs var | Block scope | Function scope | Safer vs Older\nlet vs const | Reassignable | Not reassignable | Mutable vs Immutable reference\n== vs === | Type conversion | Strict comparison | Loose vs Strict\nnull vs undefined | Intentional empty value | Value not assigned | Assigned vs Default\nREST API vs GraphQL | Multiple endpoints | Single endpoint | Fixed vs Flexible\nREST vs SOAP | Lightweight | Protocol-based | Modern vs Traditional\nAuthentication vs Session Management | Login verification | User tracking | Verify vs Maintain\nBearer Token vs JWT | Authentication header type | Token format | Usage vs Structure\nMiddleware vs Route Handler | Runs before response | Handles request | Pre-processing vs Processing\nApplication Middleware vs Router Middleware | Entire app | Specific routes | Global vs Route-specific\nGit vs GitHub | Version control system | Cloud repository platform | Tool vs Hosting Service\nGit Fetch vs Git Pull | Download changes | Download + Merge | Retrieve vs Update\nGit Merge vs Git Rebase | Combines history | Rewrites history | Preserve vs Linear\nFork vs Clone | Copy repository on GitHub | Copy repository locally | Remote vs Local\nBranch vs Repository | Separate development line | Complete project | Feature work vs Project\nnpm vs npx | Install packages | Execute packages | Install vs Run\nFrontend vs Backend | User interface | Server-side logic | Client vs Server\nAPI vs Endpoint | Communication interface | Specific URL | System vs Route\nCORS vs Same-Origin Policy | Allows cross-origin requests | Restricts requests | Permission vs Restriction\nHashing vs Encryption | One-way conversion | Two-way conversion | Cannot reverse vs Can reverse\nAuthorization Header vs Cookie | Manual token sending | Automatic sending | Explicit vs Automatic\nCloudinary vs Local Storage | Cloud image storage | Browser storage | Media Hosting vs Data Storage\nPostman vs Browser | API testing tool | UI rendering tool | Testing vs Viewing\nWebSocket vs HTTP | Persistent connection | Request-response | Real-time vs Traditional\nMonolithic vs Microservices | Single application | Multiple services | Unified vs Distributed\nState Management vs Props Drilling | Centralized state | Passing through components | Efficient vs Complex",
        category: "MERN Stack",
        tags: ["mern", "comparison", "cheat-sheet"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_c1",
        question: "Session vs JWT",
        shortAnswer: "Session stores data on server; JWT stores data in a token.",
        answer: "Feature | Session | JWT\n--- | --- | ---\nStorage | Server-side | Client-side\nState | Stateful | Stateless\nServer Memory | Required | Not Required\nScalability | Less Scalable | More Scalable\nPerformance | Slightly Slower | Faster\nSecurity | More Secure by Default | Depends on Storage\nBest Use Case | Traditional Web Apps | REST APIs & MERN Apps\n\n**Example**\nSession: User logs in → Server stores user data → Browser stores Session ID.\nJWT: User logs in → Server creates token → Browser stores token → Token sent with every request.",
        category: "MERN Stack",
        tags: ["jwt", "session", "auth"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_c2",
        question: "Authentication vs Authorization",
        shortAnswer: "Authentication verifies identity; Authorization verifies permissions.",
        answer: "Feature | Authentication | Authorization\n--- | --- | ---\nPurpose | Verify Identity | Verify Permissions\nQuestion | Who are you? | What can you access?\nHappens First? | Yes | After Authentication\nExample | Login | Access Admin Dashboard\nResult | User Verified | Access Granted/Denied\n\n**Example**\nAuthentication: Entering username and password.\nAuthorization: Checking whether the user can access admin features.",
        category: "MERN Stack",
        tags: ["authentication", "authorization"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_c3",
        question: "Cookie vs Local Storage",
        shortAnswer: "Cookies are sent automatically with requests; Local Storage is not.",
        answer: "Feature | Cookie | Local Storage\n--- | --- | ---\nStorage Limit | ~4 KB | ~5–10 MB\nSent with Requests | Automatically | No\nExpiry | Can Expire | Until Removed\nAccessibility | Server + Client | Client Only\nSecurity | Better for Auth | Less Secure for Sensitive Data\nCommon Use | Session ID, Auth | Preferences, Tokens\n\n**Example**\nCookie: Stores Session ID.\nLocal Storage: Stores JWT token or theme preference.",
        category: "MERN Stack",
        tags: ["cookie", "local-storage"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_c4",
        question: "Local Storage vs Session Storage",
        shortAnswer: "Local Storage persists after browser close; Session Storage does not.",
        answer: "Feature | Local Storage | Session Storage\n--- | --- | ---\nLifetime | Permanent | Until Tab Closes\nStorage Size | ~5–10 MB | ~5 MB\nShared Across Tabs | Yes | No\nBrowser Restart | Data Remains | Data Removed\nUse Case | Remember Me | Temporary Data\n\n**Example**\nLocal Storage: Store user theme settings.\nSession Storage: Store temporary form data.",
        category: "MERN Stack",
        tags: ["local-storage", "session-storage"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_c5",
        question: "JWT vs OAuth",
        shortAnswer: "JWT is a token format; OAuth is an authorization framework.",
        answer: "Feature | JWT | OAuth\n--- | --- | ---\nType | Token Format | Authorization Framework\nPurpose | Authentication | Authorization\nStores User Data | Yes (Payload) | No\nStateless | Yes | Depends\nUsed For | Login Authentication | Third-Party Login\n\n**Example**\nJWT: Your own application's login system.\nOAuth: \"Continue with Google\", \"Login with GitHub\", \"Login with Facebook\".",
        category: "MERN Stack",
        tags: ["jwt", "oauth"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "git_q46",
        question: "What is Git?",
        shortAnswer: "Git is a version control system that helps track code changes and enables collaboration among developers.",
        answer: "Git is a distributed version control system used to track changes in source code during software development. It allows developers to collaborate efficiently, maintain version history, and revert to previous versions if needed. Git supports features such as branching, merging, and conflict resolution, making it an essential tool for modern software development.\n\n**Example**\nI used Git to manage my project code and keep track of updates throughout development.",
        category: "Technical Questions",
        tags: ["git", "version-control"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "git_q47",
        question: "Difference Between Git and GitHub?",
        shortAnswer: "Git is a version control tool, while GitHub is a platform for hosting and collaborating on Git repositories.",
        answer: "Git is a version control system used to track changes in code locally, while GitHub is a cloud-based platform that hosts Git repositories. Git helps manage source code versions, whereas GitHub provides collaboration features such as repository hosting, pull requests, issue tracking, and team management.\n\n**Example**\nI used Git locally for version control and GitHub to store and share my project repository.",
        category: "Technical Questions",
        tags: ["git", "github"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "git_q48",
        question: "Common Git Commands You Use?",
        shortAnswer: "I frequently use git add, git commit, git push, git pull, git clone, and git status during development.",
        answer: "Some common Git commands I use are `git init` to initialize a repository, `git add` to stage files, `git commit` to save changes, `git status` to check repository status, `git push` to upload changes to GitHub, `git pull` to fetch updates, and `git clone` to copy a repository. These commands help manage and synchronize project code efficiently.\n\n**Example**\n```bash\ngit add .\ngit commit -m \"Added login feature\"\ngit push origin main\n```",
        category: "Technical Questions",
        tags: ["git", "commands"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "git_q49",
        question: "What is Branching in Git?",
        shortAnswer: "Branching allows developers to work on separate features independently without affecting the main code.",
        answer: "Branching in Git allows developers to work on new features or bug fixes without affecting the main codebase. Each branch acts as an independent line of development. Once the work is completed and tested, it can be merged back into the main branch. Branching helps teams work on multiple features simultaneously.\n\n**Example**\n```bash\ngit checkout -b login-feature\n```",
        category: "Technical Questions",
        tags: ["git", "branching"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "git_q50",
        question: "What is Merge Conflict?",
        shortAnswer: "A merge conflict happens when Git cannot automatically merge conflicting changes from different branches.",
        answer: "A merge conflict occurs when Git cannot automatically combine changes from different branches because the same part of a file has been modified differently. Developers must manually review the conflicting code, decide which changes to keep, and then complete the merge process.\n\n**Example**\nTwo developers modify the same line of code in different branches, causing a merge conflict.",
        category: "Technical Questions",
        tags: ["git", "merge-conflict"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_q51",
        question: "Explain Your Project in 2 Minutes.",
        shortAnswer: "I developed a MERN-stack application using React, Node.js, Express, and MongoDB. I implemented authentication, REST APIs, database integration, and responsive UI design.",
        answer: "My project is a full-stack MERN application developed using React.js, Node.js, Express.js, and MongoDB. The main objective of the project was to provide users with a platform to manage and access information efficiently. The frontend was built using React.js and Tailwind CSS for a responsive user interface. The backend was developed using Node.js and Express.js, while MongoDB was used for data storage. For authentication and authorization, I implemented JWT-based authentication. I also integrated Cloudinary for image management and Postman for API testing. My responsibilities included frontend development, backend API creation, database integration, authentication implementation, and deployment. Through this project, I gained hands-on experience in full-stack development and problem-solving.",
        category: "Project Questions",
        tags: ["project", "mern", "overview"],
        isFavorite: true,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_q52",
        question: "What Was Your Role in the Project?",
        shortAnswer: "I worked on frontend development, backend APIs, database integration, authentication, testing, and deployment.",
        answer: "I was actively involved in both frontend and backend development. I designed user interfaces using React.js and Tailwind CSS, developed REST APIs using Node.js and Express.js, integrated MongoDB for data management, implemented JWT authentication, and tested APIs using Postman. I also handled debugging, feature implementation, and version control using Git and GitHub.",
        category: "Project Questions",
        tags: ["project", "role"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_q53",
        question: "What Challenges Did You Face and How Did You Solve Them?",
        shortAnswer: "I faced challenges with authentication and route protection, which I solved by implementing JWT authentication and middleware-based authorization.",
        answer: "One challenge I faced was implementing secure authentication and protecting private routes. Initially, managing user sessions was difficult. I researched JWT authentication, implemented token verification middleware, and tested different scenarios using Postman. This helped secure the application and improve my understanding of authentication mechanisms.",
        category: "Project Questions",
        tags: ["project", "challenges", "problem-solving"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_q54",
        question: "Why Did You Choose MongoDB?",
        shortAnswer: "I chose MongoDB because it is flexible, scalable, and integrates well with the MERN stack.",
        answer: "I chose MongoDB because it is a NoSQL database that stores data in flexible JSON-like documents. It integrates well with JavaScript-based applications and allows schema flexibility, making development faster. MongoDB is also scalable and suitable for modern web applications that handle dynamic data.",
        category: "Project Questions",
        tags: ["project", "mongodb", "database"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_q55",
        question: "Why Did You Use JWT Authentication?",
        shortAnswer: "I used JWT because it provides secure, stateless, and scalable authentication for REST APIs.",
        answer: "I used JWT authentication because it provides secure and stateless authentication. After login, the server generates a token that is sent with future requests. This eliminates the need to store session data on the server and makes the application more scalable. JWT is widely used in REST API-based applications.",
        category: "Project Questions",
        tags: ["project", "jwt", "authentication"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_q56",
        question: "How Did You Secure Your Application?",
        shortAnswer: "I secured the application using JWT, password hashing, validation, protected routes, and environment variables.",
        answer: "I secured the application using JWT authentication, route protection middleware, input validation, password hashing, and environment variables for sensitive credentials. I also restricted access to protected routes and ensured proper error handling to prevent unauthorized access.",
        category: "Project Questions",
        tags: ["project", "security"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_q57",
        question: "Why Did You Choose React Instead of Plain JavaScript?",
        shortAnswer: "React provides reusable components, better performance, and easier UI management compared to plain JavaScript.",
        answer: "I chose React because it provides a component-based architecture, making code reusable and easier to maintain. React also uses a Virtual DOM for better performance and simplifies state management for dynamic user interfaces. Building large applications with plain JavaScript becomes difficult compared to React.",
        category: "Project Questions",
        tags: ["project", "react"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_q58",
        question: "How Does the Frontend Communicate with the Backend?",
        shortAnswer: "React sends API requests to Express, Express interacts with MongoDB, and the response is returned as JSON to the frontend.",
        answer: "The frontend communicates with the backend through REST APIs. React sends HTTP requests using `fetch` or `Axios` to backend endpoints created with Express.js. The backend processes the request, interacts with MongoDB if needed, and returns a response in JSON format, which React uses to update the user interface.",
        category: "Project Questions",
        tags: ["project", "api", "communication"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_q59",
        question: "What Would You Improve if Given More Time?",
        shortAnswer: "I would focus on performance optimization, enhanced security, additional features, and improved testing.",
        answer: "If given more time, I would improve application performance, implement advanced caching mechanisms, enhance security, and add more comprehensive testing. I would also optimize database queries and improve the user experience by adding additional features and better accessibility support.",
        category: "Project Questions",
        tags: ["project", "improvements"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_q60",
        question: "What New Feature Would You Add to Your Project?",
        shortAnswer: "I would add real-time notifications, advanced analytics, and role-based access control to enhance functionality and user experience.",
        answer: "Depending on the project, I would add features such as real-time notifications, role-based access control, advanced analytics dashboards, or AI-powered recommendations. These features would improve user engagement and provide additional value to users.",
        category: "Project Questions",
        tags: ["project", "future-features"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q0",
        question: "What is the React Component Lifecycle?",
        shortAnswer: "The React Lifecycle consists of Mounting, Updating, and Unmounting phases, which describe a component's journey from creation to removal.",
        answer: "The React Component Lifecycle refers to the different stages a component goes through from creation to removal. There are three main phases: Mounting, Updating, and Unmounting. During Mounting, the component is created and added to the DOM. During Updating, the component re-renders when state or props change. During Unmounting, the component is removed from the DOM and cleanup operations are performed. In Functional Components, lifecycle behavior is managed using the useEffect Hook.\n\n**Lifecycle Phases**\nComponent Created → Mounting → Updating → Unmounting",
        category: "MERN Stack",
        tags: ["react", "lifecycle"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q1",
        question: "Difference between let, var, and const?",
        shortAnswer: "var is function-scoped, let is block-scoped and can be updated, while const is block-scoped and cannot be reassigned after initialization.",
        answer: "`var`, `let`, and `const` are used to declare variables in JavaScript. `var` is function-scoped and can be redeclared and updated. `let` is block-scoped and can be updated but not redeclared within the same scope. `const` is also block-scoped but cannot be updated or redeclared after initialization. In modern JavaScript, `let` and `const` are preferred because they provide better scope management and reduce errors.",
        category: "JavaScript",
        tags: ["javascript", "variables"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q2",
        question: "Difference between null and undefined?",
        shortAnswer: "undefined means no value has been assigned, while null is an intentional empty value assigned by the programmer.",
        answer: "`undefined` means a variable has been declared but has not been assigned a value yet. `null` is an intentional assignment that represents the absence of a value. In simple terms, `undefined` is assigned by JavaScript, whereas `null` is assigned by the developer when no value is intended.",
        category: "JavaScript",
        tags: ["javascript", "data-types"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q3",
        question: "What are Closures in JavaScript?",
        shortAnswer: "A closure allows an inner function to access variables of its outer function even after the outer function has completed execution.",
        answer: "A closure is a feature in JavaScript where an inner function can access variables from its outer function even after the outer function has finished executing. Closures help in data encapsulation, maintaining state, and creating private variables. They are commonly used in callbacks, event handlers, and module patterns.",
        category: "JavaScript",
        tags: ["javascript", "closures"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q4",
        question: "What is Hoisting?",
        shortAnswer: "Hoisting is the process where JavaScript moves declarations to the top of their scope before executing the code.",
        answer: "Hoisting is JavaScript's behavior of moving variable and function declarations to the top of their scope before execution. Variables declared with `var` are hoisted and initialized with `undefined`, while `let` and `const` are hoisted but remain in the temporal dead zone until initialized. Function declarations are fully hoisted and can be called before their definition.",
        category: "JavaScript",
        tags: ["javascript", "hoisting"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q5",
        question: "What is the difference between == and ===?",
        shortAnswer: "== compares only values after type conversion, while === compares both value and data type without conversion.",
        answer: "The `==` operator compares values after performing type conversion if necessary, whereas `===` compares both value and data type without type conversion. Because `===` provides more accurate comparisons and avoids unexpected results, it is generally recommended in JavaScript development.",
        category: "JavaScript",
        tags: ["javascript", "operators"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q6",
        question: "What are Promises?",
        shortAnswer: "A Promise is an object used to handle asynchronous operations and can be in Pending, Fulfilled, or Rejected states.",
        answer: "A Promise is an object that represents the eventual completion or failure of an asynchronous operation. It can have three states: Pending, Fulfilled, and Rejected. Promises help manage asynchronous tasks more effectively and avoid deeply nested callback functions. Methods such as `.then()`, `.catch()`, and `.finally()` are used to handle promise results.",
        category: "JavaScript",
        tags: ["javascript", "promises", "async"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q7",
        question: "What is async/await?",
        shortAnswer: "async/await simplifies asynchronous programming by allowing asynchronous code to be written in a synchronous-looking manner.",
        answer: "`async/await` is a modern way to handle asynchronous operations in JavaScript. An `async` function always returns a Promise, and the `await` keyword pauses execution until the Promise is resolved. It makes asynchronous code easier to read and maintain compared to chaining multiple `.then()` methods.",
        category: "JavaScript",
        tags: ["javascript", "async-await"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q8",
        question: "What is Event Bubbling and Event Capturing?",
        shortAnswer: "Event Bubbling moves from child to parent, while Event Capturing moves from parent to child through the DOM.",
        answer: "Event Bubbling and Event Capturing describe how events propagate through the DOM. In Event Bubbling, the event starts from the target element and moves upward to its parent elements. In Event Capturing, the event starts from the root element and moves down to the target element. By default, JavaScript uses Event Bubbling.",
        category: "JavaScript",
        tags: ["javascript", "events", "dom"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q9",
        question: "What is the Event Loop?",
        shortAnswer: "The Event Loop manages asynchronous operations by moving tasks from the callback queue to the call stack when it becomes empty.",
        answer: "The Event Loop is a mechanism in JavaScript that allows non-blocking asynchronous operations despite JavaScript being single-threaded. It continuously checks the Call Stack and Callback Queue. When the Call Stack becomes empty, the Event Loop moves pending callbacks from the queue to the stack for execution. This enables efficient handling of asynchronous tasks.",
        category: "JavaScript",
        tags: ["javascript", "event-loop", "async"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q10",
        question: "Difference between Synchronous and Asynchronous Programming?",
        shortAnswer: "Synchronous programming executes tasks sequentially, while asynchronous programming allows tasks to run without blocking other operations.",
        answer: "In synchronous programming, tasks are executed one after another, and each task must finish before the next one starts. In asynchronous programming, tasks can start and continue independently without blocking the execution of other tasks. Asynchronous programming improves performance and responsiveness, especially in web applications where operations like API calls may take time.",
        category: "JavaScript",
        tags: ["javascript", "async", "sync"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q26",
        question: "What is Node.js?",
        shortAnswer: "Node.js is a JavaScript runtime environment used to build fast and scalable server-side applications.",
        answer: "Node.js is an open-source JavaScript runtime environment built on Chrome's V8 engine. It allows developers to run JavaScript outside the browser and is commonly used for building server-side applications. Node.js follows an event-driven, non-blocking architecture, which makes it efficient and scalable.\n\n**Example**\nIn my project, Node.js handled user authentication, API requests, and database communication.",
        category: "MERN Stack",
        tags: ["nodejs", "backend"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q27",
        question: "Why is Node.js Single-Threaded?",
        shortAnswer: "Node.js is single-threaded to efficiently handle multiple requests using the event loop and asynchronous programming.",
        answer: "Node.js uses a single-threaded event loop architecture to handle multiple client requests efficiently. Instead of creating a new thread for every request, Node.js processes tasks asynchronously using callbacks, promises, and the event loop. This reduces memory consumption and improves performance for I/O-intensive applications.\n\n**Example**\nA server can process multiple API requests simultaneously without creating multiple threads.",
        category: "MERN Stack",
        tags: ["nodejs", "architecture"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q28",
        question: "What is the Event Loop in Node.js?",
        shortAnswer: "The Event Loop manages asynchronous operations by moving tasks from the callback queue to the call stack when it is free.",
        answer: "The Event Loop is the core mechanism that allows Node.js to perform non-blocking operations. It continuously checks the Call Stack and Callback Queue. When the Call Stack becomes empty, the Event Loop moves pending callbacks into the stack for execution. This enables Node.js to handle many concurrent operations efficiently despite being single-threaded.\n\n**Example**\nWhile waiting for a database query to finish, Node.js can continue processing other requests.",
        category: "MERN Stack",
        tags: ["nodejs", "event-loop"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q29",
        question: "What is Express.js?",
        shortAnswer: "Express.js is a Node.js framework used to build web applications and REST APIs quickly and efficiently.",
        answer: "Express.js is a lightweight web framework built on top of Node.js. It simplifies server-side development by providing features such as routing, middleware support, request handling, and API creation. Express helps developers build web applications and REST APIs faster and with less code.\n\n**Example**\n```javascript\napp.get('/users', (req, res) => {\n   res.send('Users List');\n});\n```",
        category: "MERN Stack",
        tags: ["expressjs", "nodejs", "framework"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q30",
        question: "What is Middleware?",
        shortAnswer: "Middleware is a function that processes requests before the final response is sent.",
        answer: "Middleware is a function that executes between receiving a request and sending a response. It can modify requests, validate data, authenticate users, log information, or handle errors. Middleware plays an important role in Express applications by allowing reusable request-processing logic.\n\n**Example**\n```javascript\napp.use((req, res, next) => {\n   console.log('Request Received');\n   next();\n});\n```",
        category: "MERN Stack",
        tags: ["expressjs", "middleware"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q31",
        question: "Types of Middleware in Express.js?",
        shortAnswer: "The main types are Application-level, Router-level, Error-handling, Built-in, and Third-party middleware.",
        answer: "Express.js supports several types of middleware. Application-level middleware applies to the entire application. Router-level middleware applies to specific routes. Error-handling middleware manages application errors. Built-in middleware such as `express.json()` parses JSON data, while third-party middleware like CORS and Morgan add extra functionality.\n\n**Example**\n`express.json()` is a built-in middleware used to parse JSON request bodies.",
        category: "MERN Stack",
        tags: ["expressjs", "middleware"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q32",
        question: "Difference Between GET and POST Requests?",
        shortAnswer: "GET retrieves data, while POST sends data to create or submit information.",
        answer: "GET is used to retrieve data from the server, while POST is used to send data to the server. GET requests usually pass data through URL parameters and are generally used for fetching information. POST requests send data in the request body and are commonly used for creating new records or submitting forms.\n\n**Example**\nGET `/products`\nPOST `/register`",
        category: "MERN Stack",
        tags: ["api", "http", "rest"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q33",
        question: "Difference Between PUT and PATCH?",
        shortAnswer: "PUT updates the entire resource, whereas PATCH updates only specific fields.",
        answer: "PUT and PATCH are both used for updating resources. PUT replaces the entire resource with new data, while PATCH updates only specific fields. PATCH is more efficient when only a few properties need modification because it avoids sending the entire object.\n\n**Example**\nUpdating only a user's email should use PATCH, while replacing the entire user profile should use PUT.",
        category: "MERN Stack",
        tags: ["api", "http", "rest"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q34",
        question: "What is REST API?",
        shortAnswer: "REST API is a way for clients and servers to communicate using standard HTTP methods.",
        answer: "REST API stands for Representational State Transfer Application Programming Interface. It is an architectural style used for communication between clients and servers using HTTP methods such as GET, POST, PUT, PATCH, and DELETE. REST APIs are stateless, scalable, and widely used in modern web applications.\n\n**Example**\nGET `/users`\nPOST `/users`\nDELETE `/users/1`",
        category: "MERN Stack",
        tags: ["api", "rest"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q35",
        question: "What are HTTP Status Codes?",
        shortAnswer: "HTTP Status Codes are numeric responses that indicate the outcome of an HTTP request.",
        answer: "HTTP Status Codes indicate the result of a client's request. Codes in the 200 range indicate success, 300 range indicate redirection, 400 range indicate client-side errors, and 500 range indicate server-side errors. These codes help clients understand whether a request was successful or if any issue occurred.\n\n**Common Codes**\n* 200 → OK\n* 201 → Created\n* 400 → Bad Request\n* 401 → Unauthorized\n* 403 → Forbidden\n* 404 → Not Found\n* 500 → Internal Server Error\n\n**Example**\nAfter successful login, the server may return 200 OK, while an invalid endpoint returns 404 Not Found.",
        category: "MERN Stack",
        tags: ["http", "api", "status-codes"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q36",
        question: "Difference Between JSON and BSON",
        shortAnswer: "JSON is a text-based data format, while BSON is a binary format used by MongoDB that supports additional data types and faster processing.",
        answer: "JSON (JavaScript Object Notation) is a lightweight text-based format used for data exchange between applications. It is human-readable and commonly used in APIs. BSON (Binary JSON) is a binary-encoded format developed for MongoDB. BSON extends JSON by supporting additional data types such as Date, ObjectId, Binary Data, and Decimal128. BSON is optimized for storage and faster processing inside MongoDB, while JSON is mainly used for data interchange.\n\n**Feature Comparison**\nFeature | JSON | BSON\n--- | --- | ---\nFull Form | JavaScript Object Notation | Binary JSON\nFormat | Text-Based | Binary Format\nHuman Readable | Yes | No\nStorage Size | Smaller | Slightly Larger\nSpeed | Slower Parsing | Faster Parsing\nData Types | Limited | More Data Types\nUsed In | APIs, Web Apps | MongoDB Internally\nSupports Date | No (String) | Yes\nSupports ObjectId | No | Yes\n\n**Example JSON**\n```json\n{\n  \"name\": \"Prince\",\n  \"age\": 22\n}\n```\n\n**Example BSON**\n```json\n{\n  _id: ObjectId(\"68765ab2345\"),\n  name: \"Prince\",\n  age: 22,\n  createdAt: ISODate(\"2026-06-07\")\n}\n```",
        category: "MERN Stack",
        tags: ["json", "bson", "mongodb"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "tech_q37",
        question: "Difference Between SQL and MongoDB",
        shortAnswer: "SQL is a relational database that stores data in tables with a fixed schema, while MongoDB is a NoSQL database that stores data in flexible JSON-like documents.",
        answer: "SQL and MongoDB are both databases, but they store data differently. SQL databases, such as MySQL and PostgreSQL, are relational databases that store data in tables with rows and columns. They use a fixed schema and support complex relationships through joins. MongoDB is a NoSQL database that stores data in flexible JSON-like documents called BSON. It does not require a fixed schema, making it suitable for applications with changing or dynamic data structures. SQL is preferred for structured data and complex transactions, while MongoDB is often chosen for scalability and flexibility.\n\n**Feature Comparison**\nFeature | SQL | MongoDB\n--- | --- | ---\nType | Relational Database | NoSQL Database\nData Storage | Tables (Rows & Columns) | Collections & Documents\nSchema | Fixed Schema | Flexible Schema\nRelationships | Uses Joins | Uses Embedded Documents\nScalability | Vertical Scaling | Horizontal Scaling\nQuery Language | SQL | MongoDB Query Language\nData Format | Structured | JSON/BSON Documents\nPerformance | Better for Complex Queries | Better for Large-Scale Apps\n\n**Terminology Trick**\nSQL | MongoDB\n--- | ---\nTable | Collection\nRow | Document\nColumn | Field\nFixed Schema | Flexible Schema\nJoins | Embedded Documents\n\n**Interview Follow-Up**\n*Why did you choose MongoDB instead of SQL for your project?*\nI chose MongoDB because it provides a flexible schema, integrates well with JavaScript-based MERN applications, and allows faster development when handling dynamic data. Since my project's data structure could evolve over time, MongoDB was a better fit than a traditional relational database.",
        category: "MERN Stack",
        tags: ["sql", "mongodb", "database"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q1",
        question: "What is Cloud Computing?",
        shortAnswer: "Cloud computing is the delivery of IT resources over the internet on a pay-as-you-go basis.",
        answer: "Cloud computing is the delivery of computing resources such as servers, storage, databases, networking, and software over the internet instead of maintaining physical infrastructure. It allows organizations to access resources on demand and pay only for what they use. Cloud computing provides scalability, flexibility, cost efficiency, and high availability, making it a popular choice for modern businesses.\n\n**Example**\nInstead of purchasing and maintaining physical servers, a company can host its application on Azure and pay only for the resources it uses.",
        category: "Cloud Computing",
        tags: ["cloud", "basics"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q2",
        question: "What is Microsoft Azure?",
        shortAnswer: "Azure is Microsoft's cloud platform used to build, deploy, and manage applications and services.",
        answer: "Microsoft Azure is a cloud computing platform provided by Microsoft that offers services such as virtual machines, databases, storage, networking, AI, and analytics. It enables organizations to build, deploy, and manage applications through Microsoft's global network of data centers. Azure supports different cloud models and provides scalable and secure cloud solutions.\n\n**Example**\nA company can host its website, database, and storage services on Azure instead of managing its own infrastructure.",
        category: "Cloud Computing",
        tags: ["azure", "platform"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q3",
        question: "Difference Between IaaS, PaaS, and SaaS",
        shortAnswer: "IaaS provides infrastructure, PaaS provides a development platform, and SaaS provides ready-to-use software.",
        answer: "IaaS, PaaS, and SaaS are cloud service models. IaaS provides infrastructure such as virtual machines and storage, giving users more control over the environment. PaaS provides a platform for developing and deploying applications without managing servers. SaaS delivers ready-to-use software over the internet. As we move from IaaS to SaaS, the cloud provider manages more responsibilities.\n\n**Examples**\n* **IaaS**: Azure Virtual Machine\n* **PaaS**: Azure App Service\n* **SaaS**: Microsoft 365",
        category: "Cloud Computing",
        tags: ["iaas", "paas", "saas"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q4",
        question: "Difference Between Public, Private, and Hybrid Cloud",
        shortAnswer: "Public Cloud is shared, Private Cloud is dedicated to one organization, and Hybrid Cloud combines both.",
        answer: "Public Cloud resources are owned and managed by a cloud provider and shared among multiple customers. Private Cloud is dedicated to a single organization, providing greater control and security. Hybrid Cloud combines both Public and Private Clouds, allowing organizations to balance flexibility, scalability, and security requirements.\n\n**Example**\nA bank may keep sensitive customer data in a Private Cloud while hosting its public website in a Public Cloud, creating a Hybrid Cloud solution.",
        category: "Cloud Computing",
        tags: ["cloud-models", "deployment"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q5",
        question: "What is Azure Virtual Machine?",
        shortAnswer: "Azure Virtual Machine is a cloud-based virtual server that provides complete control over the operating system and applications.",
        answer: "Azure Virtual Machine is an Infrastructure as a Service offering that allows users to create and run virtual servers in the cloud. It provides full control over the operating system, software installation, and configurations. Organizations use Azure VMs to host applications, run development environments, and migrate existing workloads to the cloud.\n\n**Example**\nA company can host a Windows Server or Linux Server on Azure Virtual Machines instead of purchasing physical hardware.",
        category: "Cloud Computing",
        tags: ["azure", "vm", "iaas"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q6",
        question: "What is Azure App Service?",
        shortAnswer: "Azure App Service is a platform used to deploy and host web applications without managing servers.",
        answer: "Azure App Service is a Platform as a Service offering that allows developers to build, deploy, and host web applications without managing infrastructure. Azure handles server maintenance, scaling, security updates, and availability, allowing developers to focus on application development.\n\n**Example**\nA React and Node.js application can be deployed directly to Azure App Service for hosting.",
        category: "Cloud Computing",
        tags: ["azure", "app-service", "paas"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q7",
        question: "What is Azure Resource Group?",
        shortAnswer: "A Resource Group is a logical container that organizes and manages related Azure resources.",
        answer: "An Azure Resource Group is a logical container used to organize and manage related Azure resources. Resources such as virtual machines, databases, storage accounts, and networking components can be grouped together. This makes management, monitoring, access control, and deployment easier.\n\n**Example**\nA web application's virtual machine, database, and storage account can all be placed in the same Resource Group.",
        category: "Cloud Computing",
        tags: ["azure", "resource-group"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q8",
        question: "What is Azure Active Directory (Azure AD)?",
        shortAnswer: "Azure AD is Microsoft's cloud-based identity and access management service.",
        answer: "Azure Active Directory, now known as Microsoft Entra ID, is Microsoft's cloud-based identity and access management service. It helps organizations manage user authentication, authorization, and access control for cloud applications and services. Azure AD supports features such as Single Sign-On, Multi-Factor Authentication, and role-based access control.\n\n**Example**\nEmployees can use a single account to access Microsoft 365, Azure services, and company applications through Azure AD.",
        category: "Cloud Computing",
        tags: ["azure", "active-directory", "identity"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q9",
        question: "What is the Shared Responsibility Model?",
        shortAnswer: "Microsoft secures the cloud infrastructure, while customers are responsible for securing their data, applications, and user access.",
        answer: "The Shared Responsibility Model defines the security responsibilities shared between the cloud provider and the customer. Microsoft is responsible for securing the cloud infrastructure, including physical servers, networking, and data centers. Customers are responsible for securing their applications, data, user access, and configurations. The exact responsibility depends on whether the service is IaaS, PaaS, or SaaS.\n\n**Example**\nIn Azure Virtual Machines, Microsoft secures the physical hardware, but the customer is responsible for operating system updates and application security.",
        category: "Cloud Computing",
        tags: ["security", "shared-responsibility", "cloud"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q10",
        question: "What is Azure Blob Storage?",
        shortAnswer: "Azure Blob Storage is used to store unstructured data such as images, videos, and documents in the cloud.",
        answer: "Azure Blob Storage is a cloud storage service used to store large amounts of unstructured data such as images, videos, documents, backups, and log files. It is highly scalable, secure, and cost-effective. Blob Storage is commonly used when applications need to store files that do not follow a fixed structure.\n\n**Example**\nAn e-commerce application can store product images in Azure Blob Storage.",
        category: "Cloud Computing",
        tags: ["azure", "blob", "storage"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q11",
        question: "Difference Between Blob Storage and File Storage",
        shortAnswer: "Blob Storage stores unstructured data, while File Storage provides shared file access similar to a traditional file system.",
        answer: "Both services are used for storage, but they serve different purposes. Blob Storage is designed for unstructured data such as images, videos, and backups, while File Storage provides shared file access through standard file-sharing protocols. Blob Storage is object-based storage, whereas File Storage behaves like a traditional file system.\n\n**Comparison**\nFeature | Blob Storage | File Storage\n--- | --- | ---\nType | Object Storage | File-Based Storage\nUse Case | Images, Videos, Backups | Shared Files\nStructure | No Folder Structure | Supports File Shares",
        category: "Cloud Computing",
        tags: ["azure", "storage", "blob", "file-storage"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q12",
        question: "What is Azure Virtual Network (VNet)?",
        shortAnswer: "VNet is a private network in Azure that securely connects cloud resources.",
        answer: "Azure Virtual Network, or VNet, is a private network in Azure that allows resources such as virtual machines, databases, and applications to communicate securely with each other, the internet, and on-premises networks. It provides isolation, security, and network management capabilities.\n\n**Example**\nMultiple virtual machines can communicate securely within the same VNet.",
        category: "Cloud Computing",
        tags: ["azure", "networking", "vnet"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q13",
        question: "What is a Subnet?",
        shortAnswer: "A subnet is a smaller section of a Virtual Network used to organize and secure resources.",
        answer: "A subnet is a smaller logical network created within a Virtual Network. It helps organize resources and improve security by separating workloads into different segments. For example, web servers and databases can be placed in separate subnets.\n\n**Example**\nOne subnet for application servers and another for databases.",
        category: "Cloud Computing",
        tags: ["azure", "networking", "subnet"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q14",
        question: "What is Network Security Group (NSG)?",
        shortAnswer: "NSG controls network traffic by applying security rules to Azure resources.",
        answer: "Network Security Group is a security feature in Azure that controls inbound and outbound network traffic using rules. It acts like a virtual firewall by allowing or denying traffic based on source, destination, port number, and protocol.\n\n**Example**\nAllowing HTTP traffic on port 80 while blocking unnecessary ports.",
        category: "Cloud Computing",
        tags: ["azure", "networking", "security", "nsg"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q15",
        question: "What is Azure Load Balancer?",
        shortAnswer: "Azure Load Balancer distributes traffic across multiple servers to improve availability and performance.",
        answer: "Azure Load Balancer distributes incoming traffic across multiple servers or virtual machines. This improves application availability, reliability, and performance. If one server becomes unavailable, traffic is automatically redirected to healthy servers.\n\n**Example**\nA website running on multiple virtual machines can use a Load Balancer to handle user traffic efficiently.",
        category: "Cloud Computing",
        tags: ["azure", "networking", "load-balancer"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q16",
        question: "What is Docker?",
        shortAnswer: "Docker is a platform for creating and running applications inside containers.",
        answer: "Docker is a platform used to create, package, and run applications inside containers. Containers include the application and all required dependencies, ensuring consistent behavior across development, testing, and production environments.\n\n**Example**\nPackaging a Node.js application and deploying it consistently across different systems.",
        category: "Cloud Computing",
        tags: ["docker", "containers"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q17",
        question: "What is Kubernetes?",
        shortAnswer: "Kubernetes automates the deployment and management of containerized applications.",
        answer: "Kubernetes is an open-source container orchestration platform used to automate the deployment, scaling, monitoring, and management of containerized applications. It helps organizations manage large numbers of containers efficiently.\n\n**Example**\nManaging hundreds of Docker containers across multiple servers.",
        category: "Cloud Computing",
        tags: ["kubernetes", "containers", "orchestration"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q18",
        question: "What is Azure Kubernetes Service (AKS)?",
        shortAnswer: "AKS is Azure's managed service for running Kubernetes clusters.",
        answer: "Azure Kubernetes Service, or AKS, is Microsoft's managed Kubernetes service. It simplifies deploying, managing, and scaling containerized applications by handling much of the Kubernetes infrastructure management automatically.\n\n**Example**\nDeploying a containerized web application without manually managing Kubernetes infrastructure.",
        category: "Cloud Computing",
        tags: ["azure", "aks", "kubernetes"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q19",
        question: "What is Container Orchestration?",
        shortAnswer: "Container orchestration automates the deployment and management of containers.",
        answer: "Container orchestration is the automated management of containers, including deployment, scaling, networking, monitoring, and recovery. It ensures that applications remain available and can handle changing workloads efficiently.\n\n**Example**\nKubernetes automatically restarts failed containers and scales applications based on demand.",
        category: "Cloud Computing",
        tags: ["containers", "orchestration"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q20",
        question: "What is Azure Key Vault?",
        shortAnswer: "Azure Key Vault securely stores secrets, passwords, certificates, and encryption keys.",
        answer: "Azure Key Vault is a cloud service used to securely store and manage sensitive information such as passwords, API keys, certificates, and encryption keys. It helps organizations improve security by keeping secrets separate from application code.\n\n**Example**\nStoring a database password securely instead of hardcoding it in the application.",
        category: "Cloud Computing",
        tags: ["azure", "security", "key-vault"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q21",
        question: "What is RBAC?",
        shortAnswer: "RBAC controls access to resources based on user roles and responsibilities.",
        answer: "RBAC stands for Role-Based Access Control. It is used to assign permissions to users based on their roles within an organization. RBAC ensures users have access only to the resources necessary for their responsibilities, improving security and governance.\n\n**Example**\nA developer can access application resources but not billing information.",
        category: "Cloud Computing",
        tags: ["azure", "security", "rbac"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q22",
        question: "What is MFA?",
        shortAnswer: "MFA requires multiple verification methods to improve account security.",
        answer: "MFA stands for Multi-Factor Authentication. It enhances security by requiring users to provide multiple forms of verification, such as a password and a one-time OTP. Even if a password is compromised, unauthorized access becomes much more difficult.\n\n**Example**\nEntering a password and then verifying through a mobile OTP.",
        category: "Cloud Computing",
        tags: ["security", "mfa", "identity"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q23",
        question: "What is VPN Gateway?",
        shortAnswer: "VPN Gateway creates a secure encrypted connection between on-premises networks and Azure.",
        answer: "Azure VPN Gateway enables secure communication between an on-premises network and Azure through encrypted connections over the internet. It allows organizations to extend their private networks into the cloud securely.\n\n**Example**\nA company's office network securely accessing Azure-hosted applications.",
        category: "Cloud Computing",
        tags: ["azure", "networking", "vpn"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q24",
        question: "Difference Between Docker and Kubernetes",
        shortAnswer: "Docker creates containers, while Kubernetes manages and scales containers.",
        answer: "Docker and Kubernetes work together but serve different purposes. Docker is used to create and run containers, while Kubernetes is used to manage, scale, and orchestrate those containers across multiple servers. Docker focuses on container creation, whereas Kubernetes focuses on container management and automation.\n\n**Comparison Table**\nFeature | Docker | Kubernetes\n--- | --- | ---\nType | Container Platform | Container Orchestration Platform\nFocus | Creates Containers | Manages Containers\nScope | Single Host Focus | Multi-Server Management\nUse Case | Packaging Applications | Deployment & Scaling\n\n**Example**\nDocker packages a Node.js application into a container, while Kubernetes manages multiple Docker containers running across different servers.",
        category: "Cloud Computing",
        tags: ["docker", "kubernetes", "containers"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q25",
        question: "What is Azure Storage?",
        shortAnswer: "Azure Storage is Microsoft's cloud storage service used to store and manage different types of data securely.",
        answer: "Azure Storage is a cloud storage service provided by Microsoft Azure for storing and managing data. It offers highly available, scalable, secure, and durable storage solutions for applications. Azure Storage supports different types of data, including files, images, videos, messages, and databases.",
        category: "Cloud Computing",
        tags: ["azure", "storage"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q26",
        question: "What are the Types of Azure Storage?",
        shortAnswer: "Azure Storage includes Blob, File, Queue, Table, and Disk Storage services.",
        answer: "Azure provides several storage services including Blob Storage, File Storage, Queue Storage, Table Storage, and Disk Storage. Each service is designed for specific use cases such as file sharing, object storage, messaging, and virtual machine storage.",
        category: "Cloud Computing",
        tags: ["azure", "storage", "types"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q27",
        question: "What are the Types of Blobs?",
        shortAnswer: "The three blob types are Block Blob, Append Blob, and Page Blob.",
        answer: "Azure Blob Storage supports three types of blobs: Block Blobs, Append Blobs, and Page Blobs. Block Blobs are used for documents and media files, Append Blobs are optimized for logging, and Page Blobs are used for virtual machine disks.\n\n**Example Use Cases**\n* **Block Blob**: Images, Videos\n* **Append Blob**: Logs\n* **Page Blob**: Virtual Machine Disks",
        category: "Cloud Computing",
        tags: ["azure", "storage", "blob"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q28",
        question: "What is Azure File Storage?",
        shortAnswer: "Azure File Storage provides shared file access through the cloud.",
        answer: "Azure File Storage provides fully managed file shares that can be accessed from multiple systems simultaneously using the SMB protocol. It behaves like a traditional network file share.",
        category: "Cloud Computing",
        tags: ["azure", "storage", "file-storage"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q29",
        question: "What is Queue Storage?",
        shortAnswer: "Queue Storage is used for storing and processing messages between applications.",
        answer: "Queue Storage stores messages that can be processed asynchronously by applications. It helps different components of an application communicate without directly depending on each other.\n\n**Example**\nAn order placed by a customer is added to a queue and processed later.",
        category: "Cloud Computing",
        tags: ["azure", "storage", "queue", "messaging"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q30",
        question: "What is Table Storage?",
        shortAnswer: "Table Storage is a NoSQL service used to store structured data.",
        answer: "Table Storage is a NoSQL key-value storage service used to store large amounts of structured data. It is schema-less and highly scalable.",
        category: "Cloud Computing",
        tags: ["azure", "storage", "table", "nosql"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q31",
        question: "What is Azure Disk Storage?",
        shortAnswer: "Disk Storage is used to store data for Azure Virtual Machines.",
        answer: "Azure Disk Storage provides persistent storage for Azure Virtual Machines. These disks behave like physical hard drives attached to virtual machines.",
        category: "Cloud Computing",
        tags: ["azure", "storage", "disk"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q32",
        question: "What is a Storage Account?",
        shortAnswer: "A Storage Account is a container that holds Azure storage services.",
        answer: "A Storage Account is a container that provides access to Azure Storage services such as Blob Storage, File Storage, Queue Storage, and Table Storage. It serves as the entry point for managing storage resources.",
        category: "Cloud Computing",
        tags: ["azure", "storage", "account"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q33",
        question: "What is Storage Redundancy?",
        shortAnswer: "Storage redundancy creates multiple copies of data for reliability and availability.",
        answer: "Storage redundancy ensures data remains available even if hardware failures occur. Azure automatically creates multiple copies of data based on the selected redundancy option.",
        category: "Cloud Computing",
        tags: ["azure", "storage", "redundancy"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q34",
        question: "What is LRS (Locally Redundant Storage)?",
        shortAnswer: "LRS keeps three copies of data in one data center.",
        answer: "LRS stores three copies of data within a single Azure data center. It protects against hardware failures but not against data center failures.",
        category: "Cloud Computing",
        tags: ["azure", "storage", "redundancy", "lrs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q35",
        question: "What is ZRS (Zone-Redundant Storage)?",
        shortAnswer: "ZRS stores data across multiple zones in the same region.",
        answer: "ZRS stores data across multiple availability zones within the same Azure region. This provides protection against data center failures.",
        category: "Cloud Computing",
        tags: ["azure", "storage", "redundancy", "zrs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q36",
        question: "What is GRS (Geo-Redundant Storage)?",
        shortAnswer: "GRS stores data in two different Azure regions.",
        answer: "GRS replicates data to a secondary Azure region hundreds of miles away. This protects data from regional outages and disasters.",
        category: "Cloud Computing",
        tags: ["azure", "storage", "redundancy", "grs"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q37",
        question: "Difference Between LRS, ZRS, and GRS",
        shortAnswer: "LRS protects within one data center, ZRS across zones, and GRS across regions.",
        answer: "Feature | LRS | ZRS | GRS\n--- | --- | --- | ---\nCopies | 3 | 3+ | 6\nMultiple Zones | No | Yes | Yes\nMultiple Regions | No | No | Yes\nCost | Low | Medium | High\n\n**Summary**\nLRS protects within one data center, ZRS across zones, and GRS across regions.",
        category: "Cloud Computing",
        tags: ["azure", "storage", "redundancy", "comparison"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q38",
        question: "What is Data Replication?",
        shortAnswer: "Data replication creates multiple copies of data for reliability.",
        answer: "Data replication is the process of creating multiple copies of data to improve availability, durability, and disaster recovery capabilities.",
        category: "Cloud Computing",
        tags: ["data", "replication", "storage"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q39",
        question: "What is Hot, Cool, and Archive Storage?",
        shortAnswer: "Hot = frequent access, Cool = occasional access, Archive = long-term storage.",
        answer: "Azure Blob Storage offers access tiers. Hot tier is used for frequently accessed data, Cool tier is used for infrequently accessed data, and Archive tier is used for rarely accessed long-term storage.",
        category: "Cloud Computing",
        tags: ["azure", "storage", "tiers"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q40",
        question: "Difference Between Hot, Cool, and Archive Tier",
        shortAnswer: "Hot is for frequent access, Cool is cheaper storage for occasional access, and Archive is cheapest storage for rare access.",
        answer: "Feature | Hot | Cool | Archive\n--- | --- | --- | ---\nAccess Frequency | Frequent Access | Infrequent Access | Rare Access\nStorage Cost | Highest Storage Cost | Lower Cost | Lowest Cost\nRetrieval Cost | Lowest Retrieval Cost | Moderate Retrieval Cost | Highest Retrieval Cost",
        category: "Cloud Computing",
        tags: ["azure", "storage", "tiers", "comparison"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q41",
        question: "What is Azure Storage Explorer?",
        shortAnswer: "Storage Explorer is a tool used to manage Azure Storage resources visually.",
        answer: "Azure Storage Explorer is a graphical tool used to manage Azure Storage resources. It allows users to upload, download, and manage files, blobs, queues, and tables.",
        category: "Cloud Computing",
        tags: ["azure", "storage", "tools"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q42",
        question: "How is Azure Storage Secured?",
        shortAnswer: "Azure Storage is secured using encryption, RBAC, access keys, and SAS tokens.",
        answer: "Azure Storage can be secured using encryption, access keys, SAS tokens, RBAC, private endpoints, and network security controls. Data is encrypted both at rest and in transit.",
        category: "Cloud Computing",
        tags: ["azure", "storage", "security"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "cloud_q43",
        question: "What is SAS (Shared Access Signature)?",
        shortAnswer: "SAS grants temporary access to Azure Storage resources.",
        answer: "SAS provides temporary and limited access to Azure Storage resources without sharing account keys. It helps control who can access data and for how long.\n\n**Example**\nSharing a file download link that expires after 24 hours.",
        category: "Cloud Computing",
        tags: ["azure", "storage", "security", "sas"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_mern_1",
        question: "Why did you choose Node.js for your project?",
        shortAnswer: "I chose Node.js because it is fast, scalable, supports asynchronous operations, and allows me to use JavaScript throughout the entire application.",
        answer: "I chose Node.js because it allows JavaScript to be used on both the frontend and backend, which simplifies development. Its event-driven and non-blocking architecture makes it efficient for handling multiple requests simultaneously. Node.js is also lightweight, scalable, and has a large ecosystem of packages through npm. Since my project required API development and database communication, Node.js was a suitable choice.",
        category: "Project Questions",
        tags: ["nodejs", "project", "mern"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_mern_2",
        question: "Why use Express.js instead of plain Node.js?",
        shortAnswer: "Express.js simplifies backend development by providing routing, middleware, and API handling features, reducing development time and code complexity.",
        answer: "While Node.js provides the runtime environment, Express.js simplifies backend development by offering built-in features such as routing, middleware support, request handling, and API creation. Without Express, we would need to write more code for these functionalities. Using Express helped me develop REST APIs faster and keep the code organized and maintainable.",
        category: "Project Questions",
        tags: ["express", "nodejs", "project"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_mern_3",
        question: "How does JWT Authentication work?",
        shortAnswer: "After login, the server generates a token that the client sends with future requests. The server verifies the token before allowing access to protected resources.",
        answer: "JWT stands for JSON Web Token. When a user logs in successfully, the server verifies the credentials and generates a token containing user information. This token is sent to the client and stored, usually in local storage or cookies. For future requests, the client sends the token in the Authorization header. The server verifies the token before granting access to protected resources. This enables secure and stateless authentication.\n\n**JWT Flow**\nLogin → Verify User → Generate JWT → Send Token → Store Token → Send Token with Requests → Verify Token → Access Granted",
        category: "Project Questions",
        tags: ["jwt", "authentication", "security"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_mern_4",
        question: "What is CORS?",
        shortAnswer: "CORS is a browser security feature that allows controlled communication between different origins.",
        answer: "CORS stands for Cross-Origin Resource Sharing. It is a security mechanism implemented by browsers that controls whether a web application can access resources from a different domain, protocol, or port. In MERN projects, the React frontend and Node.js backend often run on different ports, so CORS is used to allow communication between them securely.\n\n**Example**\nReact running on `localhost:5173` accessing a backend running on `localhost:5000` requires CORS configuration.",
        category: "Project Questions",
        tags: ["cors", "security", "mern"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_mern_5",
        question: "How do you secure REST APIs?",
        shortAnswer: "I secure REST APIs using JWT authentication, input validation, password hashing, environment variables, and authorization middleware.",
        answer: "REST APIs can be secured using multiple techniques. In my project, I used JWT authentication to protect private routes. I also validated user inputs to prevent invalid data, stored sensitive information such as secret keys in environment variables, hashed passwords before storing them, and restricted unauthorized access using middleware. HTTPS should also be used in production environments to encrypt data transmission.\n\n**Example**\nOnly authenticated users with valid JWT tokens can access protected routes like profile updates.",
        category: "Project Questions",
        tags: ["security", "rest-api", "project"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_mern_6",
        question: "Explain the Flow of a Request from React → Node.js → MongoDB",
        shortAnswer: "React sends a request to Express, Express processes it and communicates with MongoDB, then the response is returned to React and displayed to the user.",
        answer: "In my MERN application, the user interacts with the React frontend. When an action is performed, such as login or form submission, React sends an HTTP request to the Node.js/Express backend through an API. The backend processes the request, validates the data, and interacts with MongoDB using Mongoose. MongoDB returns the required data, which is then sent back through Express to React. Finally, React updates the user interface with the received response.\n\n**Flow Diagram**\nUser ↓\nReact Frontend ↓\nAPI Request ↓\nNode.js + Express ↓\nMongoDB ↓\nResponse ↓\nReact UI Update",
        category: "Project Questions",
        tags: ["mern", "architecture", "flow"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_mern_7",
        question: "What Middleware Did You Use in Your Project?",
        shortAnswer: "I used express.json(), CORS middleware, JWT authentication middleware, and error-handling middleware to manage requests and secure APIs.",
        answer: "In my project, I used several middleware functions. I used `express.json()` to parse incoming JSON data, CORS middleware to allow frontend-backend communication, JWT authentication middleware to protect private routes, and error-handling middleware to manage exceptions gracefully. Middleware helped keep the code modular, reusable, and organized.\n\n**Example**\n```javascript\napp.use(express.json());\napp.use(cors());\napp.use(authMiddleware);\n```",
        category: "Project Questions",
        tags: ["middleware", "express", "project"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "proj_mern_8",
        question: "TCS Project Follow-Ups: Token Storage, DB Choices, and Cloudinary",
        shortAnswer: "Common project-related follow-up questions asked in TCS technical interviews.",
        answer: "**Where did you store the JWT token?**\nIn my project, I stored the JWT token in local storage after successful login and included it in the Authorization header for protected API requests.\n\n**Why MongoDB instead of MySQL?**\nMongoDB provides a flexible schema, stores data in JSON-like documents, and integrates well with JavaScript-based applications, making it suitable for MERN projects.\n\n**What is Mongoose?**\nMongoose is an ODM (Object Data Modeling) library for MongoDB that provides schema validation, query building, and easier database management in Node.js applications.\n\n**What happens when a JWT token expires?**\nThe server rejects the request, and the user must log in again or use a refresh token mechanism if implemented.\n\n**Why did you use Cloudinary?**\nI used Cloudinary to store and manage images efficiently instead of storing image files directly on the server, which improves scalability and performance.",
        category: "Project Questions",
        tags: ["tcs", "project-followup", "mongodb", "jwt", "cloudinary"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    },
    {
        id: "hr_certifications",
        question: "You have completed several certifications. What motivates you to pursue new certifications, and what is your approach?",
        shortAnswer: "I am motivated by continuous learning and skill development. Before starting a certification, I identify a relevant skill, create a learning plan, complete hands-on practice, and apply the knowledge in projects to strengthen my understanding.",
        answer: "My main motivation for pursuing certifications is continuous learning and staying updated with industry trends. Technology evolves rapidly, and certifications help me gain structured knowledge in new areas. Before starting a certification, I first identify a skill that is relevant to my career goals or projects. Then, I create a learning plan, complete the course modules, practice hands-on exercises, and apply the concepts in small projects whenever possible. For me, certifications are not just about earning certificates but about improving my practical knowledge and skills.\n\n**If Interviewer Asks: Why So Many Certifications?**\nI believe certifications complement academic learning by exposing me to industry-relevant technologies and best practices. Each certification helped me learn something new, whether it was web development, cloud concepts, or problem-solving. My goal is to continuously improve my skills and stay prepared for real-world challenges.",
        category: "HR Interview Questions",
        tags: ["hr", "certifications", "learning", "motivation"],
        isFavorite: false,
        lastUpdated: new Date().toISOString()
    }
];

// Initialize the application
function init() {
    // Load theme
    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    body.className = savedTheme;
    updateThemeIcon();

    // Load data
    loadQuestions();

    // Setup event listeners
    setupEventListeners();

    // Render questions
    renderQuestions();
}

// Load questions from local storage or use preloaded
function loadQuestions() {
    const savedQuestions = localStorage.getItem('interviewQuestions');
    if (savedQuestions) {
        questions = JSON.parse(savedQuestions);
        
        // MIGRATION: Add short answers to existing questions and merge missing ones
        let migrated = false;
        const existingIds = new Set(questions.map(q => q.id));

        questions.forEach(q => {
            const preloadMatch = preloadedData.find(p => p.id === q.id);
            if (preloadMatch) {
                if (q.shortAnswer === undefined) {
                    q.shortAnswer = preloadMatch.shortAnswer;
                    migrated = true;
                }
                // Migrate categories if updated in preloadedData
                if (q.category !== preloadMatch.category) {
                    q.category = preloadMatch.category;
                    migrated = true;
                }
            }
        });
        
        // Add new preloaded questions that are not in existing data
        preloadedData.forEach(p => {
            if (!existingIds.has(p.id)) {
                questions.push(p);
                migrated = true;
            }
        });
        
        if (questions.length === 0) {
            questions = [...preloadedData];
            migrated = true;
        }
        
        if (migrated) saveQuestions();
    } else {
        questions = [...preloadedData];
        saveQuestions();
    }
    updateStats();
}

// Save questions to local storage
function saveQuestions() {
    localStorage.setItem('interviewQuestions', JSON.stringify(questions));
    updateStats();
}

// Event Listeners setup
function setupEventListeners() {
    // Theme toggle
    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        body.className = isDark ? 'dark-mode' : 'light-mode';
        localStorage.setItem('theme', body.className);
        updateThemeIcon();
    });

    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });

    // Search
    searchInput.addEventListener('input', () => {
        renderQuestions();
    });

    // Category filter in header
    categoryFilter.addEventListener('change', (e) => {
        currentCategory = e.target.value;
        updateSidebarActive();
        renderQuestions();
    });

    // Sidebar navigation
    sidebarMenu.addEventListener('click', (e) => {
        const li = e.target.closest('li[data-category]');
        if (li) {
            currentCategory = li.dataset.category;
            categoryFilter.value = currentCategory === 'Favorites' ? 'All' : currentCategory;
            
            // Update active class
            document.querySelectorAll('#sidebarMenu li').forEach(el => el.classList.remove('active'));
            li.classList.add('active');
            
            // Close mobile menu
            sidebar.classList.remove('active');
            
            renderQuestions();
        }
    });

    // Modal events
    addQuestionBtn.addEventListener('click', () => openModal());
    closeModalBtn.addEventListener('click', closeModal);
    cancelModalBtn.addEventListener('click', closeModal);
    
    // Close modal when clicking outside
    questionModal.addEventListener('click', (e) => {
        if (e.target === questionModal) closeModal();
    });

    // Form submit
    questionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        saveQuestion();
    });

    // Delete modal events
    cancelDeleteBtn.addEventListener('click', closeDeleteModal);
    confirmDeleteBtn.addEventListener('click', confirmDelete);

    // Export/Import
    exportBtn.addEventListener('click', exportData);
    importBtn.addEventListener('click', () => importFileInput.click());
    importFileInput.addEventListener('change', importData);
}

// Render questions based on current filters
function renderQuestions() {
    const searchTerm = searchInput.value.toLowerCase();
    
    const filteredQuestions = questions.filter(q => {
        // Filter by category
        const matchCategory = currentCategory === 'All' || 
                             (currentCategory === 'Favorites' && q.isFavorite) || 
                             q.category === currentCategory;
        
        // Filter by search
        const matchSearch = q.question.toLowerCase().includes(searchTerm) || 
                            (q.shortAnswer && q.shortAnswer.toLowerCase().includes(searchTerm)) ||
                            q.answer.toLowerCase().includes(searchTerm) || 
                            (q.tags && q.tags.some(t => t.toLowerCase().includes(searchTerm))) ||
                            q.category.toLowerCase().includes(searchTerm);
        
        return matchCategory && matchSearch;
    });

    // Sort by last updated (newest first)
    filteredQuestions.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));

    // Render HTML
    if (filteredQuestions.length === 0) {
        questionsContainer.innerHTML = '';
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
        questionsContainer.innerHTML = filteredQuestions.map(createQuestionCard).join('');
        
        // Attach event listeners to newly created cards
        attachCardListeners();
    }
}

// Create HTML for a single question card
function createQuestionCard(q) {
    const tagsHtml = q.tags && q.tags.length > 0 
        ? `<div class="tags-container">${q.tags.map(tag => `<span class="tag">#${tag.trim()}</span>`).join('')}</div>`
        : '';
        
    const dateStr = new Date(q.lastUpdated).toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric'
    });

    const shortAnswerHtml = q.shortAnswer 
        ? `<div class="answer-section">
               <h4>Short Version</h4>
               <div class="short-answer-text">${escapeHtml(q.shortAnswer)}</div>
           </div>` 
        : '';

    return `
        <div class="question-card" data-id="${q.id}">
            <div class="card-header">
                <div class="question-title-wrapper">
                    <span class="card-category">${q.category}</span>
                    <h3 class="question-text">${q.question}</h3>
                    ${tagsHtml}
                </div>
                <div class="card-actions">
                    <button class="card-btn favorite-btn ${q.isFavorite ? 'active' : ''}" title="Toggle Favorite">
                        <i class="${q.isFavorite ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    <button class="card-btn copy-btn" title="Copy Answer">
                        <i class="far fa-copy"></i>
                    </button>
                    <button class="card-btn edit-btn" title="Edit Question">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="card-btn delete-btn" title="Delete Question">
                        <i class="fas fa-trash"></i>
                    </button>
                    <button class="card-btn expand-btn" title="Expand/Collapse">
                        <i class="fas fa-chevron-down expand-icon"></i>
                    </button>
                </div>
            </div>
            <div class="card-body">
                <!-- View Mode -->
                <div class="view-mode">
                    ${shortAnswerHtml}
                    <div class="answer-section">
                        <h4>Detailed Version</h4>
                        <div class="answer-text">${escapeHtml(q.answer)}</div>
                    </div>
                </div>
                <!-- Editor Mode -->
                <div class="editor-mode">
                    <label style="font-size:0.8rem; font-weight:600; margin-bottom:0.25rem; display:block;">Short Answer</label>
                    <textarea class="editor-textarea short-editor" rows="3" style="margin-bottom:1rem;">${escapeHtml(q.shortAnswer || '')}</textarea>
                    <label style="font-size:0.8rem; font-weight:600; margin-bottom:0.25rem; display:block;">Detailed Answer</label>
                    <textarea class="editor-textarea detailed-editor" rows="8">${escapeHtml(q.answer)}</textarea>
                    <div class="editor-actions">
                        <button class="btn btn-secondary cancel-edit-btn">Cancel</button>
                        <button class="btn btn-primary save-edit-btn">Save Changes</button>
                    </div>
                </div>
                <div class="card-footer">
                    <span class="last-updated"><i class="far fa-clock"></i> Updated: ${dateStr}</span>
                    <button class="card-btn print-btn" title="Print Card"><i class="fas fa-print"></i> Print</button>
                </div>
            </div>
        </div>
    `;
}

// Attach event listeners to card buttons
function attachCardListeners() {
    const cards = document.querySelectorAll('.question-card');
    
    cards.forEach(card => {
        const id = card.dataset.id;
        const header = card.querySelector('.card-header');
        const expandBtn = card.querySelector('.expand-btn');
        const favoriteBtn = card.querySelector('.favorite-btn');
        const copyBtn = card.querySelector('.copy-btn');
        const editBtn = card.querySelector('.edit-btn');
        const deleteBtn = card.querySelector('.delete-btn');
        const printBtn = card.querySelector('.print-btn');
        const cancelEditBtn = card.querySelector('.cancel-edit-btn');
        const saveEditBtn = card.querySelector('.save-edit-btn');

        // Expand/Collapse
        const toggleExpand = (e) => {
            // Prevent expanding when clicking action buttons
            if (e.target.closest('.card-actions') && !e.target.closest('.expand-btn')) return;
            card.classList.toggle('expanded');
        };
        header.addEventListener('click', toggleExpand);

        // Favorite
        favoriteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(id);
        });

        // Copy
        copyBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            copyAnswer(id);
        });

        // Edit Mode Toggle
        editBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openModal(id);
        });

        cancelEditBtn.addEventListener('click', () => {
            card.classList.remove('editing');
        });

        saveEditBtn.addEventListener('click', () => {
            const newShortAnswer = card.querySelector('.short-editor').value;
            const newAnswer = card.querySelector('.detailed-editor').value;
            inlineSaveAnswer(id, newShortAnswer, newAnswer);
        });

        // Delete
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openDeleteModal(id);
        });

        // Print
        printBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            printCard(id);
        });
    });
}

// Question Actions
function toggleFavorite(id) {
    const question = questions.find(q => q.id === id);
    if (question) {
        question.isFavorite = !question.isFavorite;
        saveQuestions();
        renderQuestions();
        showNotification(question.isFavorite ? 'Added to favorites' : 'Removed from favorites');
    }
}

function copyAnswer(id) {
    const question = questions.find(q => q.id === id);
    if (question) {
        let copyText = '';
        if (question.shortAnswer) copyText += 'Short Answer:\n' + question.shortAnswer + '\n\n';
        copyText += 'Detailed Answer:\n' + question.answer;
        
        navigator.clipboard.writeText(copyText).then(() => {
            showNotification('Answer copied to clipboard!');
        }).catch(err => {
            console.error('Failed to copy: ', err);
            alert('Failed to copy text.');
        });
    }
}

function inlineSaveAnswer(id, newShortAnswer, newAnswer) {
    const question = questions.find(q => q.id === id);
    if (question) {
        question.shortAnswer = newShortAnswer;
        question.answer = newAnswer;
        question.lastUpdated = new Date().toISOString();
        saveQuestions();
        renderQuestions();
        showNotification('Answer updated successfully!');
    }
}

// Modal Functions
function openModal(id = null) {
    questionForm.reset();
    
    if (id) {
        // Edit mode
        modalTitle.textContent = 'Edit Question';
        const q = questions.find(q => q.id === id);
        if (q) {
            questionIdInput.value = q.id;
            questionTextInput.value = q.question;
            questionCategoryInput.value = q.category;
            questionTagsInput.value = q.tags ? q.tags.join(', ') : '';
            questionShortAnswerInput.value = q.shortAnswer || '';
            questionAnswerInput.value = q.answer;
        }
    } else {
        // Add mode
        modalTitle.textContent = 'Add New Question';
        questionIdInput.value = '';
        if (currentCategory !== 'All' && currentCategory !== 'Favorites') {
            questionCategoryInput.value = currentCategory;
        }
    }
    
    questionModal.classList.add('active');
}

function closeModal() {
    questionModal.classList.remove('active');
}

function saveQuestion() {
    const id = questionIdInput.value;
    const newQuestion = {
        question: questionTextInput.value.trim(),
        shortAnswer: questionShortAnswerInput.value.trim(),
        answer: questionAnswerInput.value.trim(),
        category: questionCategoryInput.value,
        tags: questionTagsInput.value.split(',').map(t => t.trim()).filter(t => t),
        lastUpdated: new Date().toISOString()
    };

    if (id) {
        // Update existing
        const index = questions.findIndex(q => q.id === id);
        if (index !== -1) {
            questions[index] = { ...questions[index], ...newQuestion };
            showNotification('Question updated successfully!');
        }
    } else {
        // Add new
        newQuestion.id = 'q_' + Date.now();
        newQuestion.isFavorite = false;
        questions.push(newQuestion);
        showNotification('New question added successfully!');
    }

    saveQuestions();
    renderQuestions();
    closeModal();
}

// Delete Modal Functions
function openDeleteModal(id) {
    questionToDelete = id;
    deleteModal.classList.add('active');
}

function closeDeleteModal() {
    questionToDelete = null;
    deleteModal.classList.remove('active');
}

function confirmDelete() {
    if (questionToDelete) {
        questions = questions.filter(q => q.id !== questionToDelete);
        saveQuestions();
        renderQuestions();
        showNotification('Question deleted.');
        closeDeleteModal();
    }
}

// Export/Import
function exportData() {
    const dataStr = JSON.stringify(questions, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `interview_questions_${new Date().toISOString().slice(0,10)}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showNotification('Data exported successfully!');
}

function importData(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedData = JSON.parse(e.target.result);
            if (Array.isArray(importedData)) {
                // Ensure all imported items have required fields
                const validData = importedData.map(item => ({
                    id: item.id || 'q_' + Math.random().toString(36).substr(2, 9),
                    question: item.question || 'Untitled Question',
                    shortAnswer: item.shortAnswer || '',
                    answer: item.answer || '',
                    category: item.category || 'Other',
                    tags: item.tags || [],
                    isFavorite: !!item.isFavorite,
                    lastUpdated: item.lastUpdated || new Date().toISOString()
                }));
                
                // Merge with existing or replace (here we merge and avoid duplicate IDs)
                const existingIds = new Set(questions.map(q => q.id));
                const newQuestions = validData.filter(q => !existingIds.has(q.id));
                
                questions = [...questions, ...newQuestions];
                saveQuestions();
                renderQuestions();
                showNotification(`Imported ${newQuestions.length} new questions!`);
            } else {
                alert('Invalid file format. Must be an array of questions.');
            }
        } catch (err) {
            console.error('Import error:', err);
            alert('Failed to parse JSON file.');
        }
        importFileInput.value = ''; // Reset input
    };
    reader.readAsText(file);
}

// Print functionality
function printCard(id) {
    const q = questions.find(q => q.id === id);
    if (!q) return;

    const shortHtml = q.shortAnswer ? `<h3>Short Version</h3><div class="answer">${escapeHtml(q.shortAnswer)}</div>` : '';
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
        <head>
            <title>Interview Answer Hub - Print</title>
            <style>
                body { font-family: 'Inter', Arial, sans-serif; padding: 40px; color: #333; line-height: 1.6; }
                h1 { color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 10px; margin-bottom: 20px; }
                h3 { color: #4361ee; margin-top: 20px; font-size: 14px; text-transform: uppercase; }
                .category { display: inline-block; background: #eee; padding: 5px 10px; border-radius: 15px; font-size: 12px; margin-bottom: 20px; font-weight: bold; }
                .answer { white-space: pre-wrap; margin-top: 10px; font-size: 16px; }
                .footer { margin-top: 50px; font-size: 12px; color: #7f8c8d; text-align: center; border-top: 1px solid #eee; padding-top: 20px; }
            </style>
        </head>
        <body>
            <div class="category">${escapeHtml(q.category)}</div>
            <h1>${escapeHtml(q.question)}</h1>
            ${shortHtml}
            <h3>Detailed Version</h3>
            <div class="answer">${escapeHtml(q.answer)}</div>
            <div class="footer">Printed from Interview Answer Hub</div>
            <script>
                window.onload = function() { window.print(); }
            </script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// Helper Functions
function updateStats() {
    totalQuestionsCount.textContent = questions.length;
    favoritesCount.textContent = questions.filter(q => q.isFavorite).length;
    
    // Count unique categories used
    const categories = new Set(questions.map(q => q.category));
    categoriesCount.textContent = categories.size;

    // Recently updated (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    recentUpdateCount.textContent = questions.filter(q => new Date(q.lastUpdated) >= sevenDaysAgo).length;
}

function updateThemeIcon() {
    const isDark = body.classList.contains('dark-mode');
    themeToggleBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

function updateSidebarActive() {
    document.querySelectorAll('#sidebarMenu li').forEach(li => {
        li.classList.remove('active');
        if (li.dataset.category === currentCategory) {
            li.classList.add('active');
        }
    });
}

function showNotification(message) {
    // Remove existing notification if any
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notif = document.createElement('div');
    notif.className = 'notification';
    notif.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    
    document.body.appendChild(notif);
    
    // Trigger animation
    setTimeout(() => notif.classList.add('show'), 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notif.classList.remove('show');
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}

function escapeHtml(unsafe) {
    return (unsafe || '').toString()
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
}

// Run app
document.addEventListener('DOMContentLoaded', init);
