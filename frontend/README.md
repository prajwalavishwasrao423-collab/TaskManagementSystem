Task Management System

1. Project Title

* Task Management System


2. Project Objective

* To develop a role-based task management application.
* To assign tasks to employees.
* To track task progress.
* To maintain audit history.
* To provide secure authentication using JWT.


3. Technologies Used

Backend

* Python
* Django
* Django REST Framework
* SQLite
* JWT Authentication
* Celery
* Redis

4. frontend
* React.js
* Bootstrap
* Axios
* React Router DOM



4. Modules Implemented

* User Authentication
* User Management
* Task Management
* Comments Module
* Audit Module
* Email Notification Module
* Dashboard Module


 5. Features

* Secure Login
* JWT Authentication
* Role Based Access Control
* Dashboard
* Create Task
* Update Task
* Delete Task
* View Task
* Assign Task
* Add Comments
* Audit Trail
* Email Notification



 6. User Roles

 Admin

* Login
* View Dashboard
* View Users
* Create Users
* Create Tasks
* Assign Tasks
* Update Tasks
* Delete Tasks
* View Audit History
* View Comments

 Manager

* Login
* View Dashboard
* View Employees
* Create Tasks
* Assign Tasks
* Update Tasks
* Delete Tasks
* View Comments

Employee

* Login
* View Assigned Tasks
* Update Task Status
* Add Comments
* View Comments



7. Database Tables

* User
* Task
* Comment
* TaskStatusHistory


 8. User Table

* id
* username
* email
* password
* role



 9. Task Table

* id
* title
* description
* priority
* status
* due_date
* assigned_to
* created_by
* created_at
* updated_at


 10. Comment Table

* id
* task
* user
* comment
* created_at


11. TaskStatusHistory Table

* id
* task
* old_status
* new_status
* changed_by
* changed_at



12. API Endpoints

 Login

* POST /api/v1/login/

 Users

* GET /api/v1/users/

 Tasks

* GET /api/v1/tasks/
* POST /api/v1/tasks/
* PUT /api/v1/tasks/{id}/
* DELETE /api/v1/tasks/{id}/

Comments

* GET /api/v1/tasks/{task_id}/comments/
* POST /api/v1/tasks/{task_id}/comments/



13. Installation Steps

Backend

1. Open Terminal.
2. Navigate to backend folder.
3. Create virtual environment.
4. Activate virtual environment.
5. Install requirements.
6. Run migrations.
7. Start Django server.

Commands:

* cd backend
* python -m venv venv
* venv\Scripts\activate
* pip install -r requirements.txt
* python manage.py migrate
* python manage.py runserver

Backend URL

* http://127.0.0.1:8000/



 Frontend

1. Open another terminal.
2. Navigate to frontend folder.
3. Install dependencies.
4. Start React server.

Commands

* cd frontend
* npm install
* npm start

Frontend URL

* http://localhost:3000/


14. Login Credentials

 Admin

* Username : admin
* Password : Praju24

 Manager

* Username : manager
* Password : manager123

### Employee

* Username : employee1
* Password : employee123


 15. Project Workflow

1. User logs into the system.
2. JWT authentication verifies the credentials.
3. Dashboard opens according to user role.
4. Admin/Manager creates a task.
5. Task is assigned to an employee.
6. Employee updates task status.
7. Employee adds comments.
8. Audit history records every status change.
9. Email notification is sent to the assigned employee.
10. Dashboard updates task statistics automatically.



 16. Future Scope

* File Attachments
* Search Tasks
* Filter Tasks
* Dashboard Charts
* Report Generation
* Deadline Notifications
* Mobile Application



 17. Developed By

* Prajwala
