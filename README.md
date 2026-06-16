# BigQuery Release Notes App (Dan-event-talks-app)

A modern, lightweight web application that aggregates and displays the latest [Google Cloud BigQuery Release Notes](https://cloud.google.com/bigquery/docs/release-notes). Built with a Python Flask backend and a Vanilla HTML/CSS/JS frontend featuring a premium glassmorphism design.

## ✨ Features

- **Live Feed Aggregation**: Automatically fetches and parses the official BigQuery Release Notes XML feed.
- **Asynchronous Loading**: Retrieves data in the background using the Fetch API, complete with a loading spinner and staggered entrance animations.
- **Premium UI/UX**: Features a dynamic, animated background and sleek "frosted glass" cards (glassmorphism).
- **Social Sharing**: One-click Twitter integration to instantly share specific updates with pre-populated text and hashtags.

## 🛠️ Technologies Used

### Backend (Server-Side)
- **Python 3**: Core language.
- **Flask**: Lightweight web framework for serving the app and proxying API requests.
- **Requests**: For fetching the external XML feed.
- **Feedparser**: For parsing the XML data into clean, structured JSON.

### Frontend (Client-Side)
- **HTML5 & CSS3**: Custom-built styling using CSS variables, flexbox, and CSS grid (No external CSS frameworks like Tailwind or Bootstrap).
- **Vanilla JavaScript**: Handles asynchronous API calls, DOM manipulation, and dynamic rendering.

## 🚀 Getting Started

Follow these instructions to run the project locally on your machine.

### Prerequisites
- Python 3.8 or higher installed on your machine.
- Git (optional, for cloning).

### Installation

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone https://github.com/Qwadjou-dan/Dan-event-talks-app.git
   cd Dan-event-talks-app
   ```

2. **Create a virtual environment**:
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows use: venv\Scripts\activate
   ```

3. **Install the dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the Flask application**:
   ```bash
   python app.py
   ```

5. **View the app**:
   Open your browser and navigate to [http://localhost:5000](http://localhost:5000)

## 🏗️ Architecture & Flow

The application follows a classic Client-Server model to bypass browser CORS restrictions that occur when fetching external XML feeds directly.

1. **Client**: The browser requests `/api/notes`.
2. **Server (Proxy)**: The Flask backend intercepts this request, securely reaches out to `docs.cloud.google.com` to download the XML feed, and parses it into JSON.
3. **Response**: The JSON data is sent back to the browser.
4. **Render**: Vanilla JavaScript dynamically generates the HTML components and animates them onto the screen.
