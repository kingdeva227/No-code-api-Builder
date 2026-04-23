import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Database
  let projects = [
    { id: 'prj_1', name: 'E-commerce Sync Service', status: 'HEALTHY', updated: '2 hours ago', version: 'Production v2.4' },
    { id: 'prj_2', name: 'Payment Gateway Aggregator', status: 'BUILDING', updated: '5 hours ago', version: 'Staging v1.1-rc2' },
    { id: 'prj_3', name: 'Internal Auth Microservice', status: 'DEGRADED', updated: '2 days ago', version: 'Production v4.0' }
  ];

  // API Routes
  app.get('/api/projects', (req, res) => {
    res.json(projects);
  });

  app.get('/api/stats', (req, res) => {
    res.json({
      apisCreated: 142,
      buildsGenerated: 8904,
      activeEndpoints: 315
    });
  });

  app.post('/api/build', (req, res) => {
    // Simulate a build process
    setTimeout(() => {
      res.json({ status: 'success', artifact: 'api-architect-v1.2.jar' });
    }, 2000);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
