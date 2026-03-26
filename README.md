# CargoAIML: AI-Powered Customs Scanning

A premium AI/ML prototype designed for automate analysis of X-ray/cargo scan images for customs and border security.

## 🚀 Features
- **Tier 1: Detection Engine**: Identifies prohibited items using ESI-YOLO logic.
- **Tier 2: Anomaly Engine**: Flags structural mismatches and unusual density.
- **Tier 3: Explainability**: Generates EigenCAM heatmaps and risk scoring for officers.
- **Modern Dashboard**: High-contrast, dark-mode interface built with Streamlit.

## 🛠️ Tech Stack
- **Frontend**: Streamlit
- **AI Core**: PyTorch, Ultralytics (YOLOv8)
- **Computer Vision**: OpenCV, NumPy
- **Preprocessing**: CLAHE (Contrast Limited Adaptive Histogram Equalization)

## 🏃 How to Run

### ⚛️ Premium React Dashboard (Recommended)
1. **Navigate**: `cd frontend-react`
2. **Install**: `npm install`
3. **Run**: `npm run dev`

### 🐍 Streamlit Dashboard
1. **Install**: `pip install -r requirements.txt`
2. **Run**: `streamlit run app.py`

### 🌐 Vanilla JS Dashboard
1. Open `frontend/index.html` directly in your browser.

## 📂 Project Structure
- `app.py`: Main Streamlit application.
- `models.py`: AI model wrappers for Detection and Anomaly.
- `utils.py`: Image preprocessing and risk calculation logic.
- `requirements.txt`: Project dependencies.
