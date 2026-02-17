# Tech Duolingo 📚

A modern, interactive learning platform for mastering technical concepts through gamified MCQ challenges. Built with React and FastAPI, Tech Duolingo helps developers learn and practice essential tech skills in an engaging way.

![React](https://img.shields.io/badge/React-19.2.0-blue?logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-green?logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.9+-yellow?logo=python)
![SQLite](https://img.shields.io/badge/SQLite-Database-lightblue?logo=sqlite)
![License](https://img.shields.io/badge/License-MIT-green)

## 🎯 Features

- **Interactive MCQ Game**: Answer randomized technical questions with instant feedback
- **10-Question Sessions**: Each game session presents 10 unique questions in random order
- **Learning Paths**: Structured learning journeys for Backend, DevOps, Frontend, and Authentication
- **Progress Tracking**: Monitor your scores, accuracy, and learning statistics
- **Admin Panel**: Manage terms, questions, and user progress (Admin only)
- **Role-Based Access**: Separate admin and user interfaces with secure authentication
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Professional UI**: Modern gradient design with smooth animations

## 🏗️ Tech Stack

### Frontend
- **React 19.2.0** - Modern UI library with hooks
- **React Router DOM 6.20.0** - Client-side routing
- **Axios 1.6.0** - HTTP client with JWT interceptors
- **CSS3** - Custom styling with gradients and animations
- **Vite** - Fast build tool and development server

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database operations
- **SQLite** - Lightweight database
- **Python 3.9+** - Backend language
- **JWT** - Secure token-based authentication
- **Bcrypt** - Password hashing

## 📦 Project Structure

```
Tech-Duolingo/
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navigation.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Game.jsx
│   │   │   ├── LearningPath.jsx
│   │   │   ├── AdminPanel.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── Profile.jsx
│   │   ├── styles/
│   │   │   ├── Home.css
│   │   │   ├── Game.css
│   │   │   ├── Navigation.css
│   │   │   ├── Footer.css
│   │   │   └── ...other styles
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
│
├── Backend/
│   ├── routers/
│   │   ├── auth.py
│   │   ├── game.py
│   │   ├── terms.py
│   │   ├── admin.py
│   │   └── users.py
│   ├── model.py
│   ├── database.py
│   ├── schemas.py
│   ├── main.py
│   └── requirements.txt
│
├── LICENSE
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Python 3.9+
- Git

### Backend Setup

1. **Navigate to Backend Directory**
   ```bash
   cd Backend
   ```

2. **Create Virtual Environment**
   ```bash
   # On Windows
   python -m venv venv
   venv\Scripts\activate
   
   # On macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install Dependencies**
   ```bash
   pip install -r requirement.txt
   ```

4. **Run the Backend Server**
   ```bash
   uvicorn main:app --reload --port 8080
   ```
   
   The backend will be available at `http://localhost:8080`
   - API Documentation: `http://localhost:8080/docs`

### Frontend Setup

1. **Navigate to Frontend Directory**
   ```bash
   cd frontend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   
   The frontend will be available at `http://localhost:5173`

4. **Build for Production**
   ```bash
   npm run build
   ```

## 🔐 Authentication

Tech Duolingo uses JWT (JSON Web Token) for secure authentication:

- **Signup**: Create a new account with username, email, and password
- **Login**: Authenticate to get JWT access token
- **Roles**: Two user roles available:
  - **User**: Can play games and track progress
  - **Admin**: Can manage terms, questions, and view user statistics

## 🎮 How to Play

1. **Login/Signup** to your account
2. **Choose a Learning Path** or go directly to Play Game
3. **Answer 10 Questions** from the database
4. **Get Instant Feedback** on each answer
5. **Track Your Progress** on the Profile page
6. **Admin Users** can manage content from the Admin Panel

## 📊 Key Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user
- `POST /api/auth/token` - Login and get JWT token

### Game
- `GET /api/game/question/random` - Get random question
- `POST /api/game/answer/submit` - Submit answer

### User
- `GET /api/user/progress` - Get user statistics
- `GET /api/user` - Get user profile

### Admin (Admin Only)
- `GET /api/terms` - List all terms
- `POST /api/terms/admin/add_term` - Add new term
- `DELETE /api/terms/admin/delete_term/{id}` - Delete term
- `POST /api/admin/questions` - Add questions

## 🎨 Design Features

- **Color Scheme**: Professional emerald green (#10b981) with dark backgrounds
- **Animations**: Smooth cubic-bezier transitions for professional feel
- **Responsive**: Mobile-first design that adapts to all screen sizes
- **Accessibility**: Proper semantic HTML and color contrast ratios
- **Performance**: Optimized loading and caching strategies

## 📈 Database Schema

### Users Table
- id (Primary Key)
- username (Unique)
- email (Unique)
- first_name
- last_name
- role (admin/user)
- hashed_password

### Terms Table
- id (Primary Key)
- name
- definition
- category
- code_snippet
- real_world_example

### Questions Table
- id (Primary Key)
- term_id (Foreign Key)
- category
- question_text
- option_a, option_b, option_c, option_d
- correct_option
- difficulty (easy/medium/hard)

### UserProgress Table
- user_id (Foreign Key)
- score
- total_attempts
- correct_attempts

### QuestionAttempts Table
- user_id (Foreign Key)
- question_id (Foreign Key)
- user_answer
- is_correct
- timestamp

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

## 👥 Contributors

<table>
<tr>
  <td align="center">
    <strong>Ravee Ragul</strong><br>
    <sub>Backend & Play Game Frontend</sub>
  </td>
  <td align="center">
    <strong>Amal</strong><br>
    <sub>Backend & Play Game Frontend</sub>
  </td>
  <td align="center">
    <strong>ragulj</strong><br>
    <sub>Complete Frontend Development</sub>
  </td>
</tr>
<tr>
  <td align="center">
    <strong>HemKishore</strong><br>
    <sub>Complete Frontend Development</sub>
  </td>
  <td align="center">
    <strong>Hemanth</strong><br>
    <sub>Backend & Database Architecture</sub>
  </td>
  <td align="center">
    <strong>Arya</strong><br>
    <sub>Backend & Database Architecture</sub>
  </td>
</tr>
</table>

### Contribution Areas

| Contributor | Role | Key Contributions |
|---|---|---|
| **Ravee Ragul** | Backend & Frontend | FastAPI backend setup, Game logic, Answer validation, Play game UI/UX |
| **Amal** | Backend & Frontend | Authentication system, JWT implementation, Game endpoint optimization, Game component styling |
| **ragulj** | Frontend Lead | Complete React component structure, Routing, Page layouts, Responsive design |
| **HemKishore** | Frontend Lead | UI/UX design, CSS animations, Footer & Navigation, Mobile responsiveness |
| **Hemanth** | Backend Lead | Database architecture, SQLAlchemy models, Admin endpoints, User progress tracking |
| **Arya** | Backend Lead | API endpoint design, Error handling, Database optimization, CORS configuration |

## 🐛 Bug Reports & Feature Requests

Found a bug? Want a new feature? Please open an issue on GitHub with:
- Clear description of the issue
- Steps to reproduce (for bugs)
- Expected vs actual behavior
- Screenshots if applicable

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💡 Future Enhancements

- [ ] Leaderboards and rankings
- [ ] Timed challenges
- [ ] Difficulty levels (Easy, Medium, Hard)
- [ ] Streak counter
- [ ] Email notifications
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] API rate limiting
- [ ] Advanced analytics
- [ ] Certificate generation

## 📞 Support

For support, email us or open an issue on the repository.

## 🙏 Acknowledgments

- React and FastAPI communities for excellent documentation
- All contributors who have helped with ideas, code, and feedback
- Users who test and provide valuable feedback

---

<div align="center">
  <strong>Made with ❤️ by the Tech Duolingo Team</strong><br>
  <em>Master technical concepts, one question at a time</em>
</div>