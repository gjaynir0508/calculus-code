---
title: "IIoT-Enabled Predictive Maintenance System"
summary: "End-to-end streaming predictive maintenance pipeline on NASA CMAPSS sensor data using Eclipse Mosquitto (MQTT), Apache Kafka, a dedicated ML inference service, and a Streamlit dashboard to estimate Remaining Useful Life (RUL)."
category: "AI & Data"
year: "2025"
stack: ["Python", "MQTT", "Apache Kafka", "ML Inference", "Streamlit"]
featured: true
order: 1
repoUrl: "https://github.com/gjaynir0508/iiot-project"
impact: "Real-time Remaining Useful Life (RUL) estimation"
---

## Overview

Built as a course submission for **Industrial Internet of Things** at CBIT (2025) alongside C. Rithesh Reddy, this system collects, streams, and analyzes **NASA CMAPSS** sensor telemetry in real time to estimate equipment **Remaining Useful Life (RUL)** and predict failures proactively.

## Architecture & Pipeline

- **Sensor Ingestion (MQTT):** Collects streaming sensor readings using an **Eclipse Mosquitto** MQTT broker.
- **Event Streaming (Kafka):** Bridges MQTT messages into **Apache Kafka** topics (`sensor_data` and `predictions`) for decoupled, real-time processing.
- **Decoupled Inference & UI:** Runs ML prediction processing against a separate model inference service and streams live outputs to a **Streamlit** visualization dashboard.
