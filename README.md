# StudyFlow — Student Productivity Dashboard

A responsive student dashboard built using HTML, CSS and vanilla JavaScript. It stores tasks, daily goals and study notes in browser Local Storage.

## Features
- Add, edit, delete and search tasks
- Filter all, pending, completed and overdue tasks
- Mark tasks complete and track progress
- Set subject, due date, priority and task details
- Add/check/delete daily goals
- Save and delete study notes
- Statistics: total, completed, pending and completion percentage
- Responsive sidebar and mobile layout
- Data persists after refreshing the same browser

## Run the project
1. Extract the ZIP file.
2. Open the `Student_Productivity_Dashboard` folder.
3. Double-click `index.html`, or open the folder in VS Code and use Live Server.
4. Add a task, goal and note, then refresh to check Local Storage persistence.

## Project structure
```text
Student_Productivity_Dashboard/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

## Storage note
This project uses browser Local Storage. Data is stored on the current browser/device and is not automatically shared across browsers or devices. Clearing browser site data can remove saved information. Do not store passwords or sensitive personal information in this demo.

## GitHub Pages deployment
1. Create a GitHub repository, e.g. `student-productivity-dashboard`.
2. Upload `index.html`, `css/`, `js/` and `README.md` (upload the extracted files, not only the ZIP).
3. Open repository Settings → Pages.
4. Under Build and deployment, select Deploy from a branch.
5. Choose branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish and open the provided URL.

## Short project report
**Project title:** StudyFlow — Student Productivity Dashboard

**Problem statement:** Students often manage assignments, study goals and personal notes in separate places. This can make it difficult to prioritise tasks and monitor daily progress.

**Objective:** Develop a responsive browser-based dashboard that brings task management, daily goals, study notes and productivity statistics into one place.

**Technology used:** HTML5 for structure, CSS3 for responsive styling, JavaScript for application logic and browser Local Storage for persistent client-side data.

**Implementation:** JavaScript handles task creation, editing, deletion, searching, filtering and completion. Daily goals can be added, checked off and removed. Study notes can be saved and deleted. The dashboard calculates total, completed and pending tasks and displays a completion percentage. All records are serialised as JSON and saved in Local Storage.

**Testing:** Add several tasks with different due dates and priorities; edit and delete a task; search by task or subject; test each filter; mark tasks complete; add and complete daily goals; save and delete notes; refresh the page and confirm the data remains.

**Limitations:** Local Storage is specific to the browser and device. There is no account login, cloud synchronisation or shared database.

**Conclusion:** StudyFlow provides a simple, responsive study-planning space that helps students organise tasks, notes and goals while monitoring their progress.

**Live URL:** Add your GitHub Pages URL after publishing.
**GitHub repository:** Add your repository URL.
