// [الاسم, المجال, المكان, ملف اللوجو]
const companies = [
    ["Microsoft", "Software", "Cairo", "microsoft.png"],
    ["Google", "Technology", "Remote", "google.png"],
    ["Amazon", "E-commerce", "Cairo", "amazon.png"],
    ["Oracle", "Software", "Cairo", "oracle.png"],
    ["Adobe", "Software", "Remote", "adobe.png"],
    ["IBM", "Technology", "Cairo", "ibm.png"],
    ["Meta", "Technology", "Remote", "meta.png"],
    ["Vodafone", "Telecom", "Giza", "Vodafone.png"],
    ["Valeo", "Automotive", "Giza", "Valeo.png"],
    ["PwC", "Consulting", "Cairo", "PwC.png"],
    ["Accenture", "Consulting", "Remote", "Accenture.png"]
];

// [العنوان, الشركة, اختصار, التخصص, المهارات, المكان, النوع, المدة بالشهور, Match]
const jobs = [
    ["Cyber Security Intern", "Microsoft", "MS", "Cyber Security", "Networking, Security", "Cairo", "Hybrid", 6, 77],
    ["Software Engineer Intern", "Microsoft", "MS", "Backend", "C#, .NET, SQL", "Cairo", "Hybrid", 3, 88],
    ["Azure Cloud Intern", "Microsoft", "MS", "Cloud", "Azure, Linux, DevOps", "Cairo", "On-site", 4, 81],
    ["Data Science Intern", "Microsoft", "MS", "Data Analysis", "Python, SQL, Statistics", "Remote", "Remote", 3, 79],
    ["Product Design Intern", "Microsoft", "MS", "UI/UX Design", "Figma, UX Research", "Cairo", "Hybrid", 2, 74],

    ["Mobile Developer Intern", "Google", "GO", "Mobile", "Flutter, Dart, Firebase", "Remote", "Remote", 3, 76],
    ["Web Developer Intern", "Google", "GO", "Frontend", "HTML, CSS, TypeScript", "Remote", "Remote", 3, 89],
    ["Machine Learning Intern", "Google", "GO", "AI", "Python, TensorFlow", "Remote", "Remote", 6, 83],
    ["UX Research Intern", "Google", "GO", "UI/UX Design", "User Testing, Surveys", "Remote", "Remote", 3, 71],
    ["Cloud Engineer Intern", "Google", "GO", "Cloud", "GCP, Docker, Linux", "Remote", "Remote", 4, 80],

    ["Cloud Support Intern", "Amazon", "AM", "Cloud", "AWS, Linux, Networking", "Cairo", "On-site", 3, 79],
    ["Software Development Intern", "Amazon", "AM", "Backend", "Java, Data Structures", "Cairo", "Hybrid", 6, 86],
    ["Business Analyst Intern", "Amazon", "AM", "Data Analysis", "Excel, SQL, Tableau", "Cairo", "On-site", 3, 78],
    ["E-commerce Marketing Intern", "Amazon", "AM", "Marketing", "SEO, Ads, Content", "Cairo", "Hybrid", 2, 72],
    ["QA Engineer Intern", "Amazon", "AM", "QA Testing", "Selenium, Java", "Remote", "Remote", 3, 70],

    ["Cloud Intern", "Oracle", "OR", "Cloud", "Cloud, Linux, DevOps", "Remote", "Remote", 4, 78],
    ["Database Intern", "Oracle", "OR", "Backend", "SQL, PL/SQL", "Cairo", "On-site", 3, 84],
    ["Java Developer Intern", "Oracle", "OR", "Backend", "Java, Spring, REST", "Cairo", "Hybrid", 3, 82],
    ["Technical Support Intern", "Oracle", "OR", "Cloud", "Troubleshooting, Linux", "Cairo", "On-site", 2, 69],
    ["ERP Consultant Intern", "Oracle", "OR", "Consulting", "ERP, Communication", "Cairo", "Hybrid", 3, 73],

    ["Graphic Design Intern", "Adobe", "AD", "UI/UX Design", "Photoshop, Illustrator", "Remote", "Remote", 3, 75],
    ["UI Design Intern", "Adobe", "AD", "UI/UX Design", "Figma, Adobe XD", "Remote", "Remote", 3, 87],
    ["Frontend Intern", "Adobe", "AD", "Frontend", "JavaScript, React, CSS", "Remote", "Remote", 4, 81],
    ["Video Editing Intern", "Adobe", "AD", "Marketing", "Premiere Pro, After Effects", "Remote", "Remote", 2, 68],
    ["Product Testing Intern", "Adobe", "AD", "QA Testing", "Test Cases, Bug Reports", "Remote", "Remote", 3, 71],

    ["AI Engineer Intern", "IBM", "IBM", "AI", "Python, Machine Learning", "Cairo", "On-site", 3, 80],
    ["Data Engineer Intern", "IBM", "IBM", "Data Analysis", "Python, SQL, ETL", "Cairo", "Hybrid", 4, 83],
    ["DevOps Intern", "IBM", "IBM", "Cloud", "Docker, Kubernetes, Git", "Cairo", "Hybrid", 3, 76],
    ["Security Analyst Intern", "IBM", "IBM", "Cyber Security", "SIEM, Networking", "Cairo", "On-site", 6, 74],
    ["IT Consulting Intern", "IBM", "IBM", "Consulting", "Analysis, Presentation", "Remote", "Remote", 3, 70],

    ["Social Media Intern", "Meta", "ME", "Marketing", "Content, Analytics", "Remote", "Remote", 3, 73],
    ["React Intern", "Meta", "ME", "Frontend", "React, JavaScript", "Remote", "Remote", 3, 90],
    ["AI Research Intern", "Meta", "ME", "AI", "Python, PyTorch", "Remote", "Remote", 6, 82],
    ["Android Developer Intern", "Meta", "ME", "Mobile", "Kotlin, Android", "Remote", "Remote", 4, 77],
    ["Data Analytics Intern", "Meta", "ME", "Data Analysis", "SQL, Python, Dashboards", "Remote", "Remote", 3, 79],

    ["Digital Marketing Intern", "Vodafone", "VF", "Marketing", "SEO, Content, Social Media", "Giza", "Hybrid", 2, 74],
    ["Network Engineer Intern", "Vodafone", "VF", "Cyber Security", "Networking, CCNA", "Giza", "On-site", 3, 81],
    ["Customer Experience Intern", "Vodafone", "VF", "Consulting", "Communication, CRM", "Giza", "Hybrid", 2, 70],
    ["Mobile App Intern", "Vodafone", "VF", "Mobile", "Flutter, APIs", "Giza", "Hybrid", 3, 78],
    ["Business Intelligence Intern", "Vodafone", "VF", "Data Analysis", "Power BI, SQL, Excel", "Giza", "On-site", 3, 76],

    ["QA Testing Intern", "Valeo", "VL", "QA Testing", "Manual Testing, Selenium", "Giza", "On-site", 3, 72],
    ["Embedded Software Intern", "Valeo", "VL", "Embedded Systems", "C, Microcontrollers", "Giza", "On-site", 6, 85],
    ["C++ Developer Intern", "Valeo", "VL", "Backend", "C++, OOP, Git", "Giza", "Hybrid", 3, 80],
    ["Computer Vision Intern", "Valeo", "VL", "AI", "Python, OpenCV", "Giza", "Hybrid", 4, 79],
    ["Hardware Intern", "Valeo", "VL", "Embedded Systems", "Electronics, PCB Design", "Giza", "On-site", 3, 68],

    ["Data Analyst Intern", "PwC", "PwC", "Data Analysis", "Excel, SQL, Power BI", "Cairo", "On-site", 4, 85],
    ["Audit Intern", "PwC", "PwC", "Finance", "Accounting, Excel", "Cairo", "On-site", 3, 71],
    ["Tax Intern", "PwC", "PwC", "Finance", "Tax, Research, Excel", "Cairo", "Hybrid", 3, 67],
    ["Cyber Risk Intern", "PwC", "PwC", "Cyber Security", "Risk, Security", "Cairo", "Hybrid", 4, 76],
    ["Management Consulting Intern", "PwC", "PwC", "Consulting", "Analytics, Presentation", "Cairo", "Hybrid", 3, 80],

    ["Consulting Intern", "Accenture", "AC", "Consulting", "Analytics, Communication", "Remote", "Hybrid", 3, 82],
    ["Salesforce Intern", "Accenture", "AC", "Cloud", "Salesforce, CRM", "Remote", "Remote", 3, 75],
    ["Full Stack Intern", "Accenture", "AC", "Backend", "Node.js, React, MongoDB", "Remote", "Remote", 6, 86],
    ["Project Management Intern", "Accenture", "AC", "Consulting", "Agile, Scrum, Jira", "Remote", "Remote", 3, 73],
    ["Automation Testing Intern", "Accenture", "AC", "QA Testing", "Selenium, Python", "Remote", "Remote", 3, 77],

    ["Frontend Developer Intern", "Amazon", "AM", "Frontend", "HTML, CSS, JavaScript, React", "Cairo", "Hybrid", 3, 92],
    ["Backend Intern", "Oracle", "OR", "Backend", "Node.js, Express, MongoDB", "Cairo", "Hybrid", 3, 84],
    ["UI/UX Intern", "Microsoft", "MS", "UI/UX Design", "Figma, Prototyping", "Cairo", "On-site", 2, 78],
    ["Flutter Intern", "Vodafone", "VF", "Mobile", "Flutter, Dart", "Giza", "Hybrid", 3, 81],
    ["Software Testing Intern", "IBM", "IBM", "QA Testing", "Manual Testing, Jira", "Cairo", "On-site", 3, 72],
    ["React Developer Intern", "Valeo", "VL", "Frontend", "HTML, CSS, React", "Giza", "Hybrid", 3, 80],
    ["Backend Developer Intern", "Accenture", "AC", "Backend", "Java, Python, SQL, Node.js", "Remote", "Remote", 3, 92],
    ["UI/UX Design Intern", "Adobe", "AD", "UI/UX Design", "Figma, UX, Prototyping", "Remote", "Remote", 3, 92]
];

jobs.sort((a, b) => b[8] - a[8]);// القلب يبقى أحمر لما تدوسي عليه
document.addEventListener("click", event => {
    if (event.target.classList.contains("favorite")) {
        event.target.style.color = event.target.textContent === "♥" ? "red" : "";
    }
});