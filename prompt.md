Build me a professional personal portfolio / resume website using Next.js, React, and Vercel.



I will provide my resume file. Use the resume as the source of truth for my experience, skills, job history, projects, and wording. Do not invent experience, companies, dates, certifications, degrees, or technologies that are not present in the resume.



Goal:

Create a clean, modern, recruiter-friendly one-page portfolio website that can be deployed to Vercel and used as my website URL when applying to software engineering jobs.



Tech requirements:



* Use Next.js with React.

* Use TypeScript if appropriate.

* Use a clean component structure.

* Use responsive design for desktop and mobile.

* Use CSS Modules, Tailwind CSS, or another simple styling approach, but keep the design clean and professional.

* The site must be ready to deploy on Vercel.

* Include a README with setup and deployment instructions.



Website content:



* Hero section with my name, professional title, and short value statement.

* About section summarizing my background.

* Experience section based on my resume.

* Skills section grouped logically, for example: Backend, Cloud, Databases, DevOps/Observability, Tools, AI-Assisted Development.

* Projects or Highlights section if the resume provides enough information.

* Contact section with email, LinkedIn, GitHub, and resume download placeholders.

* Add a button/link to download my resume as a PDF.

* Add SEO metadata such as title, description, and Open Graph metadata.

* Add a clean favicon placeholder if needed.



Tone and style:



* Professional, modern, concise.

* Emphasize backend software engineering, cloud systems, reliability, maintainability, production supportability, and operational visibility.

* Avoid exaggerated language.

* Avoid generic buzzwords.

* Do not write in third person.

* Use first-person or neutral professional wording where appropriate.

* Make it sound like a polished extension of my resume, not a copy-paste of it.



Design direction:



* Minimal and modern.

* Strong typography.

* Good spacing.

* Light background with subtle contrast, or a tasteful dark mode if easy to implement.

* Recruiter-friendly and easy to scan.

* No unnecessary animations, but subtle hover effects are fine.

* Make it look professional, not flashy.



Implementation details:



* Create reusable components such as Hero, About, Experience, Skills, Projects, Contact, and Footer.

* Store resume-derived content in a separate data file or structured object so it is easy to edit later.

* Include placeholder values for any links I need to manually add, such as LinkedIn, GitHub, email, or resume PDF.

* Include comments where I need to replace placeholders.

* Make sure the page has no broken links.

* Make sure it builds successfully.

Code quality and best practices:



* Follow modern Next.js, React, and TypeScript best practices.

* Use the Next.js App Router unless there is a strong reason not to.

* Keep components small, readable, and reusable.

* Use clear file organization, for example:



  * `app/`

  * `components/`

  * `data/`

  * `lib/` if needed

  * `public/`

* Store all resume/portfolio content in a structured data file instead of hardcoding large text blocks inside components.

* Use TypeScript types/interfaces for resume data, experience items, skills, links, and projects.

* Avoid unnecessary dependencies.

* Avoid overengineering.

* Avoid duplicated code.

* Use semantic HTML: `main`, `section`, `header`, `footer`, proper headings, accessible links, and buttons.

* Ensure accessibility basics:



  * Proper heading hierarchy.

  * Sufficient color contrast.

  * Keyboard-friendly navigation.

  * Descriptive link text.

  * Proper `aria-label`s only where useful.

* Make the site fully responsive using mobile-first design.

* Optimize for performance:



  * Use static rendering where possible.

  * Avoid client components unless interactivity requires them.

  * Avoid large images or unnecessary JavaScript.

  * Use `next/image` if images are added.

* Add SEO best practices:



  * Metadata title and description.

  * Open Graph metadata.

  * Clean page structure.

* Add linting and formatting support:



  * ESLint.

  * Prettier if appropriate.

* Ensure the project builds successfully with:



  * `npm run build`

* Include a clean README explaining:



  1. How to install dependencies.

  2. How to run locally.

  3. How to edit the content.

  4. How to add the resume PDF.

  5. How to deploy to Vercel.

* After implementation, review the code and briefly explain why the structure follows best practices.





Deliverables:



* Complete Next.js project structure.

* All necessary package files.

* Clean responsive UI.

* README explaining:



  1. How to run locally.

  2. How to update my content.

  3. How to deploy to Vercel.

  4. Where to place my resume PDF.



Before coding, first inspect the resume file and summarize the website structure you plan to create. Then build the site.
