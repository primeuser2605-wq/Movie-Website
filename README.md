Moviezzz is a clean, modern web app for browsing movies, viewing details, and exploring cast information — all built using Vanilla JS, CSS, and a public movie API.

No frameworks.
No backend.
Just pure front-end magic. ✨

🌟 Features
🔎 Real-Time Search

Instant movie filtering as you type.

🎞️ Movie Cards

Each movie displays:

Title

Poster

Smooth hover animation

📄 Detailed Movie Page

Clicking a movie takes you to a dedicated page showing:

High-quality poster

Overview

Cast list with images & character names

💾 Local Storage Navigation

Selected movie details saved in browser memory — no URL parameters needed.

📱 Fully Responsive

Optimized for desktop, tablets and mobile screens.

🧩 Project Structure
Moviezzz/
│
├── index.html         # Main page (movie list)
├── movie.html         # Individual movie details
├── signin.html        # Placeholder sign-in page
│
├── styles.css         # Global styles
├── script.js          # Fetch + search logic
├── movie.js           # Detail page logic
│
└── README.md          # Project documentation

🔧 Tech Stack
Technology	Used For
HTML5	Page structure
CSS3	Styling, dark UI
JavaScript (ES6)	Logic, API calls
Fetch API	Data retrieval
LocalStorage	Client-side persistence
🚀 Getting Started
1. Clone the repository
git clone https://github.com/your-username/Moviezzz.git

2. Open the project

Simply open:

index.html


in any modern browser.
No server required.

🌐 API Used

Movie data is fetched from:

https://jsonfakery.com/movies/paginated


This returns movie objects containing:

original_title

poster_path

overview

casts[]

other metadata

🖼️ Screenshots
🏠 Home Page

Add screenshot here

![Home Page](screenshots/home.png)

🎬 Movie Detail Page

Add screenshot here

![Movie Details](screenshots/movie-details.png)

👥 Cast Section

Add screenshot here

![Cast](screenshots/cast.png)

🎯 Future Enhancements

⭐ Wish List / Favorites page

🏷️ Genre filtering

🧾 Pagination

🎨 Improved UI transitions

🔐 Authentication for Sign-In

🎞️ Replace fake API with TMDB API

🌙 Light/Dark mode toggle

🤝 Contributing

Contributions are welcome!

Fork the repo

Create your branch:

git checkout -b feature/amazing-feature


Commit changes & push:

git commit -m "Add amazing feature"
git push origin feature/amazing-feature


Open a pull request 🚀

📜 License

This project is licensed under the MIT License.

Feel free to use, modify, and distribute the code.

❤️ Support

If you like the project, consider giving it a ⭐ on GitHub — it motivates further improvements!
