from flask import Flask, request, jsonify, render_template
import time
import pandas as pd
import random
import os

app = Flask(__name__)

# Try to load the dataset
movies_df = None
try:
    if os.path.exists('67f16572a28ad.csv'):
        # The new dataset has headers, so we don't supply 'names'.
        # Assuming standard comma delimiter.
        movies_df = pd.read_csv('67f16572a28ad.csv', encoding='latin-1', on_bad_lines='skip')
        
        # Remove any NaN titles (column name might be 'title' based on your new dataset)
        # Using 'title' (lowercase) because the new dataset header is: show_id,type,title,director...
        movies_df = movies_df.dropna(subset=['title'])
        
        print(f"Loaded {len(movies_df)} movies from dataset!")
except Exception as e:
    print(f"Warning: Could not load 67f16572a28ad.csv: {str(e)}")

# --- MOCK ML INTEGRATION ---
def get_movie_recommendations(category):
    """
    Returns 6 random movies from the dataset to simulate recommendations.
    Replace this logic with an actual ML model.
    """
    time.sleep(0.5) # Simulate slight model processing time
    
    recommendations = []
    
    # If dataset is loaded, pick random movies
    if movies_df is not None and not movies_df.empty:
        
        # Optional: if you want to actually filter by genre when the user clicks a category!
        filtered_df = movies_df
        if category != "All":
            # The column is called 'genres'. We check if it contains our category.
            # Handle NaN genres gracefully
            filtered_df = movies_df[movies_df['genres'].fillna('').str.contains(category, case=False, na=False)]
            
            # If the category doesn't exist or doesn't have enough movies, fall back to all
            if len(filtered_df) < 6:
                filtered_df = movies_df

        # Get 6 random indices
        random_sample = filtered_df.sample(n=min(6, len(filtered_df)))
        
        for _, row in random_sample.iterrows():
            title = str(row['title'])
            
            # Use 'release_year' because of the new dataset's headers
            year = str(row.get('release_year', 'Unknown'))
            if year.endswith('.0'): year = year[:-2]
            
            # Grab actual description from the dataset!
            desc = str(row.get('description', 'A highly rated match for you based on our AI algorithms.'))
            if desc == 'nan': desc = 'A highly rated match for you based on our AI algorithms.'
            
            # Generate a random match percentage between 80% and 99%
            match_pct = random.randint(80, 99)
            
            # Try to grab genres to display on the card
            row_genres = str(row.get('genres', category))
            if row_genres == 'nan': row_genres = category
            
            recommendations.append({
                "title": title,
                "year": year if year != "nan" else "Unknown Year",
                "match": f"{match_pct}%",
                "category": row_genres.split(',')[0], # just show the top genre
                "description": desc[:120] + '...', # Truncate description slightly for the UI
                "image": "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=500&q=60"
            })
    else:
        # Fallback to dummy data if CSV missing or format incorrect
        recommendations = [
            {
                "title": f"The Best of {category} 1",
                "year": "2023",
                "match": "98%",
                "category": category if category != "All" else "Drama",
                "description": "An exciting cinematic journey full of twists.",
                "image": "https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
            }
        ]
        
    # Sort them by match percentage descending
    recommendations.sort(key=lambda x: int(x['match'].replace('%', '')), reverse=True)
    
    return recommendations


@app.route('/')
def home():
    """Renders the main UI."""
    return render_template('index.html')

@app.route('/api/recommend', methods=['POST'])
def recommend():
    """API endpoint to fetch recommendations."""
    try:
        data = request.get_json()
        category = data.get('category', 'All').strip()
            
        # Get recommendations from the model
        recommendations = get_movie_recommendations(category)
        
        return jsonify({
            'success': True,
            'data': recommendations
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

if __name__ == '__main__':
    # Run the Flask app on default port 5000
    app.run(debug=True)
