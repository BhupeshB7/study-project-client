# Study Project Client

This is a web application built with React. It has login/register pages, dark and light theme options, and many pre-built UI components.

---

## What This Project Has

- User Login and Registration pages
- Dark mode and Light mode theme switching
- Multiple pages with navigation
- Responsive design that works on mobile and desktop
- Ready-to-use buttons, forms, tables, and other UI components
- Country, State, and City selection dropdowns
- Date and time utilities
- Toast notifications for showing messages

---

## What You Need to Install First

Before starting, you need to install these programs on your computer:

### 1. Install Node.js

- Go to https://nodejs.org/
- Download the LTS version (recommended for most users)
- Run the installer and follow the steps
- This will also install npm (Node Package Manager) automatically

### 2. Install Git (Optional - only needed if downloading from GitHub)

- Go to https://git-scm.com/
- Download Git for your operating system
- Run the installer with default settings

### 3. Install a Code Editor (Recommended)

- Download VS Code from https://code.visualstudio.com/
- This will help you view and edit the code easily

### How to Check if Node.js is Installed

Open Command Prompt (Windows) or Terminal (Mac/Linux) and type:

```bash
node --version
npm --version
```

If you see version numbers, you're good to go!

---

## How to Get This Project on Your Computer

You have two options:

### Option 1: Download as ZIP (Easiest Way)

1. Go to the project page on GitHub
2. Click the green "Code" button
3. Click "Download ZIP"
4. Extract the ZIP file to a folder on your computer
5. Remember where you saved it

### Option 2: Using Git Clone (Recommended)

If you have Git installed, follow these detailed steps:

**Step 1: Get the Project URL**

- Copy the Url
```bash
https://github.com/BhupeshB7/study-project-client
```

**Step 2: Open Command Prompt or Terminal**

Windows:

- Press `Windows Key + R`
- Type `cmd` and press Enter

Mac/Linux:

- Press `Command + Space` (Mac) or `Ctrl + Alt + T` (Linux)
- Type `terminal` and press Enter

**Step 3: Choose Where to Save the Project**

Decide where you want to save the project. Common locations:

- Desktop: `cd Desktop`
- Documents: `cd Documents`
- Custom folder: `cd C:/MyProjects` (Windows) or `cd ~/MyProjects` (Mac/Linux)

Type the command and press Enter:

```bash
cd Desktop
```

**Step 4: Clone the Project**

Type this command (replace the URL with your copied URL):

```bash
git clone https://github.com/username/study-project-client.git
```

Press Enter. You'll see something like:

```
Cloning into 'study-project-client'...
remote: Counting objects: 100% (50/50), done.
remote: Compressing objects: 100% (40/40), done.
Receiving objects: 100% (50/50), done.
```

**Step 5: Enter the Project Folder**

Once cloning is complete, navigate into the project folder:

```bash
cd study-project-client
```

Now you're inside the project and ready to install packages!

---

## How to Run This Project

Follow these steps carefully:

### Step 1: Open Command Prompt or Terminal

**Windows:**

- Press `Windows Key + R`
- Type `cmd` and press Enter

**Mac:**

- Press `Command + Space`
- Type `terminal` and press Enter

### Step 2: Navigate to the Project Folder

Type this command (replace the path with where you saved the project):

```bash
cd path/to/study-project-client
```

Example:

```bash
cd Desktop/study-project-client
```

### Step 3: Install All Required Packages

Type this command and press Enter:

```bash
npm install
```

This will download all necessary files. It might take 2-5 minutes. Wait until you see "done" or your command prompt appears again.

### Step 4: Create Environment File

1. In the project folder, create a new file called `.env`
2. Open it with Notepad or any text editor
3. Add this line:
   ```
   VITE_API_BASE_URL=http://localhost:4000/api
   ```
4. Save the file

**Note:** This tells the project where your backend server is located.

### Step 5: Start the Project

Type this command:

```bash
npm run dev
```

You should see something like:

```
Local: http://localhost:5173/
```

### Step 6: Open in Browser

1. Open your web browser (Chrome)
2. Type this in the address bar: `http://localhost:5173`
3. Press Enter

You should now see the application running!

---

## How to Stop the Project

In the Command Prompt/Terminal window, press:

- `Ctrl + C` (Windows/Linux)
- `Command + C` (Mac)

Then type `y` if asked to confirm.

---

## Project Folder Structure Explained

Here's what each folder contains:

```
study-project-client/
│
├── public/
│   └── images/                - Put your image files here
│
├── src/                       - All your code goes here
│   │
│   ├── components/            - Reusable pieces of the website
│   │   ├── auth/              - Login and Register pages
│   │   ├── layouts/           - Page layouts (header, sidebar, etc.)
│   │   ├── ui/                - Buttons, inputs, cards, etc.
│   │   └── id-card/           - ID card related components
│   │
│   ├── pages/                 - Different pages of your website
│   │
│   ├── routes/                - Defines which page shows when
│   │
│   ├── hooks/                 - Special React functions
│   │   ├── theme-provider.jsx - Manages dark/light theme
│   │   └── use-mobile.hook.js - Detects if user is on mobile
│   │
│   ├── config/                - Configuration settings
│   │   └── api.js             - Backend server connection setup
│   │
│   ├── utils/                 - Helper functions
│   │   ├── dayjs.utils.js     - Date formatting functions
│   │   └── debounce.js        - Delays function execution
│   │
│   ├── menus/                 - Sidebar and menu items
│   │
│   ├── App.jsx                - Main application file
│   ├── main.jsx               - Entry point (starts everything)
│   └── index.css              - Global styling
│
├── .env                       - Environment variables (YOU CREATE THIS)
├── package.json               - List of all packages used
├── vite.config.js             - Vite tool configuration
├── tailwind.config.js         - Tailwind CSS configuration
└── index.html                 - Main HTML file

```

### Important Folders to Know:

- **src/components/** - This is where you'll spend most of your time. It has all the UI pieces.
- **src/pages/** - Each file here is a different page on your website.
- **src/routes/** - Controls navigation between pages.
- **src/config/api.js** - If you need to connect to a backend, this file handles it.
- **public/** - Put static files like images here.

---

## Available Commands

Here are the commands you can run:

| Command           | What it does                                          |
| ----------------- | ----------------------------------------------------- |
| `npm install`     | Downloads all required packages (run this first)      |
| `npm run dev`     | Starts the development server (use this while coding) |
| `npm run build`   | Creates final files for deployment                    |
| `npm run preview` | Shows how the final build will look                   |
| `npm run lint`    | Checks your code for errors                           |

---

## Common Problems and How to Fix Them

### Problem 1: "Port 5173 is already in use"

This means another program is using that port.

**Solution:**

- Close any other terminals or applications that might be running the project
- Or use a different port by typing:
  ```bash
  npm run dev -- --port 3000
  ```

### Problem 2: "Cannot find module" or "Module not found"

This means some packages are missing or corrupted.

**Solution:**

1. Delete these folders/files from your project:
   - `node_modules` folder
   - `package-lock.json` file
2. Run `npm install` again

### Problem 3: Project won't start after creating .env file

**Solution:**

- Make sure the `.env` file is in the main project folder (same level as `package.json`)
- Check that it starts with `VITE_` (must be in capital letters)
- After changing `.env`, stop the server (Ctrl+C) and run `npm run dev` again

### Problem 4: "npm is not recognized" error

This means Node.js/npm is not installed properly.

**Solution:**

- Reinstall Node.js from https://nodejs.org/
- Restart your computer after installation
- Try the commands again

---

## What Technologies This Project Uses

If you're curious about what's powering this project:

- **React** - JavaScript library for building user interfaces
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for styling
- **React Router** - For navigating between pages
- **Axios** - For making API calls to backend
- **Zustand** - For managing application state
- **Day.js** - For working with dates and times
- **Radix UI** - For accessible UI components
- **Ant Design** - Additional UI components library

---

## Tips for Beginners

1. **Always run `npm install` first** - This downloads all necessary packages before you start.

2. **Don't close the terminal** - Keep the terminal window open while working. Closing it stops the project.

3. **Save your files** - Changes will show automatically in the browser when you save (Press Ctrl+S).

4. **Start with small changes** - Try changing text in components first, then move to bigger changes.

5. **Check the browser console** - Press F12 in your browser to see errors if something doesn't work.

6. **Read error messages** - They usually tell you exactly what's wrong and which file has the problem.

---

## What to Do If You Want to Add New Features

1. Make sure the project is running (`npm run dev`)
2. Find the relevant component file in the `src/components/` folder
3. Edit the file and save it
4. Check your browser - changes should appear automatically
5. If you add new packages, run `npm install package-name`

---

## Understanding the Code Structure

Think of this project like a house:

- **index.html** - The main door (entry point)
- **main.jsx** - The foundation (starts everything)
- **App.jsx** - The blueprint (main structure)
- **components/** - Individual rooms (each serves a purpose)
- **pages/** - Different floors (different sections)
- **routes/** - Hallways (connects everything)
- **public/** - The garage (stores static files)

---

That's it! You now have everything you need to run and understand this project. If you get stuck, read the error messages carefully - they're usually helpful!
