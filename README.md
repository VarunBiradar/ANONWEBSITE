# Anon eCommerce Full-Stack Migration

A full-stack modern eCommerce platform featuring a robust Java Spring Boot backend and a dynamic, responsive React frontend.

## Features

- **Storefront UI**: Built with React and Vite for blisteringly fast performance.
- **Product & Category Management**: Dynamic loading of products from backend APIs.
- **Robust Backend API**: Powered by Java 17 and Spring Boot 3.
- **Data Persistence**: Configured with Spring Data JPA and an H2 in-memory database for rapid development.
- **Currency Support**: Fully supports localized pricing with INR currency integration.
- **Cross-Origin Configuration**: Streamlined CORS policies to connect the frontend to the backend seamlessly.

## Tech Stack

### Frontend
- **Framework**: React 19 + Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Icons**: React Icons
- **Styling**: Modern CSS

### Backend
- **Framework**: Java Spring Boot 3.2.4
- **Database**: H2 Database (In-Memory)
- **Data Access**: Spring Data JPA
- **Development Tools**: Lombok, Spring Boot DevTools

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v16 or higher)
- [Java 17](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html)
- [Maven](https://maven.apache.org/)

### 1. Setting up the Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Build the project using Maven:
   ```bash
   mvn clean install
   ```
3. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```
4. The backend server will start on `http://localhost:8080`.

### 2. Setting up the Frontend

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the required dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to the URL provided by Vite (usually `http://localhost:5173`).

## Project Structure

```
anon-ecommerce-website-master/
├── backend/                  # Java Spring Boot Backend Code
│   ├── src/main/java         # Backend Source Code (Controllers, Models, Repositories)
│   ├── src/main/resources    # Application Properties, Static Assets
│   └── pom.xml               # Maven Dependencies
├── frontend/                 # React + Vite Frontend Code
│   ├── src/                  # React Components, Pages, Assets
│   └── package.json          # Node Dependencies
├── website-demo-image/       # Screenshots and visual assets
└── index.html                # Original Template HTML
```

## License

This project is open-source and available under the MIT License.
