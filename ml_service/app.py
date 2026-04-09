from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pickle
import numpy as np
import os

app = FastAPI()

# Allow CORS so the React frontend / Node server can communicate with this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the model if it exists
model_path = "crop_model.pkl"
rf_model = None

if os.path.exists(model_path):
    with open(model_path, 'rb') as f:
        rf_model = pickle.load(f)

class CropFeatures(BaseModel):
    N: float
    P: float
    K: float
    temperature: float
    humidity: float
    ph: float
    rainfall: float

@app.get("/")
def read_root():
    return {"message": "Crop Recommendation ML Service is running"}

@app.post("/predict")
def predict_crop(features: CropFeatures):
    if rf_model is None:
        raise HTTPException(status_code=500, detail="Model is not trained/loaded yet.")
    
    # Prepare data for prediction
    input_data = np.array([[
        features.N, 
        features.P, 
        features.K, 
        features.temperature, 
        features.humidity, 
        features.ph, 
        features.rainfall
    ]])
    
    # Predict
    prediction = rf_model.predict(input_data)
    
    return {"recommended_crop": prediction[0]}

