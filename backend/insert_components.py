from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["costify"]

data = [
  {"name":"Arduino Uno","category":"Microcontroller","price":500},
  {"name":"Arduino Nano","category":"Microcontroller","price":300},
  {"name":"Arduino Mega","category":"Microcontroller","price":900},
  {"name":"Raspberry Pi 4","category":"Microcontroller","price":4500},
  {"name":"ESP8266 WiFi Module","category":"Communication","price":250},
  {"name":"ESP32","category":"Communication","price":400},
  {"name":"Bluetooth Module HC-05","category":"Communication","price":300},
  {"name":"NRF24L01 Module","category":"Communication","price":220},
  {"name":"GSM Module SIM800L","category":"Communication","price":650},
  {"name":"Zigbee Module","category":"Communication","price":1200},

  {"name":"Ultrasonic Sensor","category":"Sensor","price":150},
  {"name":"IR Sensor","category":"Sensor","price":100},
  {"name":"DHT11 Temperature Sensor","category":"Sensor","price":180},
  {"name":"DHT22 Sensor","category":"Sensor","price":300},
  {"name":"LDR Sensor","category":"Sensor","price":50},
  {"name":"Gas Sensor MQ2","category":"Sensor","price":200},
  {"name":"Soil Moisture Sensor","category":"Sensor","price":120},
  {"name":"Rain Sensor","category":"Sensor","price":140},
  {"name":"Touch Sensor","category":"Sensor","price":80},
  {"name":"Sound Sensor","category":"Sensor","price":90},

  {"name":"Relay Module","category":"Module","price":120},
  {"name":"4 Channel Relay Module","category":"Module","price":250},
  {"name":"Motor Driver L298N","category":"Module","price":180},
  {"name":"Motor Driver L293D","category":"Module","price":150},
  {"name":"LCD 16x2 Display","category":"Display","price":200},
  {"name":"OLED Display","category":"Display","price":350},
  {"name":"7 Segment Display","category":"Display","price":60},
  {"name":"Dot Matrix Display","category":"Display","price":220},
  {"name":"TFT Display","category":"Display","price":500},
  {"name":"Nextion Display","category":"Display","price":1500},

  {"name":"Servo Motor","category":"Actuator","price":200},
  {"name":"DC Motor","category":"Actuator","price":180},
  {"name":"Stepper Motor","category":"Actuator","price":350},
  {"name":"Linear Actuator","category":"Actuator","price":1200},
  {"name":"Solenoid Valve","category":"Actuator","price":500},

  {"name":"Breadboard","category":"Basic Components","price":100},
  {"name":"Jumper Wires","category":"Basic Components","price":80},
  {"name":"Resistor Kit","category":"Basic Components","price":150},
  {"name":"Capacitor Kit","category":"Basic Components","price":180},
  {"name":"Diode Pack","category":"Basic Components","price":120},
  {"name":"Transistor Kit","category":"Basic Components","price":200},
  {"name":"LED Pack","category":"Basic Components","price":50},
  {"name":"Push Button","category":"Basic Components","price":20},
  {"name":"Potentiometer","category":"Basic Components","price":30},
  {"name":"Voltage Regulator","category":"Basic Components","price":40},

  {"name":"Power Supply Module","category":"Power","price":250},
  {"name":"Lithium Battery","category":"Power","price":300},
  {"name":"Battery Holder","category":"Power","price":60},
  {"name":"SMPS Power Supply","category":"Power","price":600},
  {"name":"Solar Panel","category":"Power","price":800}
]

db.components.insert_many(data)

print("Components inserted successfully")