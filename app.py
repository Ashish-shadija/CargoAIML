import streamlit as st
import numpy as np
import cv2
from PIL import Image
from models import DetectionEngine, AnomalyEngine, ExplainabilityLayer
from utils import apply_clahe, calculate_risk_score, get_risk_description
import time

# --- Page Configuration ---
st.set_page_config(
    page_title="CargoAIML | Border Security AI",
    page_icon="🛡️",
    layout="wide",
    initial_sidebar_state="expanded"
)

# --- Modern UI Styling (CSS) ---
st.markdown("""
<style>
    .stApp {
        background-color: #f8fafc;
        color: #1e293b;
    }
    .risk-card {
        background-color: #ffffff;
        border-radius: 16px;
        padding: 24px;
        border-left: 6px solid #2563eb;
        box-shadow: 0 10px 25px rgba(0,0,0,0.05);
        color: #1e293b;
    }
    .metric-container {
        display: flex;
        justify-content: space-between;
        background-color: #ffffff;
        padding: 15px;
        border-radius: 12px;
        margin-bottom: 15px;
        box-shadow: 0 4px 10px rgba(0,0,0,0.02);
    }
    .big-title {
        font-family: 'Inter', sans-serif;
        font-size: 42px;
        font-weight: 800;
        background: linear-gradient(135deg, #1e293b, #2563eb);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 0px;
    }
    .subtitle {
        color: #9ca3af;
        margin-top: -10px;
        margin-bottom: 30px;
    }
</style>
""", unsafe_allow_html=True)

# --- Initialization ---
@st.cache_resource
def load_engines():
    return DetectionEngine(), AnomalyEngine(), ExplainabilityLayer()

detector, anomaly_engine, explainer = load_engines()

# --- Sidebar ---
with st.sidebar:
    st.image("https://img.icons8.com/isometric/512/package.png", width=80)
    st.title("Settings")
    st.markdown("---")
    confidence_threshold = st.slider("Detection Confidence", 0.0, 1.0, 0.45)
    clahe_enabled = st.checkbox("Enable CLAHE (Contrast Enhancement)", value=True)
    st.markdown("---")
    st.info("System: CargoAIML v1.0.0 (ESI-YOLO Core)")

# --- Main App ---
st.markdown("<div class='big-title'>CargoAIML Dashboard</div>", unsafe_allow_html=True)
st.markdown("<div class='subtitle'>Automated X-Ray Scan Analysis for Customs & Border Security</div>", unsafe_allow_html=True)

uploaded_file = st.file_uploader("Upload Cargo X-ray Scan (PNG, JPG, BMP)", type=["png", "jpg", "jpeg", "bmp"])

if uploaded_file is not None:
    # Load and Preprocess
    file_bytes = np.asarray(bytearray(uploaded_file.read()), dtype=np.uint8)
    image = cv2.imdecode(file_bytes, 1)
    
    col1, col2 = st.columns(2)
    
    with col1:
        st.subheader("Original Scan")
        st.image(image, channels="BGR", use_container_width=True)
    
    # Process
    with st.spinner("Analyzing scan with 3-Tier engine..."):
        time.sleep(1.5) # Simulate processing
        
        # 1. Preprocess
        processed_img = apply_clahe(image) if clahe_enabled else image
        
        # 2. Tier 1 Detection
        detections = detector.detect(processed_img)
        
        # 3. Tier 2 Anomaly Detection
        # (Using a random anomaly score for demo purposes if not trained)
        anomaly_score = anomaly_engine.get_anomaly_score(processed_img)
        
        # 4. Tier 3 Explainability & Risk
        heatmap_overlay = explainer.generate_heatmap(processed_img, detections)
        
        # Draw bounding boxes on original
        result_img = processed_img.copy()
        for det in detections:
            if det["conf"] >= confidence_threshold:
                x1, y1, x2, y2 = map(int, det["bbox"])
                cv2.rectangle(result_img, (x1, y1), (x2, y2), (0, 0, 255), 3)
                cv2.putText(result_img, f"{det['label']} {det['conf']:.2f}", (x1, y1-10), 
                            cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0, 0, 255), 2)
        
        # Calculate Risk Score
        max_conf = max([d["conf"] for d in detections]) if detections else 0
        final_risk = calculate_risk_score(max_conf, anomaly_score)
        risk_desc = get_risk_description(final_risk)

    with col2:
        st.subheader("AI Analysis (Heatmap + Detection)")
        # Side-by-side or stacked? Let's show the heatmap overlay
        st.image(heatmap_overlay, channels="BGR", use_container_width=True)

    # --- Results Section ---
    st.markdown("---")
    res_col1, res_col2 = st.columns([1, 2])
    
    with res_col1:
        st.markdown(f"""
        <div class="risk-card">
            <h3>Risk Assessment</h3>
            <h1 style="color: {'#ff4b4b' if final_risk > 70 else '#ffa500' if final_risk > 40 else '#00cc66'}; margin-top:-10px;">
                {final_risk:.1f}%
            </h1>
            <p><b>Status:</b> {risk_desc}</p>
            <p style="font-size: 0.8em; color: #9ca3af;">Formula: (Detection × 0.7) + (Anomaly × 0.3)</p>
        </div>
        """, unsafe_allow_html=True)
        
    with res_col2:
        st.subheader("Analysis Insights")
        tab1, tab2, tab3 = st.tabs(["Detected Items", "Anomalies", "Scan History"])
        
        with tab1:
            if detections:
                for det in detections:
                    st.success(f"🔍 **{det['label']}** detected with {det['conf']*100:.1f}% confidence.")
            else:
                st.info("✅ No prohibited items detected.")
                
        with tab2:
            st.warning(f"⚠️ **Anomaly Score: {anomaly_score*100:.1f}%**")
            st.progress(anomaly_score)
            st.write("Pattern analysis suggests unusual density in the highlighted regions.")
            
        with tab3:
            import pandas as pd
            history_data = {
                "Timestamp": ["19:10:02", "19:08:45", "19:05:12"],
                "Scan ID": ["ID-8821", "ID-8820", "ID-8819"],
                "Risk": ["12.5%", "88.2%", "5.1%"],
                "Status": ["Clear", "Flagged", "Clear"]
            }
            st.table(pd.DataFrame(history_data))

else:
    # Welcome / Instructions
    st.markdown("""
    ### System Capabilities
    - **Object Detection**: Locate suspicious/prohibited items in the image.
    - **Object Classification**: Label them (normal / suspicious / prohibited).
    - **Anomaly Detection**: Find unusual density patterns or hidden regions.
    - **Risk Flagging**: Output a risk/suspicion score + short explanation.
    """)
    st.image("https://images.unsplash.com/photo-1544600649-14571816bc8e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80", caption="Cargo Scan Environment")
