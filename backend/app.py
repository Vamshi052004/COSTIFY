from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
import bcrypt
import jwt
import datetime
from functools import wraps
from bson import ObjectId

app = Flask(__name__)
CORS(app)

SECRET_KEY = "costify_secret_key"

client = MongoClient("mongodb://localhost:27017/")
db = client["costify"]

users = db["users"]
components = db["components"]
carts = db["carts"]
orders = db["orders"]

# ================= JWT =================
def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get("Authorization")

        if not token:
            return jsonify({"message": "Token missing"}), 401

        try:
            data = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        except:
            return jsonify({"message": "Invalid token"}), 401

        return f(data, *args, **kwargs)

    return decorated


# ================= REGISTER =================
@app.route('/register', methods=['POST'])
def register():
    data = request.json

    hashed_pw = bcrypt.hashpw(
        data['password'].encode('utf-8'),
        bcrypt.gensalt()
    )

    users.insert_one({
        "username": data['username'],
        "name": data['name'],
        "phone": data['phone'],
        "password": hashed_pw,
        "role": "user"
    })

    return jsonify({"message": "User Registered"})


# ================= LOGIN =================
@app.route('/login', methods=['POST'])
def login():
    data = request.json

    user = users.find_one({"username": data['username']})

    if user and bcrypt.checkpw(
        data['password'].encode('utf-8'),
        user['password']
    ):
        token = jwt.encode({
            "username": user['username'],
            "role": user.get("role", "user"),
            "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=2)
        }, SECRET_KEY, algorithm="HS256")

        return jsonify({
            "message": "success",
            "token": token,
            "role": user.get("role", "user")
        })

    return jsonify({"message": "fail"})


# ================= COMPONENTS =================
@app.route('/components', methods=['GET'])
def getComponents():
    data = []

    for c in components.find():
        data.append({
            "_id": str(c["_id"]),
            "name": c['name'],
            "category": c['category'],
            "price": c['price']
        })

    return jsonify(data)


@app.route('/addComponent', methods=['POST'])
@token_required
def addComponent(current_user):

    if current_user['role'] != "admin":
        return jsonify({"message": "Access denied"}), 403

    data = request.json

    components.insert_one({
        "name": data['name'],
        "category": data['category'],
        "price": data['price']
    })

    return jsonify({"message": "Component Added"})


@app.route('/deleteComponent/<id>', methods=['DELETE'])
@token_required
def delete_component(current_user, id):

    if current_user['role'] != "admin":
        return jsonify({"message": "Access denied"}), 403

    components.delete_one({"_id": ObjectId(id)})

    return jsonify({"message": "Component Deleted"})


@app.route('/updateComponent/<id>', methods=['PUT'])
@token_required
def update_component(current_user, id):

    if current_user['role'] != "admin":
        return jsonify({"message": "Access denied"}), 403

    data = request.json

    components.update_one(
        {"_id": ObjectId(id)},
        {"$set": {"price": data["price"]}}
    )

    return jsonify({"message": "Component Updated"})


# ================= CART =================
@app.route('/saveCart', methods=['POST'])
@token_required
def save_cart(current_user):

    data = request.json

    carts.update_one(
        {"username": current_user['username']},
        {"$set": {"items": data["items"]}},
        upsert=True
    )

    return jsonify({"message": "Cart Saved"})


@app.route('/getCart', methods=['GET'])
@token_required
def get_cart(current_user):

    cart = carts.find_one({"username": current_user['username']})

    if not cart:
        return jsonify({"items": []})

    return jsonify({
        "items": cart.get("items", [])
    })


# ================= ORDERS =================
@app.route('/placeOrder', methods=['POST'])
@token_required
def place_order(current_user):

    data = request.json

    orders.insert_one({
        "username": current_user['username'],
        "items": data["items"],
        "total": data["total"],
        "status": "Pending",
        "created_at": datetime.datetime.utcnow()
    })

    return jsonify({"message": "Order Placed"})


@app.route('/myOrders', methods=['GET'])
@token_required
def my_orders(current_user):

    user_orders = list(orders.find({
        "username": current_user['username']
    }))

    for o in user_orders:
        o["_id"] = str(o["_id"])

    return jsonify(user_orders)


@app.route('/allOrders', methods=['GET'])
@token_required
def all_orders(current_user):

    if current_user['role'] != "admin":
        return jsonify({"message": "Access denied"}), 403

    all_orders = list(orders.find())

    for o in all_orders:
        o["_id"] = str(o["_id"])

    return jsonify(all_orders)


@app.route('/updateOrder/<id>', methods=['PUT'])
@token_required
def update_order(current_user, id):

    if current_user['role'] != "admin":
        return jsonify({"message": "Access denied"}), 403

    data = request.json

    orders.update_one(
        {"_id": ObjectId(id)},
        {"$set": {"status": data["status"]}}
    )

    return jsonify({"message": "Status Updated"})


# ================= RUN =================
if __name__ == "__main__":
    app.run(debug=True)