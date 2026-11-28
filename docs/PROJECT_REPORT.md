# PAWHOME – PET ADOPTION PORTAL
## Capstone Project Report (Draft)

### Abstract
PawHome is a web-based pet adoption portal developed using the MERN stack. It connects adopters with animal shelters through a central platform. Shelters can publish pet profiles, adopters can search and favourite pets and submit adoption applications, and shelters can review applications. Role-based access control separates adopter, shelter and administrator functions.

### Problem Statement
Information about adoptable pets can be distributed across different sources, making it difficult for potential adopters to discover pets and for shelters to manage enquiries consistently. PawHome provides a single portal for listings and adoption application tracking.

### Objectives
1. Provide a searchable catalogue of adoptable pets.
2. Allow shelters to create and maintain pet listings.
3. Allow adopters to favourite pets and apply for adoption.
4. Track application decisions using pending, approved and rejected states.
5. Provide shelter-level adoption and species reports.
6. Secure application access through authentication and role-based authorization.

### Technology Stack
- Frontend: React, React Router, Context API, Fetch API
- Backend: Node.js, Express
- Database: MongoDB, Mongoose
- Security: bcrypt password hashing, JWT access and refresh tokens
- Testing: Postman

### Modules
**Authentication:** Registration, login, password hashing, access-token authentication and refresh-token rotation.

**Pet management:** Shelter/admin pet creation, update and deletion; public listing, search and filters.

**Adoption:** Adopters submit applications. The associated shelter can approve or reject pending applications. Approval marks the pet adopted and closes other pending applications for that pet.

**Favourites:** Adopters can save and remove pets from their personal list.

**Analytics:** Shelter dashboard groups pets by species and approved applications by month using MongoDB aggregation.

**Administration:** Admin overview, user list and role management.

### Database Collections
User, Pet, Application and Favourite. References connect pets to shelters, applications to adopters/pets/shelters, and favourites to users/pets. Unique indexes prevent duplicate applications for the same adopter/pet and duplicate favourites.

### Testing
Use the included Postman collection. Test successful registration/login, unauthorized protected-route access, role restrictions, pet CRUD, filters, duplicate applications, application status changes, favourites and aggregation responses. Record actual screenshots and test outcomes after running the project.

### Conclusion
PawHome demonstrates a full-stack adoption workflow with authentication, database relationships, CRUD operations, search, role-based permissions and aggregation reports.

### Future Enhancements
Email notifications, verified shelter profiles, image upload storage, appointment scheduling, adoption follow-up, accessibility improvements and deployment monitoring.
