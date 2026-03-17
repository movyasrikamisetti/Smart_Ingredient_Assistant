from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
from openai import OpenAI

# 🔹 Load environment variables
load_dotenv()

# 🔹 OpenAI client
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# 🔹 Create Flask app
app = Flask(__name__)
CORS(app)

# 🔹 Sample recipe data
recipes = {
    "shawarma": {
        "salt": 5,
        "oil": 10,
        "chicken": 200
    }
}

# 🔹 Rule-based fallback
def check_ingredients(recipe_name, user_ingredients):
    result = {}
    correct_ingredients = recipes.get(recipe_name, {})

    for item, correct_value in correct_ingredients.items():
        user_value = user_ingredients.get(item, 0)

        if user_value > correct_value:
            result[item] = "Too much"
        elif user_value < correct_value:
            result[item] = "Too little"
        else:
            result[item] = "Perfect"

    return result

# 🔹 AI Analysis (FIXED)
def ai_analysis(recipe, user_data):
    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {
                    "role": "user",
                    "content": f"""
You are a cooking assistant.

Recipe: {recipe}
User ingredients: {user_data}

Give short and simple suggestions:
- What is too much
- What is too little
- How to improve taste
"""
                }
            ]
        )

        return response.choices[0].message.content.strip()

    except Exception as e:
        print("AI Error:", e)
        return "AI not available, using basic analysis."

# 🔹 API route
@app.route('/analyze', methods=['POST'])
def analyze():
    try:
        data = request.json

        recipe_name = data.get("recipe", "").lower()  # FIX: lowercase
        user_ingredients = data.get("ingredients", {})

        basic_result = check_ingredients(recipe_name, user_ingredients)
        ai_result = ai_analysis(recipe_name, user_ingredients)

        return jsonify({
            "basic_analysis": basic_result,
            "ai_analysis": ai_result
        })

    except Exception as e:
        print("Server Error:", e)
        return jsonify({"error": "Something went wrong"}), 500

# 🔹 Run server
if __name__ == '__main__':
    app.run(debug=True)