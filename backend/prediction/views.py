import pickle
import pandas as pd
import os
from datetime import datetime

from rest_framework.decorators import api_view
from rest_framework.response import Response
from weather.weather_service import get_weather


# Base directory
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(BASE_DIR, "../crowd_model.pkl")
ENCODER_PATH = os.path.join(BASE_DIR, "../encoders.pkl")
TARGET_ENCODER_PATH = os.path.join(BASE_DIR, "../target_encoder.pkl")
DATASET_PATH = os.path.join(BASE_DIR, "../dataset/train_crowd_data.csv")


# Load ML model
model = pickle.load(open(MODEL_PATH, "rb"))
encoders = pickle.load(open(ENCODER_PATH, "rb"))
target_encoder = pickle.load(open(TARGET_ENCODER_PATH, "rb"))


# -----------------------------
# Crowd Prediction API
# -----------------------------
@api_view(['POST'])
def predict_crowd(request):

    try:

        train = request.data.get("train")
        station = request.data.get("station")
        day = request.data.get("day")

        if not train or not station or not day:
            return Response({"error": "Missing input values"})

        # Get weather
        weather = get_weather(station)

        # Encode input values
        train_encoded = encoders["train"].transform([train])[0]
        station_encoded = encoders["station"].transform([station])[0]
        day_encoded = encoders["day"].transform([day])[0]
        weather_encoded = encoders["weather"].transform([weather])[0]

        # ML prediction
        prediction = model.predict([[train_encoded, station_encoded, day_encoded, weather_encoded]])

        crowd = target_encoder.inverse_transform(prediction)[0]

        suggestion = None

        # Train suggestion logic
        if os.path.exists(DATASET_PATH):

            df = pd.read_csv(DATASET_PATH)

            # filter same station
            station_trains = df[df["station"] == station].copy()

            # remove current train
            station_trains = station_trains[station_trains["train"] != train]

            if not station_trains.empty:

                # convert train time
                station_trains["time_obj"] = pd.to_datetime(
                    station_trains["time"], format="%H:%M"
                )

                # get current time
                now = datetime.now()
                current_time_obj = pd.to_datetime(now.strftime("%H:%M"), format="%H:%M")

                # only future trains
                future_trains = station_trains[
                    station_trains["time_obj"] > current_time_obj
                ]

                if not future_trains.empty:

                    # crowd priority
                    priority_map = {
                        "LOW": 1,
                        "MEDIUM": 2,
                        "HIGH": 3
                    }

                    future_trains["priority"] = future_trains["crowd"].map(priority_map)

                    # sort by crowd then by time
                    future_trains = future_trains.sort_values(
                        ["priority", "time_obj"]
                    )

                    best_train = future_trains.iloc[0]

                    # calculate countdown
                    train_time = datetime.strptime(best_train["time"], "%H:%M")

                    train_time_today = now.replace(
                        hour=train_time.hour,
                        minute=train_time.minute,
                        second=0,
                        microsecond=0
                    )

                    minutes_left = int(
                        (train_time_today - now).total_seconds() / 60
                    )

                    if minutes_left < 0:
                        minutes_left = 0

                    suggestion = {
                        "train": best_train["train"],
                        "time": best_train["time"],
                        "crowd": best_train["crowd"],
                        "minutes_left": minutes_left
                    }

        return Response({
            "train": train,
            "station": station,
            "weather": weather,
            "predicted_crowd": crowd,
            "suggested_train": suggestion
        })

    except Exception as e:
        return Response({"error": str(e)})


# -----------------------------
# Station Crowd Analytics
# -----------------------------
@api_view(['GET'])
def crowd_stats(request):

    try:

        if not os.path.exists(DATASET_PATH):
            return Response({"error": "Dataset not found"})

        df = pd.read_csv(DATASET_PATH)

        stations = df["station"].unique()

        station_names = []
        crowd_values = []

        for st in stations:

            station_rows = df[df["station"] == st]

            high = len(station_rows[station_rows["crowd"] == "HIGH"])
            medium = len(station_rows[station_rows["crowd"] == "MEDIUM"])
            low = len(station_rows[station_rows["crowd"] == "LOW"])

            crowd_score = (high * 3) + (medium * 2) + (low * 1)

            station_names.append(st)
            crowd_values.append(int(crowd_score))

        return Response({
            "stations": station_names,
            "crowd": crowd_values
        })

    except Exception as e:
        return Response({"error": str(e)})


# -----------------------------
# Station List API
# -----------------------------
@api_view(['GET'])
def stations_list(request):

    try:

        if not os.path.exists(DATASET_PATH):
            return Response({"error": "Dataset not found"})

        df = pd.read_csv(DATASET_PATH)

        stations = sorted(df["station"].dropna().unique())

        return Response({
            "stations": stations
        })

    except Exception as e:
        return Response({"error": str(e)})


# -----------------------------
# Peak Hours Detection
# -----------------------------
@api_view(['GET'])
def peak_hours(request):

    try:

        if not os.path.exists(DATASET_PATH):
            return Response({"error": "Dataset not found"})

        df = pd.read_csv(DATASET_PATH)

        time_counts = df["time"].value_counts().sort_values(ascending=False)

        peak_times = time_counts.head(5)

        return Response({
            "times": list(peak_times.index),
            "counts": [int(x) for x in peak_times.values]
        })

    except Exception as e:
        return Response({"error": str(e)})


# -----------------------------
# Timetable API
# -----------------------------
# -----------------------------
# Timetable API
# -----------------------------
@api_view(['GET'])
def timetable(request):

    try:

        if not os.path.exists(DATASET_PATH):
            return Response({"error": "Dataset not found"})

        station = request.GET.get("station")

        df = pd.read_csv(DATASET_PATH)

        # filter station if provided
        if station:
            df = df[df["station"] == station]

        # convert time to datetime for sorting
        df["time_obj"] = pd.to_datetime(df["time"], format="%H:%M")

        # sort by time
        df = df.sort_values("time_obj")

        # convert to AM/PM format
        df["time"] = df["time_obj"].dt.strftime("%I:%M %p")

        data = df[["train","station","time"]].to_dict(orient="records")

        return Response(data)


    except Exception as e:
        return Response({"error": str(e)})