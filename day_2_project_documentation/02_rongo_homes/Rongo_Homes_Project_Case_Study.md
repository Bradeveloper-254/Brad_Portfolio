# Rongo Homes — Project Case Study

**Project type:** Student accommodation web application  
**Developer:** Bradley Minyata (solo developer)  
**Repository:** [github.com/Bradeveloper-254/rongo-homes](https://github.com/Bradeveloper-254/rongo-homes)

## 1. Background
Rongo Homes is a web application intended to connect students around Rongo University with property owners and caretakers. It aims to centralize accommodation discovery and provide role-specific workflows for students, property providers and administrators.

## 2. Problem
Students searching for accommodation may struggle to find reliable property information and connect with owners. Property providers also need an organized way to present and manage accommodation listings.

## 3. Proposed solution
Rongo Homes provides a Django-powered platform with student, owner/caretaker and administrator roles. The stated product rule is that a property's location can be visible while identifying/contact details remain restricted until the required payment unlocks access. Verify the running application's payment and server-side access-control behavior before describing this gate as fully implemented.

## 4. System architecture
- **Presentation:** Django templates with HTML, CSS and JavaScript.
- **Application:** Python/Django project with modular apps visible in the repository: accounts, properties, owner_dashboard, payments, notifications, reviews, reports and admin_panel.
- **Data:** MongoDB accessed through MongoEngine/PyMongo, based on the established development configuration. Confirm live deployment settings before describing production architecture.
- **Supporting components:** Django authentication, environment configuration, Pillow image support, Gunicorn and WhiteNoise dependencies.

## 5. Technologies
Python, Django 6.1, MongoDB, MongoEngine, PyMongo, HTML, CSS, JavaScript, Django templates, Pillow, python-dotenv, Gunicorn and WhiteNoise.

## 6. Features and implementation
The repository contains modules for accounts, properties, owner dashboard, payments, notifications, reviews, reports and administration. The developer reports that the application is working. The existence of a module does not by itself prove that every user-facing workflow is complete; capture evidence for each feature before listing it as fully functional.

## 7. Individual contribution
Bradley Minyata developed Rongo Homes independently. His work includes the Django application structure, database integration, accommodation workflows, implementation and testing.

## 8. Challenges
Engineering considerations include designing role-specific workflows, connecting Django with MongoDB through MongoEngine, controlling when identifying property/contact details become visible, validating payment-related access rules, and testing authentication and authorization.

## 9. Evidence and repository
Capture a fresh walkthrough showing the homepage, student registration/login, accommodation browsing, property details, owner dashboard, property creation/editing, payment/contact unlock and admin interface. Use synthetic listings and accounts; redact private contact and payment information.

- [Rongo Homes source repository](https://github.com/Bradeveloper-254/rongo-homes)

## 10. Status and next steps
The developer reports that Rongo Homes is working. The repository includes modular Django apps and requirements specifying Django 6.1, MongoEngine and PyMongo. Its current README contains a security-audit checklist, so the portfolio should include a functional walkthrough and documented security review. Verify role permissions, payment gating, image upload validation and production database settings before public presentation.
