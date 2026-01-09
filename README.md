# Personal Portfolio Website

This repository contains the source code for my personal portfolio website. The project was developed as part of an academic requirement and serves as a professional showcase of my background, projects, and technical interests.

I **chose Template 3** as the base layout for this project and adapted it to reflect my personal profile, visual identity, and content.

---

## 📌 Project Overview

The goal of this project is to present:

* A concise professional introduction
* Selected academic and professional projects
* A blog section highlighting technical interests and studies
* Links to social networks and a downloadable résumé

The website is fully responsive and designed with clean, modern UI principles, avoiding fixed absolute dimensions whenever possible.

---

## 🧩 Template Choice

The project requirements provided multiple layout options. I **explicitly selected Template 3** because:

* It offers a clean and minimal structure
* It emphasizes project cards and written content
* It allows easy customization using modern CSS layout techniques (Flexbox and Grid)

All sections were customized based on my résumé and academic background.

---

## 🛠️ Technologies Used

* **React**
* **JavaScript (ES6+)**
* **HTML5**
* **CSS3** (Flexbox and Grid)

### React Hooks

To comply with the project requirements, the application uses:

* `useState`
* `useEffect`

These hooks are used to manage component state and side effects such as:

* Loading project/blog data
* Handling UI interactions

---

## 📂 Project Structure

```
/src
 ├── components
 │   ├── ProjectCard
 │   ├── BlogCard
 │   ├── Footer
 │   └── ...
 ├── pages
 │   ├── Home
 │   ├── Projects
 │   └── Blog
 ├── assets
 │   ├── images
 │   └── resume
 ├── styles
 └── App.jsx
```

---

## 📄 Projects Section

The **Projects** section was built based on real academic and professional experiences described in my résumé, including:

* Data science and machine learning projects
* Statistical modeling and anomaly detection
* Engineering and simulation-based projects

Each project is displayed using reusable card components.

---

## ✍️ Blog Section

The **Blog** section highlights technical topics of interest, such as:

* Data science and machine learning
* Engineering applications
* Academic projects and research insights

The content reflects my academic background in Control and Automation Engineering and my focus on data-driven solutions.

---

## 📎 Résumé Download

The résumé is available as a downloadable PDF file. It is stored in:

```
/src/assets/resume/
```

The download button is implemented in the UI and links directly to this file.

---

## 🌐 Social Links

The footer contains clickable SVG icons linking to my social profiles, such as:

* LinkedIn
* GitHub
* Instagram

The icons use SVG files styled via CSS to match the project color palette.

---

## 🚀 How to Run the Project

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/your-repository-name.git
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

---

## 📌 Final Notes

This project is intended as a professional and academic portfolio. The design and content choices reflect my background in engineering, data science, and software development.

Feel free to explore the codebase and reach out if you have any questions or feedback.
