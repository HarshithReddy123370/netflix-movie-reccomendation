# NexFlix | Movie Recommendation AI

A premium, web-based movie recommendation system built with **Flask (Python)** on the backend and a stunning, cinema-inspired **HTML/CSS/JS** glassmorphism User Interface on the frontend. 

The application dynamically parses a local movie dataset, filters by genre, and serves recommendations seamlessly into aesthetic, Netflix-like movie cards.

![NexFlix UI](https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80) 

## ✨ Features

* **Authentic Netflix Aesthetics:** Glassmorphism UI, elegant fade-in animations, deep reds, and cinematic dark mode gradients.
* **Live Dataset Parser:** Uses `pandas` to read straight from your local `.csv` dataset. It populates movie titles, release years, dynamic fallback images, and official plot descriptions automatically!
* **Category Tag Filtering:** Navigate through genres perfectly. Clicking 'Comedy' or 'Action' will trigger the backend to immediately scour your dataset for matching genres.
* **Instant Watch Connectivity:** Every recommended movie has a glowing "Watch on Netflix" button that uses an encoded search query to pipe the user directly to the movie on actual Netflix.
* **API Architecture:** Clean separation of concerns. The ML logic is isolated inside a simple Python function, whilst the UI securely talks to it via Flask RESTful `POST /api/recommend` requests.

---

## 🚀 Getting Started

### Prerequisites

You only need **Python 3.x** installed. The required third-party libraries are outlined in the requirements file.

### Installation & Setup

1. **Clone the project / Ensure all files are downloaded:**
   Make sure `app.py`, `movie_titles.csv` (or your chosen dataset), and the `static/` and `templates/` folders are all in the same directory.

2. **Install the dependencies:**
   Wait for `pandas`, `Flask`, etc., to quickly install:
   ```bash
   pip install -r requirements.txt
   ```

3. **Boot the Server:**
   ```bash
   python app.py
   ```
   *(Ensure you do not have multiple instances running on the same port!)*

4. **Launch the Web App:**
   Open your preferred web browser and go to:  
   👉 **http://127.0.0.1:5000**

---

## 🧠 Future ML Integration

The project is currently wired specifically for seamless integration with real Machine Learning models! 

Right now, the `get_movie_recommendations()` function situated inside `app.py` simply isolates the categories randomly. Whenever you finish training your actual predictive collaborative filtering logic or cosine similarity matrix in your Jupyter Notebook (`Untitled79.ipynb`), **all you need to do is substitute the `random_sample` line in `app.py` with your `recommend()` function!**

Everything from the loading spinners down to the RESTful API endpoints is already handled.

---
*Created 2026 - NexFlix AI Project*