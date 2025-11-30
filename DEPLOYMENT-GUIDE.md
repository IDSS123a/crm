# Deployment Guide for IDSS Enrollment Campaign CRM

This guide provides instructions for deploying the Trickle web app.

---

## Deployment Steps

### 1. Build the Project
Run the following command to generate the production build:
```bash
npm run build
```
The build files will be located in the `dist/` folder.

### 2. Deploy the `dist/` Folder
Upload the contents of the `dist/` folder to your hosting provider. Common options include:
- **Netlify**
- **Vercel**
- **AWS S3 + CloudFront**
- **Apache/Nginx**

### 3. Set Environment Variables
Ensure the following environment variables are configured on the server:
```env
REACT_APP_API_URL=<your-api-url>
REACT_APP_GOOGLE_SHEET_ID=<your-google-sheet-id>
```

### 4. Configure API Endpoints
Update the `REACT_APP_API_URL` to point to the production API.

---

## Optional: Docker Deployment

### 1. Build Docker Image
Create a `Dockerfile` in the project root:
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
CMD ["npx", "serve", "-s", "dist"]
```

Build the Docker image:
```bash
docker build -t idss-crm .
```

### 2. Run Docker Container
Run the container:
```bash
docker run -p 3000:3000 idss-crm
```

The app will be available at `http://localhost:3000`.
