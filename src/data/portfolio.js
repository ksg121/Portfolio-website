export const profile = {
  name: 'Kumar Shivam',
  title: 'Full Stack Developer · AI/ML Enthusiast',
  email: 'kumarshivam87099@gmail.com',
  github: 'https://github.com/ksg121',
  linkedin: 'https://www.linkedin.com/in/kumar-shivam-6a32492a5',
  resume: 'Kumar_Shivam_resume.pdf',
  portrait: 'shivamgandhi.jpg'
};

export const skills = [
  { name: 'Frontend development', description: 'Interfaces and client-side interactions.', items: ['HTML5', 'CSS3', 'JavaScript', 'React'] },
  { name: 'Backend development', description: 'APIs and application workflows.', items: ['Python', 'FastAPI', 'Flask', 'PHP', 'REST APIs'] },
  { name: 'Programming', description: 'Languages from coursework and projects.', items: ['Python', 'JavaScript', 'Java', 'C'] },
  { name: 'Databases', description: 'Storing and querying application data.', items: ['MySQL', 'PostgreSQL', 'SQL'] },
  { name: 'AI & data', description: 'Analysis, visualization, and prediction.', items: ['pandas', 'scikit-learn', 'Tableau', 'Random Forest'] },
  { name: 'Developer tools', description: 'Version control and API development.', items: ['Git', 'GitHub', 'Postman'] }
];

export const projects = [
  { id: 'nrvsis', title: 'National Respiratory Virus Surveillance Information System', short: 'NRVSIS', type: 'Indev Consultancy · Healthcare', category: ['fullstack', 'backend'], tags: ['Healthcare', 'Surveillance', 'Internship'], description: 'One of two separate healthcare applications I contributed to during my Indev internship for Bhutan’s Royal Centre for Disease Control.', challenge: 'Respiratory virus surveillance requires clear data flows for public health teams.', approach: 'Across both Indev applications, my documented work includes dashboards, case management, sample collection, laboratory workflows, validation, reporting and database queries. My exact contributions to this application are not separately documented.', demo: 'https://rcdc-dev.indevconsultancy.in/NRVSIS/login.php', demoLabel: 'View restricted login', note: 'Login required. Employer source code is private.', art: 'art-health', symbol: '✳' },
  { id: 'vbd', title: 'VBD & Zoonotic Disease Surveillance', short: 'VBD & ZOONOTIC', type: 'Indev Consultancy · Healthcare', category: ['fullstack', 'backend'], tags: ['Healthcare', 'Surveillance', 'Internship'], description: 'A separate disease surveillance application I contributed to during my Indev internship for Bhutan’s Royal Centre for Disease Control.', challenge: 'Vector borne and zoonotic disease surveillance connects case and laboratory information.', approach: 'Across both Indev applications, my documented work includes dashboards, case management, sample collection, laboratory workflows, validation, reporting and database queries. My exact contributions to this application are not separately documented.', demo: 'https://vbd-zoonotic.indevconsultancy.in/login', demoLabel: 'View restricted login', note: 'Login required. Employer source code is private.', art: 'art-vbd', symbol: '✳' },
  { id: 'career', title: 'Career Path Prediction System', short: 'CAREER PATH PREDICTION', type: 'Data & machine learning · 2026', category: ['ai', 'data', 'backend'], tags: ['Python', 'scikit-learn', 'Flask', 'SQL'], description: 'Random Forest based recommendations using skills and academic details, with SQL backed profiles, prediction history and resume analysis.', challenge: 'Students need career suggestions based on their actual skills and academic information.', approach: 'Built a Random Forest recommendation workflow with SQL user profiles, prediction history and resume analysis.', art: 'art-career', symbol: '↗' },
  { id: 'ev', title: 'Electric Vehicle Data Analysis', short: 'EV DATA ANALYSIS', type: 'Data analysis · 2025', category: ['ai', 'data'], tags: ['Python', 'Tableau', 'Data analysis'], description: 'Analyzed EV performance and adoption trends, then built Tableau dashboards to present efficiency and sustainability insights.', challenge: 'Large EV datasets are hard to interpret without clear summaries.', approach: 'Analyzed data in Python and created Tableau dashboards to highlight performance and adoption trends.', art: 'art-ev', symbol: '◎' },
  { id: 'campus', title: 'Campus Scale', short: 'CAMPUS SCALE', type: 'Web development · 2025', category: ['fullstack', 'frontend', 'backend'], tags: ['JavaScript', 'PHP', 'MySQL'], description: 'A deployed college admission portal with a JavaScript frontend, PHP backend and MySQL database.', challenge: 'Applicants need a clear admission portal.', approach: 'Built and deployed a web application connecting the application interface, PHP logic and MySQL data.', image: 'admission website image.png', demo: 'https://campusscale.com/Home/index.html', demoLabel: 'Visit live site' },
  { id: 'qr', title: 'QR Code Generator', short: 'QR CODE GENERATOR', type: 'Frontend development', category: ['frontend'], tags: ['HTML', 'CSS', 'JavaScript'], description: 'A responsive web app that turns text or URLs into downloadable QR code images.', challenge: 'People need a fast way to create scannable codes.', approach: 'Built a responsive browser interface that generates and downloads QR images.', image: 'QR code image.png', demo: 'https://ksg121.github.io/QR-Code-Generator/', demoLabel: 'Try the app', source: 'https://github.com/ksg121/QR-Code-Generator' },
  { id: 'library', title: 'Smart Library Borrowing', short: 'SMART LIBRARY', type: 'Full stack development', category: ['fullstack', 'backend'], tags: ['PHP', 'MySQL', 'JavaScript'], description: 'A student facing system for borrowing books, tracking returns and overdue amounts, and viewing simulated payment history.', challenge: 'Students need to manage borrowed books and returns.', approach: 'Built a PHP and MySQL system with borrowing, return and simulated payment workflows.', art: 'art-library', symbol: '▤', source: 'https://github.com/ksg121/Smart-Library-Borrowing' }
];

export const recognition = [
  { year: '2024', title: '10th place · InnoCodeathon', file: 'INNOCODEATHON 2024 10th position.jpg' },
  { year: '2024', title: 'DSA using C++ certificate', file: 'KUMAR SHIVAM rcpl_page-0001.jpg' },
  { year: '2024', title: 'Smart India Hackathon participation', file: 'shivam_SIH_pages-to-jpg-0001.jpg' },
  { year: '2024', title: 'DSA using Java certificate', file: 'DSA using JAVA_page-0001.jpg' },
  { year: '2025', title: 'DBMS certificates, parts 1 and 2', file: 'DBMS INFOSYS CERTIFICATE PART 1_page-0001.jpg' },
  { year: '2023', title: 'AutoCAD internship certificate', file: '3D design in auto csd.jpg' }
];

export const asset = filename => `${import.meta.env.BASE_URL}${encodeURIComponent(filename)}`;
