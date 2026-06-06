export const TEST_CASES = [
  {
    id: 'clean-resume',
    label: 'Clean Resume',
    input: `John Michael Anderson
john.anderson@email.com | +1 (555) 123-4567 | linkedin.com/in/johnanderson | github.com/johnanderson
San Francisco, CA

Software Engineer with 6+ years of experience building scalable web applications.

EXPERIENCE

Senior Software Engineer | TechCorp Inc. | June 2021 – Present
• Led migration of monolith to microservices architecture, reducing deployment time by 80%
• Designed and implemented RESTful APIs serving 2M+ daily requests
• Mentored 4 junior engineers through code reviews and pair programming
• Introduced CI/CD pipeline using GitHub Actions, achieving 99.9% uptime

Software Engineer | DataFlow Systems | March 2019 – May 2021
• Built real-time data processing pipeline handling 500K events/second using Kafka
• Developed dashboard using React and D3.js for visualizing metrics
• Reduced database query latency by 60% through index optimization
• Wrote comprehensive unit and integration tests with Jest and Cypress

Junior Developer | WebStudio Inc. | January 2018 – February 2019
• Developed responsive web pages using React, TypeScript, and Tailwind CSS
• Collaborated with design team to implement pixel-perfect UI components
• Fixed 50+ production bugs and improved overall code quality

EDUCATION

Master of Science in Computer Science | Stanford University | 2016 – 2018
GPA: 3.9/4.0
Specialization: Distributed Systems

Bachelor of Technology in Computer Science | Indian Institute of Technology | 2012 – 2016
GPA: 8.7/10

SKILLS

Frontend: React, TypeScript, JavaScript, Next.js, Tailwind CSS, Redux, HTML5, CSS3
Backend: Node.js, Express, Python, Django, FastAPI, GraphQL, REST APIs
DevOps: Docker, Kubernetes, AWS (EC2, S3, Lambda), Terraform, GitHub Actions
Databases: PostgreSQL, MongoDB, Redis, Elasticsearch
Languages: TypeScript, JavaScript, Python, Java

PROJECTS

E-Commerce Platform – Built a full-stack e-commerce platform with React, Node.js, PostgreSQL, and Stripe integration. Features include real-time inventory management, order tracking, and admin dashboard.
GitHub: https://github.com/johnanderson/ecommerce-platform

Real-Time Chat Application – Developed a WebSocket-based chat app using Socket.io, Redis pub/sub, and React. Supports group chats, file sharing, and message persistence.`,

    expected: {
      isResume: true,
      minConfidence: 0.7,
      name: 'John Michael Anderson',
      email: 'john.anderson@email.com',
      experienceCount: 3,
      educationCount: 2,
      skillsCount: { min: 15, max: 40 },
      projectsCount: 2
    }
  },
  {
    id: 'job-posting',
    label: 'Job Posting',
    input: `We are hiring a Senior Software Engineer

Location: San Francisco, CA (Hybrid)
Job Type: Full-time

About Us:
TechCorp is a leading technology company building the future of cloud computing.

Responsibilities:
• Design and implement scalable microservices using Node.js and TypeScript
• Lead a team of 5+ engineers through design reviews and mentoring
• Collaborate with product team to define technical requirements
• Ensure 99.99% uptime for production systems
• Participate in on-call rotation for incident response

Requirements:
• 5+ years of experience in software development
• Strong knowledge of Node.js, TypeScript, and AWS
• Experience with Docker and Kubernetes
• BS in Computer Science or related field
• Excellent communication skills

Nice to Have:
• Experience with GraphQL
• Knowledge of Python or Go
• Previous team leadership experience

Benefits:
• Competitive salary: $150k - $200k
• Health, dental, and vision insurance
• 401(k) matching
• Unlimited PTO
• Free lunch and snacks

Apply now at careers@techcorp.com

TechCorp is an equal opportunity employer.`,

    expected: {
      isResume: false,
      maxConfidence: 0.45
    }
  },
  {
    id: 'blog-article',
    label: 'Blog Article with Email',
    input: `How We Built Our Microservices Architecture

Posted on June 15, 2024 by Sarah Chen
Contact: sarah.chen@techblog.com

In this article, we'll walk through how our team at DataFlow Systems migrated from a monolithic architecture to microservices.

Our journey began in early 2023 when we realized our monolith could no longer handle the growing traffic demands. We were serving over 500,000 requests per minute and the system was showing signs of strain.

The Architecture

We decided to use Node.js and TypeScript for our services, with PostgreSQL as our primary database. Each service communicates via RabbitMQ message queues, with Redis for caching layer.

Key Components:
• API Gateway (Express.js route management)
• User Service (authentication and profile management)
• Payment Service (Stripe integration)
• Notification Service (email and push notifications)

Challenges We Faced

One of the biggest challenges was data consistency across services. We implemented the Saga pattern using a choreography-based approach, which worked well for our use case.

Deployment

We used Docker containers orchestrated by Kubernetes running on AWS EKS. GitHub Actions handles our CI/CD pipeline, running tests and deploying to staging automatically.

Results

• 40% reduction in deployment time
• 60% improvement in scaling efficiency
• 99.99% uptime achieved

Conclusion

Microservices aren't right for every team, but for us, the migration was well worth the effort. If you have questions, feel free to reach out at sarah.chen@techblog.com.

Share this article on Twitter or LinkedIn.`,

    expected: {
      isResume: false,
      maxConfidence: 0.3
    }
  },
  {
    id: 'qa-document',
    label: 'QA Document',
    input: `QA Test Plan – User Authentication Module

Version: 1.2
Last Updated: March 2024
Contact: qa-team@company.com

Test Environment:
- Browser: Chrome 120+, Firefox 110+, Safari 17+
- OS: Windows 11, macOS Sonoma, iOS 17
- Backend: Staging server v2.4.1

Test Case 1: User Login with Valid Credentials
Steps:
1. Navigate to /login
2. Enter valid email (test@example.com)
3. Enter valid password (Test@123)
4. Click "Sign In"
Expected Result: User is redirected to dashboard
Status: PASS

Test Case 2: User Login with Invalid Credentials
Steps:
1. Navigate to /login
2. Enter invalid email
3. Enter invalid password
4. Click "Sign In"
Expected Result: Error message "Invalid email or password"
Status: PASS

Test Case 3: Password Reset Flow
Steps:
1. Navigate to /forgot-password
2. Enter registered email
3. Click "Send Reset Link"
Expected Result: Confirmation message displayed, email sent
Status: PASS

Test Case 4: Session Timeout
Steps:
1. Log in successfully
2. Wait 30 minutes without activity
3. Attempt to access protected route
Expected Result: Redirected to login page
Status: FAIL – Bug #4521: Session not expiring after timeout

Regression Tests:
All 45 regression test cases pass. One new bug found in session management.`,

    expected: {
      isResume: false,
      maxConfidence: 0.3
    }
  },
  {
    id: 'minimal-resume',
    label: 'Minimal Resume (Name + Email Only)',
    input: `Alex Johnson
alex.johnson@email.com
(555) 987-6543`,

    expected: {
      isResume: true,
      maxConfidence: 0.6,
      minConfidence: 0.25,
      name: 'Alex Johnson',
      email: 'alex.johnson@email.com'
    }
  },
  {
    id: 'readme',
    label: 'README with Deployment Links',
    input: `# Project Setup Guide

## Installation

Clone the repository:
git clone https://github.com/user/project.git
cd project

Install dependencies:
npm install

## Configuration

Create a .env file in the root directory:
DATABASE_URL=postgresql://localhost:5432/mydb
API_KEY=your_api_key_here

## Running the Application

Development mode:
npm run dev

Production build:
npm run build
npm start

## Deployment

Deploy to Vercel:
vercel --prod

Deploy to AWS:
npm run deploy:aws

## Testing

Run tests:
npm test
npm run test:e2e

## API Documentation

GET /api/users - Returns list of users
POST /api/users - Create a new user
PUT /api/users/:id - Update user
DELETE /api/users/:id - Delete user

## Contact

For issues, visit https://github.com/user/project/issues
Email: maintainer@project.com

## License

MIT`,

    expected: {
      isResume: false,
      maxConfidence: 0.35
    }
  },
  {
    id: 'mixed-resume',
    label: 'Mixed Resume (Formatting Issues)',
    input: `Maria Garcia
maria.garcia@email.com | 415-555-1234
San Francisco, CA

Summary: Experienced full-stack developer with expertise in React, Node.js, and cloud technologies.

Experience
Senior Developer Acme Corp Jan 2020 - Present Led development of customer-facing web application using React and TypeScript. Implemented CI/CD pipeline reducing deployment time by 50%. Mentor to 3 junior developers.

Full Stack Developer StartupXYZ June 2017 - Dec 2019 Built RESTful APIs with Node.js and Express. Developed responsive UI components with React and Redux. Managed AWS infrastructure including EC2 and RDS.

Education
BS Computer Science UC Berkeley 2013 - 2017

Skills
React, TypeScript, Node.js, Python, AWS, Docker, PostgreSQL, MongoDB

Projects
Personal Portfolio Website - Built with React, Three.js, and Framer Motion. Interactive 3D animations and responsive design.`,

    expected: {
      isResume: true,
      minConfidence: 0.5,
      name: 'Maria Garcia',
      email: 'maria.garcia@email.com',
      experienceCount: { min: 1, max: 3 },
      skillsCount: { min: 4, max: 16 }
    }
  },
  {
    id: 'inline-headers',
    label: 'Inline Headers (Education: content on same line)',
    input: `Sarah Chen
sarah.chen@email.com
San Francisco, CA

Full-stack developer with 4+ years experience in React and Python.

Summary: Experienced developer skilled in building scalable web applications and RESTful APIs.

Experience: Senior Developer at TechFlow Inc (2021-Present) Led frontend development using React and TypeScript. Reduced bundle size by 40%.
Full Stack Developer at CodeLab (2019-2021) Built APIs with Node.js and Express. Implemented authentication using JWT.

Education: Master of Science in Computer Science from Stanford University (2018-2020)
Bachelor of Technology in Computer Science from IIT Bombay (2014-2018)

Skills: React, TypeScript, Node.js, Python, AWS, Docker, PostgreSQL, MongoDB

Projects: E-Commerce Dashboard – React, Node.js, PostgreSQL. Real-time analytics and inventory management.
Weather App – React, OpenWeather API, Chart.js. Displays 7-day forecasts.
`,
    expected: {
      isResume: true,
      minConfidence: 0.4,
      name: 'Sarah Chen',
      email: 'sarah.chen@email.com',
      experienceCount: { min: 1, max: 3 },
      educationCount: 2,
      skillsCount: { min: 4, max: 16 },
      projectsCount: 2
    }
  },
  {
    id: 'uppercase-headers',
    label: 'Uppercase + Variant Headers (EDUCATION, PROJECT WORK)',
    input: `RAJ PATEL
raj.patel@email.com | +1 555-987-6543

SUMMARY
Experienced software engineer with expertise in distributed systems and cloud infrastructure.

EXPERIENCE
Senior Software Engineer | CloudScale Inc | 2020 - Present
• Designed distributed caching layer reducing latency by 70%
• Led migration of 50+ microservices to Kubernetes
• Built monitoring dashboard with Prometheus and Grafana

PROFESSIONAL EXPERIENCE
Software Engineer | DataPipe LLC | 2018 - 2020
• Implemented real-time stream processing pipeline with Kafka
• Developed CI/CD pipeline with Jenkins and Docker
• Reduced infrastructure costs by 30% through auto-scaling

ACADEMIC BACKGROUND
M.S. in Computer Science | Carnegie Mellon University | 2016 - 2018
B.E. in Computer Engineering | University of Michigan | 2012 - 2016

TECHNICAL SKILLS
Languages: Python, Java, Go, TypeScript
Cloud: AWS, GCP, Kubernetes, Docker
Databases: PostgreSQL, MongoDB, Redis

PROJECT WORK
Distributed Task Queue - Built a distributed task queue using Go and Redis with support for priority scheduling and retry logic.
Real-Time Collaboration Platform - Developed a WebSocket-based collaboration platform with operational transformation for conflict resolution.
`,
    expected: {
      isResume: true,
      minConfidence: 0.6,
      name: 'Raj Patel',
      email: 'raj.patel@email.com',
      experienceCount: 2,
      educationCount: 2,
      skillsCount: { min: 4, max: 16 },
      projectsCount: 2
    }
  },
  {
    id: 'pdf-noise',
    label: 'PDF Extraction Noise (Extra whitespace, special chars)',
    input: `John Doe
john.doe@email.com  |  +1 (555) 123-4567
Seattle,  WA

Summary:  Full-stack developer  with  5+ years  experience.

E x p e r i e n c e

Lead Developer  |  TechCorp   |   2019 - Present
•  Architected  microservices  platform   serving  1M+  users
•  Led  team  of  8  engineers

E d u c a t i o n

M.S. Computer Science | Stanford University | 2017-2019
B.S. Computer Science | MIT | 2013-2017

S k i l l s

React, Node.js, Python, AWS, Docker, PostgreSQL

P r o j e c t s

Chat App – Socket.io + React + Redis
Portfolio Site – Next.js + Tailwind + Vercel
`,
    expected: {
      isResume: true,
      minConfidence: 0.4,
      name: 'John Doe',
      email: 'john.doe@email.com',
      experienceCount: { min: 1, max: 3 },
      educationCount: 2,
      skillsCount: { min: 4, max: 16 },
      projectsCount: 2
    }
  }
];
