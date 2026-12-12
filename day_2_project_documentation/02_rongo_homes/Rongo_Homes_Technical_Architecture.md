# Rongo Homes — Technical Architecture

## System summary
Rongo Homes is a web application intended to connect students around Rongo University with accommodation providers. The developer reports that the application is working. The repository contains Django app modules for accounts, properties, owner dashboard, payments, notifications, reviews, reports and administration.

## Architecture
1. **Presentation:** Django templates with HTML, CSS and JavaScript.
2. **Application:** Python/Django 6.1 project with modular apps: accounts, properties, owner_dashboard, payments, notifications, reviews, reports and admin_panel.
3. **Data:** MongoDB accessed through MongoEngine/PyMongo, based on the established development configuration. Confirm live deployment settings before describing production architecture.
4. **Supporting components:** Django authentication, environment configuration, Pillow image support, Gunicorn and WhiteNoise dependencies.

## Intended roles and workflow
- **Student:** discover accommodation, review property information and follow the contact-unlock process.
- **Owner/caretaker:** manage property information and listing workflows.
- **Administrator:** oversee platform records and administration.

The stated product rule is that a property's location can be visible while identifying/contact details are restricted until the required payment unlocks access. Verify the current UI and server-side authorization before claiming the payment gate is fully enforced.

## Technologies
Python, Django 6.1, MongoDB, MongoEngine, PyMongo, HTML, CSS, JavaScript, Django templates, Pillow, python-dotenv, Gunicorn and WhiteNoise.

## Source repository
https://github.com/Bradeveloper-254/rongo-homes

## Verification needed
The repository README currently contains a security-audit checklist rather than user-facing product documentation. Capture a fresh walkthrough of student, owner and admin flows. Confirm payment behavior, access control, image-upload validation and production database settings before presenting those areas as complete.
