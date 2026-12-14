// All your text and links live here. Edit this file to update the site.
const drive = (id) => `https://drive.google.com/file/d/${id}/view?usp=sharing`

export const profile = {
  name: 'Karna Manasvi',
  firstName: 'Karna',
  lastName: 'Manasvi',
  role: 'Aspiring AI & ML Engineer',
  intro:
    'Hands-on experience in machine learning and full-stack development — committed to building intelligent solutions for real-world challenges.',
  about:
    "I'm Karna Manasvi, a B.Tech student specializing in Artificial Intelligence and Machine Learning at Shri Vishnu Engineering College for Women, Bhimavaram. I enjoy building both sides of a product — from XGBoost models and Streamlit dashboards to full-stack MERN applications with real-time features — and I'm always looking for ways to turn data and code into solutions that matter.",
  photo: '/photo.jpg',
  cv: '/Karna-Manasvi-CV.pdf',
  email: 'karnamanasvi@gmail.com',
  phone: '+91 83283 63469',
  github: 'https://github.com/Karnamanasvi',
  githubName: 'Karnamanasvi',
  linkedin: 'https://linkedin.com/in/manasvi-karna/',
  linkedinName: 'manasvi-karna',
}

export const stats = [
  { value: '9.1', label: 'Current CGPA' },
  { value: '2', label: 'Internships Completed' },
  { value: '2', label: 'Major Projects' },
  { value: '5', label: 'Certifications' },
]

export const skills = [
  { title: 'Programming Languages', items: ['Java', 'Python', 'C', 'JavaScript', 'SQL'] },
  { title: 'Web Technologies', items: ['HTML', 'CSS', 'React.js', 'Node.js', 'Express.js'] },
  { title: 'Machine Learning Tools', items: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn', 'XGBoost'] },
  { title: 'Areas of Interest', items: ['Machine Learning', 'Artificial Intelligence', 'Web Development'] },
]

export const education = [
  {
    title: 'Bachelor of Technology — Artificial Intelligence and Machine Learning',
    place: 'Shri Vishnu Engineering College for Women, Bhimavaram',
    years: '2023 – 2027',
    score: 'CGPA: 9.1',
  },
  {
    title: 'Board of Intermediate Education',
    place: 'Sri Chaitanya Junior College, Vijayawada',
    years: '2021 – 2023',
    score: 'Percentage: 95%',
  },
  {
    title: 'Board of Secondary Education — Class X',
    place: 'Sri Chaitanya Techno School, Chirala',
    years: '2020 – 2021',
    score: 'Percentage: 98%',
  },
]

export const projects = [
  {
    icon: '🎓',
    title: 'Centralized Alumni Platform',
    description:
      'MERN platform with JWT authentication, role-based access, an alumni directory and networking features, plus real-time messaging with Socket.IO. Deployed using Vercel, Render and MongoDB Atlas.',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript'],
    github: 'https://github.com/Karnamanasvi/alumni-connect',
    demo: '', // paste your live link here to show a "Live Demo" button
  },
  {
    icon: '📉',
    title: 'Employee Attrition Prediction',
    description:
      'XGBoost model that predicts employee attrition, with class imbalance handled during training. A Streamlit dashboard provides risk analysis, batch predictions and retention recommendations.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'Streamlit'],
    github: 'https://github.com/Karnamanasvi/employee-attrition-prediction',
    demo: '',
  },
]

export const internships = [
  {
    title: 'Artificial Intelligence & Cloud Internship',
    org: 'IBM SkillsBuild, Edunet Foundation & AICTE',
    duration: '4 Weeks',
    certificate: drive('1r5gQ08mJxsBqO0f_F5JwGEMc5Yo_eF_O'),
  },
  {
    title: 'Full Stack Development Internship',
    org: 'SkillDzire & APSCHE',
    duration: '2 Months',
    certificate: drive('1VrIu5V5yoZembLTZrJxlVWM8e-VKiJNH'),
  },
]

export const certifications = [
  { name: 'Human Computer Interaction — NPTEL', link: drive('1GFFeOIjUy4QhelhDiSOm9avH9coXsFND') },
  { name: 'Software Engineering — NPTEL', link: drive('1tdHxF2UDvCharEyYHskckHGqB9c0o-ii') },
  { name: 'Programming Using Java — Infosys', link: drive('1kf8BwStJaAALSzN6DHyRqVcyXJwx0Nrc') },
  { name: 'Prompt Engineering — Naukri', link: drive('1fJtWyRCRhTWxNb8uAR1ezf5CR-oEFVcQ') },
  { name: 'Java (Basic) — HackerRank', link: drive('1OnCdnOFEL2BqS0l3ZmG3qXuqF37nROgE') },
]
