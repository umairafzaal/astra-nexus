# Astra Nexus

**Space operations & orbital management system**

Next.js (frontend + backend) aur MongoDB se bani website. Poori tafseel `Documentation.docx` mein hai.

## Pehle ye install karein

1. **Node.js** (LTS version, 20.19 ya us se naya): https://nodejs.org
2. **MongoDB Community Server**: https://www.mongodb.com/try/download/community
   Install karte waqt "Install MongoDB as a Service" on rehne dein, phir MongoDB khud chalta rahega.

## Project chalana

1. Zip file ko extract karein.
2. `astra-nexus` folder ko VS Code mein kholein.
3. Terminal kholein (Terminal > New Terminal) aur ye likhein:

```
npm install
npm run dev
```

4. Browser mein http://localhost:3000 kholein.
5. **Dashboard** par jayein aur **Add sample data** dabayein.

`npm install` sirf pehli dafa karna hai. Agli dafa sirf `npm run dev`. Band karne ke liye terminal mein `Ctrl + C`.

## MongoDB install nahi karna? Atlas (cloud) use karein

1. https://www.mongodb.com/atlas par free cluster banayein.
2. Database user banayein, aur Network Access mein apna IP address add karein.
3. Connection string copy karein aur `.env.local` file mein `MONGODB_URI` ki jagah lagayein. Database ka naam `astra_nexus` rakhein.
4. `npm run dev` band karke dobara chalayein.

`.env.local` mein password hota hai, is liye isay GitHub par upload na karein.

## Masla aaye to

| Masla | Hal |
| --- | --- |
| "Cannot reach MongoDB" | MongoDB chal nahi raha. Windows mein Services khol kar "MongoDB Server" ko Start karein. |
| "running scripts is disabled" (PowerShell) | VS Code terminal mein PowerShell ki jagah Command Prompt chunein. |
| "npm is not recognized" | Node.js install karein, phir VS Code band karke dobara kholein. |
| Port 3000 use mein hai | Next.js khud doosra port leta hai. Terminal mein likha address kholein. |
