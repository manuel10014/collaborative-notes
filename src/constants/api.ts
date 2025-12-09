import { now, oneDay, oneHour } from "../utils";

export const STORAGE_KEY = 'collaborative_notes_app';

export const FAKE_DATA = [
  { 
    id: 'a1b2c3d4-e5f6-7890-1234-56789abcdef0', 
    title: 'Project Ideas', 
    content: `
      <p><strong>Main Goal:</strong> Build an app for corporate transportation.</p>
      <p>Key Features to include:</p>
      <ul>
        <li>Real-time tracking of buses 🚌</li>
        <li>QR code boarding pass 🎟️</li>
        <li><strong>Admin Dashboard</strong> for HR</li>
      </ul>
      <p><em>Deadline: Q4 2024</em></p>
    `,
    updatedAt: now,
    version: 1 
  },
  { 
    id: 'b2c3d4e5-f678-9012-3456-789abcdef012', 
    title: 'Tech Backlog', 
    content: `
      <p>Priorities for this week:</p>
      <ol>
        <li>Refactor the <code>ReportingModule</code>.</li>
        <li>Optimize SQL queries for the <em>UserStats</em> table.</li>
        <li>Fix the hydration error on the login screen.</li>
      </ol>
      <p><u>Note:</u> Ask DevOps about the new AWS credentials.</p>
    `,
    updatedAt: now - (oneHour * 2),
    version: 1 
  },
  { 
    id: 'c3d4e5f6-7890-1234-5678-9abcdef01234', 
    title: 'Meeting Notes: Sprint Planning', 
    content: `
      <p><strong>Attendees:</strong> Manuel, Sarah, Mike.</p>
      <p>Decisions made:</p>
      <ul>
        <li>We will use <span style="color: red;">Redis</span> for caching.</li>
        <li>Define punctuality KPIs by Friday.</li>
      </ul>
      <blockquote>"Focus on stability before new features."</blockquote>
    `,
    updatedAt: now - oneDay,
    version: 1 
  },
  { 
    id: 'd4e5f678-9012-3456-7890-abcdef012345', 
    title: 'AI Automation Ideas', 
    content: `
      <p>Explore using <strong>RAG (Retrieval-Augmented Generation)</strong> to answer questions about transportation data.</p>
      <p>Potential tools:</p>
      <ul>
        <li>LangChain</li>
        <li>OpenAI API</li>
        <li>Pinecone Vector DB</li>
      </ul>
    `,
    updatedAt: now - (oneDay * 3),
    version: 1 
  },
  { 
    id: 'e5f67890-1234-5678-9012-bcdef0123456', 
    title: 'Personal To-dos', 
    content: `
      <p>Things to do before the weekend:</p>
      <ul>
        <li>Update CV with the latest project.</li>
        <li>Review remote job postings.</li>
        <li>Prepare the portfolio website.</li>
        <li><s>Buy groceries</s> (Done)</li>
      </ul>
    `,
    updatedAt: now - (oneDay * 5),
    version: 1 
  },
];