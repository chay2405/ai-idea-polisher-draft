from flask import Flask, request, jsonify
from transformers import T5Tokenizer, T5ForConditionalGeneration

app = Flask(__name__)

# ----------------------------
# Load model
# ----------------------------
MODEL_NAME = "google/flan-t5-large"
print(f"Loading model ({MODEL_NAME})... Please wait")
tokenizer = T5Tokenizer.from_pretrained(MODEL_NAME)
model = T5ForConditionalGeneration.from_pretrained(MODEL_NAME)
print("Model loaded successfully!\n")

# ----------------------------
# Helper function
# ----------------------------
def generate_text(prompt, max_length=250, num_return_sequences=3):
    input_ids = tokenizer.encode(prompt, return_tensors="pt", truncation=True, max_length=512)
    outputs = model.generate(
        input_ids,
        max_length=max_length,
        num_beams=5,
        num_return_sequences=num_return_sequences,
        temperature=0.75,
        top_p=0.9,
        no_repeat_ngram_size=2,
        early_stopping = True
    )
    candidates = [tokenizer.decode(o, skip_special_tokens=True).strip() for o in outputs]
    keywords = ["AI", "platform", "app", "solution", "users", "benefit"]
    def score(text):
        return sum(text.count(k) for k in keywords) + len(text.split())
    best_candidate = max(candidates, key=score)
    best_candidate = ' '.join(dict.fromkeys(best_candidate.split()))
    best_candidate = best_candidate[0].upper() + best_candidate[1:]
    return best_candidate

# ----------------------------
# Endpoints
# ----------------------------
@app.route("/polish", methods=["POST"])
def polish_idea():
    data = request.get_json()
    idea = data.get("idea", "").strip()
    if not idea:
        return jsonify({"error": "No idea provided"}), 400

    prompt = f"""
Act as a top-tier business strategist and creative writer.
Your task is to critically analyze and polish the following idea to make it clear, compelling, and ready for presentation or pitching.

Steps:
1. Identify the core concept of the idea.
2. Highlight potential weaknesses or vague parts.
3. Propose concrete improvements.
4. Rewrite the idea in a concise, engaging, and professional form.

Idea: {idea}

Output: Provide the final polished idea in 2-3 sentences, making it sound innovative and professional.

Refined and polished output:

"""
    result = generate_text(prompt)
    return jsonify({"polished_idea": result})

@app.route("/name", methods=["POST"])
def generate_name():
    data = request.get_json()
    idea = data.get("idea", "").strip()
    if not idea:
        return jsonify({"error": "No idea provided"}), 400

    prompt = f"""
You are a creative branding AI. Generate 3 unique, catchy, and brandable startup names for the following idea.
Do not use generic words. Make them memorable.

Example:
Idea: A mobile app that helps users track water intake.
Startup Names:
1. AquaTrack
2. HydroBuddy
3. DrinkSmart

Now create names for this idea:
{idea}
Startup Names:
"""
    result = generate_text(prompt, max_length=100)
    return jsonify({"startup_names": result})

@app.route("/tagline", methods=["POST"])
def generate_tagline():
    data = request.get_json()
    idea = data.get("idea", "").strip()
    if not idea:
        return jsonify({"error": "No idea provided"}), 400

    prompt = f"""
You are a marketing AI. Write 3 catchy and inspiring taglines (under 10 words each) for the following startup idea.
Do NOT repeat the idea. Make them appealing and memorable.

Example:
Idea: A mobile app that helps users track water intake.
Taglines:
1. Stay Hydrated, Stay Healthy
2. Your Daily Water Companion
3. Drink Smart, Live Better

Now create taglines for this idea:
{idea}
Taglines:
"""
    result = generate_text(prompt, max_length=80)
    return jsonify({"taglines": result})

# ----------------------------
# Run server
# ----------------------------
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=False)