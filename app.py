from flask import Flask, render_template, request, jsonify
import os

app = Flask(__name__)

expenses = []
expense_id_counter = 1

def calculate_total_expenses():
    total = 0
    for expense in expenses:
        total += expense['amount']
    return total

@app.route("/")
def index():
    total = calculate_total_expenses()
    return render_template("index.html", expenses=expenses, total_expenses=total)

@app.route("/add_expense", methods=["POST"])
def add_expense():
    global expense_id_counter
    data = request.get_json()
    name = data.get('name')
    amount_str = data.get('amount')
    category = data.get('category')

    if not name or not amount_str or not category:
        return jsonify({"error": "Missing required fields"}), 400

    try:
        amount = float(amount_str)
    except ValueError:
        return jsonify({"error": "Amount must be a valid number"}), 400

    new_expense = {
        "id": expense_id_counter,
        "name": name,
        "amount": amount,
        "category": category
    }
    expenses.append(new_expense)
    expense_id_counter += 1

    total = calculate_total_expenses()

    return jsonify({
        "new_expense": new_expense,
        "current_expenses": expenses,
        "total_expenses": total
    }), 201

if __name__ == "__main__":
    app.run(port=int(os.environ.get("PORT", 5000)), debug=True)