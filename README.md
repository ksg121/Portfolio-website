# Kumar Shivam — Portfolio

Live site: https://ksg121.github.io/Portfolio-website/

A responsive, dark-theme portfolio for Kumar Shivam. It includes verified internship experience, seven project summaries, six skill groups, project filters and detail dialogs, education and recognition, local semantic search, and a contact form.

## Professional work

**Technology Intern, Indev Consultancy Pvt. Ltd. · 16 July–18 November 2026**

I contributed to two separate healthcare applications for the Royal Centre for Disease Control, Ministry of Health, Bhutan:

- [National Respiratory Virus Surveillance Information System (NRVSIS)](https://rcdc-dev.indevconsultancy.in/NRVSIS/login.php)
- [VBD & Zoonotic Disease Surveillance System](https://vbd-zoonotic.indevconsultancy.in/login)

Across the internship I worked on dashboards, case management, sample collection, laboratory workflows, validation, reporting, and database queries, using Python, FastAPI, React, MySQL, PostgreSQL, and REST APIs. The public application links are login pages. Employer source code is private.

## Run locally

Serve the repository with a static file server, then open `index.html`. For example, `npx serve .` if Node.js is installed. The published site uses GitHub Pages and relative paths to its assets. All files are plain HTML, CSS, and JavaScript; there are no build dependencies.

## AI features

The project guide and answer finder use a pinned [Transformers.js](https://github.com/huggingface/transformers.js) version and `onnx-community/all-MiniLM-L6-v2-ONNX` for semantic matching. The first query downloads the model. Inference happens in the visitor's browser and uses only the curated information in `g.js`. A keyword fallback handles unavailable model downloads. No API keys are shipped to the browser.

## Contact

The contact form uses the existing Formspree endpoint previously configured for this portfolio. It provides client validation, a honeypot field, submission status, and a direct email fallback. Formspree handles server-side delivery. Confirm the endpoint is active in your Formspree account before relying on submissions.

## Deployment

Push the site files to the repository's `main` branch. GitHub Pages publishes the root directory. Check the live site after Pages completes deployment.

The requested React + FastAPI recruiter chatbot is under development separately from the current browser-side answer finder. A FastAPI service requires backend hosting and an API key, which GitHub Pages alone cannot provide.
