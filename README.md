![CI](https://github.com/vozmitelvlas/Job-Application-Tracker/actions/workflows/ci.yml/badge.svg)

# Job Tracker

A web application for organizing and managing job applications. It allows users to keep track of their interactions
with  
companies, monitor application statuses, and manage active applications in one place.

The project is developed iteratively, evolving from a basic application tracking tool into a fully featured product
with  
a backend, analytics, and extended functionality.

## Tech Stack

- **Vite** — build tool and development server.
- **React** — library for building user interfaces.
- **TypeScript** — static type checking.
- **CSS** — interface styling.

The project will evolve through several stages, with gradual
improvements to its functionality and technology stack. Planned:

- **Next.js** — React framework for building full-stack web applications.
- **REST API** — backend integration and server-side data management.
- **Vue.js** — an alternative frontend framework for building a separate version of the application.
- **CI/CD** — automated testing, building, and deployment workflows.

## Getting Started

Make sure you have Node.js installed.

**1. Clone the repository:**

```bash  
git clone <repository-url>```  
  
**2. Navigate to the project directory:**  
  
```bash  
cd <project-folder>```  
  
**3. Install dependencies:**  
  
```bash  
npm install```  
  
**4. Start the development server:**  
  
```bash  
npm run dev
```  

## First Screen Preview

![img.png](docs/screenshots/img.png)

## Metrics

A dedicated section for tracking application performance and quality.

## Deploy 

### Environments

| Environment | URL                                                                   | Run / Deployment Method                                              | Environment Variables                   |
| ----------- | --------------------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------- |
| Local       | `http://localhost:3000` (Frontend), `http://localhost:3001` (Backend) | `npm run dev`                                                        | Frontend: API_URL; Backend: PORT, FRONTEND_URL |
| Preview     | Not configured                                                        | Not Configured                                                         | Not Configured           |
| Production  | api serivce - https://response-tracker-api.onrender.com/ forntend service - https://response-tracker-1-0-1.onrender.com/                     | Frontend: Docker image from GHCR; Backend: Node.js service on Render | Frontend: API_URL; Backend: PORT, FRONTEND_URL            |

## Frontend Rollback

To restore the previous stable version:

1. Identify the previous stable Docker image tag in GHCR.
    
2. Open the Frontend service in Render.
    
3. Update the Docker Image configuration to use the previous image tag.
    
4. Save the changes and trigger a deployment.
    
5. Wait for the deployment to complete.
    
6. Open the application and verify that the previous version has been restored.
    

Example:

- Current version: `ghcr.io/vozmitelvlas/response-tracker:1.1.0`
    
- Previous version: `ghcr.io/vozmitelvlas/response-tracker:1.0.1`
    

The Backend does not need to be rolled back if the previous Frontend version is compatible with the current API.

(In a team environment, the Render Workspace is owned by the organization or project owner.)
