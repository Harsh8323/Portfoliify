// A comprehensive database of technical and professional skills for classification
export const SKILLS_DATABASE = {
  'Frontend Development': [
    'React', 'React.js', 'Next.js', 'Vue', 'Vue.js', 'Angular', 'Svelte', 'SolidJS', 'Astro',
    'HTML', 'HTML5', 'CSS', 'CSS3', 'Sass', 'SCSS', 'Less', 'Stylus',
    'Tailwind', 'Tailwind CSS', 'Bootstrap', 'Chakra UI', 'Material-UI', 'MUI', 'Ant Design',
    'Shadcn UI', 'Redux', 'Redux Toolkit', 'MobX', 'Zustand', 'Recoil', 'Jotai',
    'GraphQL', 'Apollo Client', 'React Query', 'SWR', 'Webpack', 'Vite', 'Babel', 'Esbuild',
    'TypeScript', 'JavaScript', 'jQuery', 'WebAssembly', 'Three.js', 'D3.js', 'Chart.js',
    'Framer Motion', 'Gsap', 'Responsive Design', 'PWA', 'SEO', 'Semantic HTML'
  ],
  'Backend Development': [
    'Node.js', 'Express', 'Express.js', 'NestJS', 'Koa', 'Fastify', 'hapi',
    'Django', 'Flask', 'FastAPI', 'Ruby on Rails', 'Rails', 'Laravel', 'Symfony',
    'Spring Boot', 'Spring MVC', 'ASP.NET', 'ASP.NET Core', 'Go', 'Golang', 'Gin', 'Fiber',
    'GraphQL', 'Apollo Server', 'REST API', 'gRPC', 'WebSockets', 'Socket.io',
    'Microservices', 'Serverless', 'Message Queues', 'RabbitMQ', 'Apache Kafka', 'BullMQ'
  ],
  'Databases & Caching': [
    'PostgreSQL', 'MySQL', 'MariaDB', 'SQLite', 'Microsoft SQL Server', 'Oracle Database',
    'MongoDB', 'Redis', 'Memcached', 'Elasticsearch', 'DynamoDB', 'Cassandra',
    'Firebase Firestore', 'Firebase Realtime Database', 'Supabase', 'Pocketbase',
    'Prisma', 'Sequelize', 'Mongoose', 'TypeORM', 'Hibernate', 'SQL', 'NoSQL'
  ],
  'Languages': [
    'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Ruby', 'PHP',
    'Go', 'Rust', 'Swift', 'Kotlin', 'Objective-C', 'Scala', 'Haskell', 'Dart', 'Shell Scripting',
    'Bash', 'PowerShell', 'HTML', 'CSS', 'SQL'
  ],
  'DevOps & Cloud': [
    'Docker', 'Kubernetes', 'K8s', 'Podman', 'Docker Compose',
    'AWS', 'Amazon Web Services', 'EC2', 'S3', 'Lambda', 'RDS', 'IAM', 'DynamoDB',
    'Google Cloud', 'GCP', 'Google Cloud Platform', 'Firebase',
    'Microsoft Azure', 'Heroku', 'Netlify', 'Vercel', 'DigitalOcean', 'Linode',
    'CI/CD', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'CircleCI', 'Travis CI',
    'Terraform', 'Ansible', 'Nginx', 'Apache HTTP Server', 'Linux', 'Ubuntu', 'Debian', 'CentOS'
  ],
  'Mobile & Desktop Development': [
    'React Native', 'Flutter', 'SwiftUI', 'Kotlin Multiplatform', 'Xamarin', 'Ionic',
    'Electron', 'Tauri', 'Capacitor', 'Cordova', 'Android SDK', 'iOS SDK'
  ],
  'Testing & Quality': [
    'Jest', 'Vitest', 'Cypress', 'Playwright', 'Selenium', 'Puppeteer', 'Mocha', 'Chai',
    'Testing Library', 'React Testing Library', 'Supertest', 'Postman', 'SonarQube',
    'Unit Testing', 'Integration Testing', 'E2E Testing', 'TDD'
  ],
  'Tools & Methods': [
    'Git', 'GitHub', 'GitLab', 'Bitbucket', 'Jira', 'Confluence', 'Trello', 'Linear',
    'Slack', 'Figma', 'Adobe XD', 'Sketch', 'Postman', 'Vim', 'VS Code',
    'Agile', 'Scrum', 'Kanban', 'SDLC', 'CI/CD', 'Docker', 'Kubernetes'
  ]
};

// Flattened list of skills for quick lookup
export const ALL_SKILLS = Object.values(SKILLS_DATABASE).flat();

// Common English words that are NOT skills — used for validation filtering
export const COMMON_WORDS = new Set([
  'skills', 'tools', 'technologies', 'expertise', 'areas', 'languages', 'interests',
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'by',
  'with', 'from', 'as', 'is', 'was', 'are', 'were', 'been', 'being', 'have', 'has',
  'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might',
  'shall', 'can', 'need', 'must', 'about', 'above', 'after', 'again', 'all', 'also',
  'any', 'because', 'been', 'before', 'between', 'both', 'each', 'few', 'get',
  'got', 'has', 'her', 'here', 'him', 'his', 'how', 'its', 'just', 'like', 'make',
  'many', 'more', 'most', 'much', 'new', 'not', 'now', 'other', 'our', 'out',
  'over', 'own', 'part', 'same', 'she', 'some', 'such', 'than', 'that', 'their',
  'them', 'then', 'there', 'these', 'they', 'this', 'through', 'too', 'under',
  'upon', 'very', 'was', 'way', 'were', 'what', 'when', 'where', 'which', 'while',
  'who', 'why', 'your', 'summary', 'professional', 'profile', 'objective',
  'experience', 'education', 'projects', 'certifications', 'references',
  'publications', 'contact', 'certificates', 'credentials', 'licenses',
  'academic', 'background', 'history', 'employment', 'work'
]);

// Match helper to extract skills from text
export const extractSkillsFromText = (text) => {
  const normalizedText = ` ${text.toLowerCase().replace(/[^a-z0-9#+.]/g, ' ')} `;
  const results = {};

  Object.entries(SKILLS_DATABASE).forEach(([category, skills]) => {
    skills.forEach(skill => {
      // Create a regex to match the skill as a whole word, escaping special regex chars
      const escapedSkill = skill.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
      
      // Match boundaries, but allow chars like # (C#) and + (C++) and . (Node.js)
      let regexStr = `\\b${escapedSkill}\\b`;
      if (skill.endsWith('+') || skill.endsWith('#')) {
        regexStr = `\\b${escapedSkill}`;
      } else if (skill.startsWith('.')) {
        regexStr = `${escapedSkill}\\b`;
      }
      
      const regex = new RegExp(regexStr, 'i');
      if (regex.test(normalizedText)) {
        if (!results[category]) {
          results[category] = [];
        }
        if (!results[category].includes(skill)) {
          results[category].push(skill);
        }
      }
    });
  });

  // Convert to array format
  return Object.entries(results).map(([category, items]) => ({
    category,
    items
  }));
};
