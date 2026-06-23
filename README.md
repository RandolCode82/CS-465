# CS-465
Project Overview
This full stack web application was built using the MEAN stack (MongoDB, Express, Angular, Node.js). The project includes both a customer‑facing site and a secure administrative SPA, with protected login functionality and full CRUD operations. This README also includes my final course reflection and responses to the required journal prompts.

Architecture
Compare and contrast the types of frontend development used (Express HTML, JavaScript, Angular SPA)
The project used two different frontend approaches, each serving a distinct purpose:

Express HTML — The customer‑facing portion of the site used server‑rendered HTML templates. This approach is straightforward and efficient for static or semi‑static pages. The server handles routing, rendering, and injecting data directly into the views.

JavaScript — JavaScript supported dynamic behavior on the Express pages and enabled asynchronous requests to the API. It acted as the glue between the UI and backend data.

Angular SPA — The administrative interface was built as a single‑page application. Angular handles routing on the client side, updates views without reloading the page, and provides reusable components, services, and modules. This creates a smoother, more responsive user experience.

Contrast:  
Express HTML is server‑driven and page‑refresh‑based, while Angular is client‑driven and stateful. Angular provides a more scalable structure for complex interfaces, whereas Express HTML is simpler and ideal for public‑facing pages that don’t require heavy interactivity.

Why did the backend use a NoSQL MongoDB database?
MongoDB’s document‑based structure aligns naturally with JavaScript objects, making it ideal for a MEAN stack application. Its schema flexibility allowed the project to evolve without rigid migrations. MongoDB also handles nested data well, which simplified storing trip details, user accounts, and admin data.

MongoDB’s JSON‑like documents also integrate cleanly with Express and Angular, reducing the overhead of data transformation.

Functionality
How is JSON different from JavaScript, and how does JSON tie together the frontend and backend?
JSON is a data format—a structured way to represent information using key‑value pairs.

JavaScript is a programming language capable of logic, functions, loops, and interactivity.

JSON acts as the common language between the frontend and backend.
The Angular SPA sends and receives JSON through HTTP requests, and the Express API responds with JSON pulled from MongoDB. This creates a seamless data pipeline across the entire stack.

Instances of refactoring and benefits of reusable UI components
Throughout development, I refactored code to improve clarity, reduce duplication, and increase maintainability. Examples include:

Consolidating repeated API calls into Angular services

Extracting repeated HTML into reusable components

Cleaning up Express controllers to separate logic from routing

Replacing hard‑coded values with configuration files and environment variables

Benefits of reusable UI components:

Faster development when adding new features

Consistent styling and behavior across the application

Easier debugging because logic lives in one place

Improved scalability as the project grows

Reusable components are especially powerful in Angular, where components, modules, and services create a clean, modular architecture.

Testing
Understanding methods, endpoints, and security in a full stack application
API testing required verifying that each endpoint behaved correctly for different HTTP methods:

GET — retrieve data

POST — create new data

PUT — update existing data

DELETE — remove data

Testing became more complex once authentication and authorization were added.
The admin SPA required secure login, meaning:

Endpoints needed JWT‑based protection

Unauthorized requests had to be rejected

Tokens needed to be validated on every protected route

Angular had to store and send tokens securely

This added a layer of difficulty because testing required simulating both authenticated and unauthenticated states. Tools like browser dev tools, Postman, and Angular interceptors helped verify that the security layer worked correctly.

Reflection
How this course helped me reach my professional goals
This course strengthened my confidence as a full stack developer and helped me build a complete, production‑style application from scratch. I gained hands‑on experience with:

Designing and implementing a full stack architecture

Building an Angular SPA with reusable components

Creating and securing RESTful API endpoints

Integrating a NoSQL database

Debugging complex interactions between frontend and backend

Managing authentication and protected routes

These skills directly support my long‑term goal of becoming a professional software engineer. The ability to build, test, and deploy a full stack application makes me a more competitive and marketable candidate in the tech field.
