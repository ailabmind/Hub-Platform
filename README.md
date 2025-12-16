<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally and deploy it using Docker.

View your app in AI Studio: https://ai.studio/apps/drive/1jVlg-6eriq-XhOZwtuVur7YU-WCsYOQf

## Run Locally

**Prerequisites:** Node.js

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Set up Environment Variables:**
    - In Google AI Studio, use the Secrets panel (🔑) to set your Gemini API key.
    - For local development, create a new file named `.env` in the root of your project.
    - Add your Gemini API key to it. It **must** be named as shown below.
      ```
      VITE_GEMINI_API_KEY="YOUR_GEMINI_API_KEY_HERE"
      ```
3.  **Run the app:**
    ```bash
    npm run dev
    ```

## Deploy with Docker (e.g., to Easypanel)

This project is ready for Docker-based deployments.

1.  Push the code to your GitHub repository.
2.  In your deployment platform (like Easypanel), connect to your repository.
3.  Set the following environment variable in your platform's settings:
    - `GEMINI_API_KEY`: Set this to your Gemini API key.
4.  The platform will use the included `Dockerfile` to build and deploy your application. The API key will be securely injected at runtime.

<!-- Deployment Status: Force Update v17 -->