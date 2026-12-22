// All site content lives here. Edit this file; you should not need to touch the components.

export const profile = {
  name: 'Shaik Majid Ali',
  title: 'Aspiring Full Stack Java Developer',
  location: 'Hyderabad, India',
  intro:
    'I build responsive web applications and practical software solutions using Java, modern frontend technologies and database systems.',
  email: 'shaikmajidalii@gmail.com',
  github: 'https://github.com/Shaikmajidali',
  githubUser: 'Shaikmajidali',
  linkedin: 'https://www.linkedin.com/in/shaik-majid-ali-56984230b',

  // Set by the build: add public/profile.jpg (or .png) and public/resume.pdf, then rebuild.
  photo: process.env.PHOTO,
  resume: process.env.RESUME,
};

export const about = [
  'I am an aspiring Full Stack Java Developer with a background in computer applications and an interest in building practical, user-friendly software solutions.',
  'I have experience working with frontend technologies, Java-based backend development and database connectivity. Through academic and practical projects, I have developed an understanding of application development, programming logic and database management.',
  'I am continuously improving my development skills and looking forward to contributing to real-world software development projects.',
];

export const skills = [
  { group: 'Frontend', items: ['HTML5', 'CSS3', 'Bootstrap'] },
  { group: 'Backend', items: ['Core Java', 'Java Servlets', 'JSP', 'JDBC'] },
  { group: 'Programming', items: ['Java', 'JavaScript'] },
  { group: 'Database', items: ['Oracle Database'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Apache Tomcat'] },
];

// Add a repository or demo link by filling in `repo` / `demo`. Empty links are never rendered as buttons.
export const projects = [
  {
    art: 'lms',
    // image: put a real screenshot in public/ and write its file name here.
    image: '',
    stat: ['Final Year', 'academic project'],
    name: 'CodeCampus',
    // Slides shown in the project window. Add screenshots here: { src: 'projects/codecampus/index.webp', caption: 'Index page' }
    gallery: [
      { src: 'projects/codecampus/logo.webp', caption: 'CodeCampus logo' },
      { src: 'projects/codecampus/index.webp', caption: 'Index page' },
      { src: 'projects/codecampus/register.webp', caption: 'Registration page' },
      { src: 'projects/codecampus/login.webp', caption: 'Admin login page' },
      { src: 'projects/codecampus/admin.webp', caption: 'Admin dashboard' },
      { src: 'projects/codecampus/student.webp', caption: 'Student dashboard' },
    ],
    
    subtitle: 'Learning Management System',
    label: 'Final-year academic project',
    description: 'A full-stack Learning Management System developed as a final-year academic project.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Java', 'Servlets', 'JSP', 'JDBC', 'Oracle Database', 'Apache Tomcat'],
    features: [
      'Student registration and login',
      'Student dashboard',
      'Separate administrator dashboard',
      'Backend application logic',
      'Database connectivity using JDBC',
    ],
    layers: ['HTML, CSS, JavaScript', 'Servlets and JSP', 'JDBC', 'Oracle Database'],
    award: '',
    repo: 'https://github.com/Shaikmajidali/Full-Stack-Development-Projects/tree/main/com.CodeCampus',
    demo: '',
  },
  {
    art: 'college',
    // image: put a real screenshot in public/ and write its file name here.
    image: '',
    stat: ['1st Prize', 'college level'],
    name: 'College Application',
    subtitle: 'Full-stack web application',
    label: 'Third-year academic project',
    description: 'A full-stack college application developed as a third-year academic project.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Java', 'Oracle Database 21c', 'Apache Tomcat'],
    features: ['Web frontend', 'Java backend logic', 'Oracle Database 21c connectivity'],
    layers: ['HTML, CSS, JavaScript', 'Java on Apache Tomcat', 'Oracle Database 21c'],
    award: 'First Prize',
    repo: '',
    demo: '',
  },
  {
    art: 'shop',
    // image: put a real screenshot in public/ and write its file name here.
    image: '',
    stat: ['1st Prize', 'college level'],
    name: 'E-Commerce Backend Working Model',
    subtitle: 'Java order operations',
    label: 'Second-year academic project',
    description:
      'A Java-based backend working model demonstrating basic e-commerce order operations and database connectivity.',
    tech: ['Core Java', 'Oracle Database', 'Apache Tomcat', 'Eclipse'],
    features: ['Basic e-commerce order operations', 'Database connectivity', 'Order data stored in Oracle Database'],
    layers: ['Order operations', 'Core Java', 'Oracle Database'],
    award: 'First Prize',
    repo: '',
    demo: '',
  },
  {
    art: 'food',
    // image: put a real screenshot in public/ and write its file name here.
    image: '',
    stat: ['2nd Prize', 'college level'],
    name: 'Taste of Hyderabad',
    subtitle: 'Food and cuisine website',
    label: 'First-year academic project',
    description:
      "A website showcasing Hyderabad's food and local cuisine with a simple and user-friendly interface.",
    tech: ['HTML5', 'CSS3', 'Bootstrap'],
    features: ["Showcase of Hyderabad's food", 'Local cuisine content', 'Simple, user-friendly interface'],
    layers: ['HTML5 structure', 'CSS3 styling', 'Bootstrap layout'],
    award: 'Second Prize',
    repo: '',
    demo: '',
  },
];

export const education = [
  { degree: 'Master of Computer Applications (MCA)', place: '', period: 'Currently Pursuing' },
  { degree: 'Bachelor of Computer Applications (BCA)', place: 'AIMS Degree College', period: '2023–2026' },
];

export const achievements = [
  { rank: 'First Prize', title: 'College Application Project', note: 'College-level project award' },
  { rank: 'First Prize', title: 'E-Commerce Backend Working Model', note: 'College-level project award' },
  { rank: 'Second Prize', title: 'Taste of Hyderabad Project', note: 'College-level project award' },
  { rank: 'Completed', title: 'Full-stack Learning Management System', note: 'Final-year project' },
];

// Shown only if the live GitHub request fails (rate limit, offline). Verified December 2026.
export const repoSnapshot = [
  {
    name: 'Web-Development-Practice-Projects',
    description: 'Web development practice projects built with HTML, CSS and JavaScript.',
    html_url: 'https://github.com/Shaikmajidali/Web-Development-Practice-Projects',
  },
  {
    name: 'Shaikmajidali',
    description: 'GitHub profile README.',
    html_url: 'https://github.com/Shaikmajidali/Shaikmajidali',
  },
];

export const nav = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['github', 'GitHub'],
];
