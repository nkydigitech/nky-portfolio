# Nkechi Ahanonye · DevOps Engineer & Technology Educator

[Visit my portfolio](https://nkydigitech.github.io/nky-portfolio/) · [Book a free 15-minute call](https://calendar.app.google/iqd8xYmyGa419t8c7) · [LinkedIn](https://www.linkedin.com/in/nkechiahanonye/)

I ran a cybercafé from 2007 to 2012. When the connection went down, my customers wanted to know how soon they could get back online. Five years of answering that question taught me to check what the person using a system can actually do.

## Start with the work

- [GEORGEL Cancer Foundation](https://www.georgelcancerfoundation.org/) — a client website for outreach, partners and donations.
- [Ansible automation](https://github.com/nkydigitech/ansible_practical) — a GitHub Actions lab that runs a playbook twice and checks the page Nginx serves.
- [DevOps Rescue Lab](https://github.com/nkydigitech/devops-rescue-lab) — AWS networking, Terraform and Ansible.
- [CloudMart](https://github.com/nkydigitech/cloudmart/tree/main/gitops/apps/frontend) — my independent Minikube and Argo CD lab. The public checkout is a simulation.
- [Ansible guide](https://nkydigitech.github.io/ansible-guide/) and [practice labs](https://nkydigitech.github.io/ansible-lab/) — free resources for beginners.

## Run this site

Open index.html directly or run `python3 -m http.server 8000 --bind 127.0.0.1` in this folder and visit http://127.0.0.1:8000. No build or API key is needed.

The optional Docker image serves the site with Nginx. Build with `docker build -t nkechi-portfolio .` and run with `docker run --rm -p 127.0.0.1:8080:80 nkechi-portfolio`.

The layout workflow checks five screen widths, local images, navigation targets, project filters and expanding project notes. To run it locally with Chrome and Node installed, run `npm install --no-save playwright-core@1.55.0` followed by `node tests/layout.cjs`.
