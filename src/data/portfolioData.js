// src/data/portfolioData.js
import project1 from '../assets/images/project/project1.png';
import project2 from '../assets/images/project/project2.png';


export const projects = [
  {
    id: 1,
    title: 'Project One',
    description: 'This is the first project.',
    image: '/images/project1.png',  // เรียกจาก public folder
    technologies: ['React', 'CSS'],
    github: 'https://github.com/yourusername/project-one',
    demo: 'https://project-one-demo.com'
  },
  {
    id: 2,
    title: 'Project Two',
    description: 'This is the second project.',
    image: '/images/project2.png',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/yourusername/project-two',
    demo: 'https://project-two-demo.com'
  }
];

