import bcrypt
from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["costify"]

hashed_pw = bcrypt.hashpw("admin123".encode(), bcrypt.gensalt())

db.users.insert_one({
    "username": "admin",
    "name": "Admin",
    "phone": "9999999999",
    "password": hashed_pw,
    "role": "admin"
})

print("Admin created")