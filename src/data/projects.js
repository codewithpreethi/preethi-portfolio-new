// Edit projects here. Add `github` / `live` URLs to show those buttons; leave '' to hide.
// Add `image: '/projects/name.png'` to replace the illustration with a real screenshot.
export const filters = ['All', 'Full Stack', 'Frontend', 'Backend']
export const projects = [
  { title: 'Hostel Management System', category: 'Full Stack', art: 'dashboard',
    description: 'A web-based application for student registration, room allocation and fee management. Includes real-time room availability and gender-based room allocation.',
    tech: ['Node.js', 'Express.js', 'MySQL', 'HTML', 'CSS', 'JavaScript'], github: '', live: '' },
  { title: 'Event Management System', category: 'Full Stack', art: 'events',
    description: 'A college event management application where organizers can create events and students can register. It supports registration limits, duplicate registration prevention and cancellation.',
    tech: ['React.js', 'Java Spring Boot', 'SQLite'], github: '', live: '' },
  { title: 'CyberCues', category: 'Frontend', art: 'auth', featured: true, badge: 'Professional Experience · Zophrix',
    description: 'Contributed to authentication features, redesigned Sign In and Sign Up pages, integrated Google authentication and connected REST APIs during my internship at Zophrix Private Limited.',
    tech: ['React.js', 'JavaScript', 'REST APIs'], github: '', live: '' },
  { title: 'Book API', category: 'Backend', art: 'api',
    description: 'A backend API project for managing book-related data and operations.',
    tech: ['Backend API', 'REST'], github: 'https://github.com/codewithpreethi/BookAPI', live: '' },
]
