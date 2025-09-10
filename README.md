# Pro-Kishan Project

This project is a web application for farmers, providing information about crops, weather, and government schemes.

## Getting Started

### Prerequisites

- Python 3.x
- Node.js and npm

### Backend Setup (Django)

1.  Navigate to the `backend-kishan/prokishan` directory.
2.  Install the required Python packages:
    ```bash
    pip install django djangorestframework django-cors-headers
    ```
3.  Apply the database migrations:
    ```bash
    python manage.py migrate
    ```
4.  Load the initial data for the schemes:
    ```bash
    python manage.py load_schemes
    ```
5.  Start the Django development server:
    ```bash
    python manage.py runserver
    ```
    The backend will be running at `http://127.0.0.1:8000/`.

### Frontend Setup (React)

1.  Navigate to the `frountend-kishan/Prokishan` directory.
2.  Install the required npm packages:
    ```bash
    npm install
    ```
3.  Start the React development server:
    ```bash
    npm run dev
    ```
    The frontend will be running at `http://localhost:5173/`.

## Government Schemes for Farmers Page

The "Government Schemes for Farmers" page is available at the `/schemes` route.

### Backend

The backend for the schemes page is a Django app located in `backend-kishan/prokishan/schemes`.

-   **API Endpoint:** The schemes data is available at `/api/schemes/`.
-   **Data:** The data is loaded from a static JSON file at `backend-kishan/prokishan/schemes/data/schemes.json`.
-   **To add new schemes:**
    1.  Add the new scheme data to the `schemes.json` file.
    2.  Run the `load_schemes` management command:
        ```bash
        python manage.py load_schemes
        ```

### Frontend

The frontend is a React component located at `frountend-kishan/Prokishan/src/compnents/SchemesPage.jsx`.

-   **Styling:** The component is styled using Tailwind CSS.
-   **Features:**
    -   Search for schemes by title or description.
    -   Filter schemes by state and type of support (filter options are currently placeholders).
