# AI Form Builder  

**AI Form Builder** is a smart and flexible SaaS application that makes creating, customizing, and deploying forms easier than ever. Powered by AI, it helps you generate forms on the fly and comes with seamless integrations for authentication, payments, and deployment.  

---

## ✨ Features  

- **AI-Driven Form Creation** – Automatically generate forms using the Gemini API.  
- **Intuitive UI** – Clean, responsive design built with TailwindCSS and DaisyUI.  
- **Authentication Made Simple** – Secure sign-up and login powered by Clerk.  
- **Monetization Ready** – Accept payments with Stripe integration.  
- **Reliable Database** – PostgreSQL with DrizzleORM ensures efficient, scalable storage.  
- **Easy Deployment** – Go live in minutes with Vercel.  

---

## 🛠️ Tech Stack  

- **Frontend:** Next.js, React, TailwindCSS, DaisyUI  
- **Backend:** DrizzleORM, PostgreSQL, Gemini API  
- **Authentication:** Clerk  
- **Payments:** Stripe  
- **Deployment:** Vercel  

---

## 🚀 Getting Started  

Follow these steps to set up the project locally:  

### 1. Clone the repo  
```bash
git clone https://github.com/UpgradedDhruv/ai-form-builder.git
cd ai-form-builder
```  

### 2. Install dependencies  
```bash
npm install
```  

### 3. Add environment variables  
Create a `.env.local` file in the root folder and include:  
```env
NEXT_PUBLIC_STRIPE_KEY=your_stripe_key
NEXT_PUBLIC_CLERK_FRONTEND_API=your_clerk_api
DATABASE_URL=your_postgresql_url
GEMINI_API_KEY=your_gemini_api_key
```  

### 4. Run the development server  
```bash
npm run dev
```  
Open [http://localhost:3000](http://localhost:3000) in your browser.  

---

## 🌍 Deployment  

Deploying with Vercel is simple:  

```bash
vercel login
vercel --prod
```  

Once deployed, your app will be live at the generated URL.  

---

## 📖 Usage  

1. **Sign Up / Log In** – Authenticate with Clerk.  
2. **Generate Forms** – Use AI (Gemini API) to create forms instantly.  
3. **Customize & Manage** – Edit, delete, or update forms as needed.  
4. **Deploy & Share** – Publish or embed your forms anywhere.  
5. **Collect Payments** – Securely process payments with Stripe.  

---

## 🤝 Contributing  

Contributions are always welcome!  

1. Fork the repo  
2. Create a feature branch  
   ```bash
   git checkout -b feature-name
   ```  
3. Commit your changes  
   ```bash
   git commit -m "Add feature description"
   ```  
4. Push to your branch  
   ```bash
   git push origin feature-name
   ```  
5. Open a pull request 🎉  

---

## 🙌 Acknowledgements  

- [Next.js](https://nextjs.org/)  
- [React](https://reactjs.org/)  
- [TailwindCSS](https://tailwindcss.com/)  
- [DaisyUI](https://daisyui.com/)  
- [PostgreSQL](https://www.postgresql.org/)  
- [DrizzleORM](https://github.com/drizzle-team/drizzle-orm)  
- [Clerk](https://clerk.dev/)  
- [Stripe](https://stripe.com/)  
- [Gemini API](https://geminiapi.com/)  
- [Vercel](https://vercel.com/)  
