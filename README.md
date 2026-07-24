# Cari Kart

A React + TypeScript application developed for managing customer (Cari) records. The project provides CRUD operations, form validation, filtering, and group selection using JSON Server as a mock REST API.

## Technologies

- React
- TypeScript
- Vite
- React Router
- Axios
- Formik
- Yup
- SCSS
- JSON Server

## Features

- List customer records
- Create new customer records
- Update existing records
- Delete customer records
- Search and filtering
- Form validation
- Success and error notifications

## Installation

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd cari-kart
npm install
```

## Running the Project

The application requires **both** the Vite development server and JSON Server.

### 1. Start JSON Server

Open the first terminal and run:

```bash
npm run server
```

This starts the mock REST API at:


### 2. Start the React application

Open a second terminal and run:

```bash
npm run dev
```


> **Important:** If `npm run server` is not running, the application cannot load customer and group data and API requests will fail.


