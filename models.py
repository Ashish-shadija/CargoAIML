import torch
import torch.nn as nn
from ultralytics import YOLO
import numpy as np
import cv2

class DetectionEngine:
    """Tier 1: Prohibited Item Detection Engine using YOLOv8."""
    def __init__(self, model_path=None):
        # In a real scenario, we would load the trained ESI-YOLO weights
        # For demo, we might use a generic YOLOv8 or placeholder
        self.model = YOLO(model_path) if model_path else None
        
    def detect(self, img):
        if self.model is None:
            # Mock detection for demo if no model is loaded
            return self._mock_detect(img)
        
        results = self.model(img)
        detections = []
        for r in results:
            for box in r.boxes:
                detections.append({
                    "bbox": box.xyxy[0].cpu().numpy().tolist(),
                    "conf": float(box.conf[0]),
                    "class": int(box.cls[0]),
                    "label": r.names[int(box.cls[0])]
                })
        return detections

    def _mock_detect(self, img):
        # Simulated detection for UI/UX demonstration
        h, w = img.shape[:2]
        # Return a mock "Knife" detection at a fixed location
        return [{
            "bbox": [w*0.3, h*0.4, w*0.5, h*0.6],
            "conf": 0.92,
            "class": 0,
            "label": "Knife"
        }]

class AnomalyEngine(nn.Module):
    """Tier 2: Anomaly Engine (Self-Supervised Encoder-Decoder)."""
    def __init__(self):
        super(AnomalyEngine, self).__init__()
        # Simplified U-Net style Encoder-Decoder
        self.encoder = nn.Sequential(
            nn.Conv2d(3, 32, 3, padding=1),
            nn.ReLU(),
            nn.MaxPool2d(2, 2),
            nn.Conv2d(32, 64, 3, padding=1),
            nn.ReLU(),
            nn.MaxPool2d(2, 2)
        )
        self.decoder = nn.Sequential(
            nn.ConvTranspose2d(64, 32, 2, stride=2),
            nn.ReLU(),
            nn.ConvTranspose2d(32, 3, 2, stride=2),
            nn.Sigmoid()
        )

    def forward(self, x):
        x = self.encoder(x)
        x = self.decoder(x)
        return x

    def get_anomaly_score(self, img):
        # Real score = MSE reconstruction error
        # Mocking for demo
        return 0.65

class ExplainabilityLayer:
    """Tier 3: EigenCAM Heatmap Generation."""
    def generate_heatmap(self, img, detections):
        # In a real scenario, use EigenCAM from pytorch-gradcam on YOLO backbone
        # For demo, we simulate a heatmap near detection regions
        heatmap = np.zeros(img.shape[:2], dtype=np.float32)
        for det in detections:
            x1, y1, x2, y2 = map(int, det["bbox"])
            cv2.rectangle(heatmap, (x1, y1), (x2, y2), 1.0, -1)
        
        heatmap = cv2.GaussianBlur(heatmap, (51, 51), 0)
        heatmap = (heatmap * 255).astype(np.uint8)
        heatmap_color = cv2.applyColorMap(heatmap, cv2.COLORMAP_JET)
        
        # Blend with original
        alpha = 0.5
        overlay = cv2.addWeighted(img, 1 - alpha, heatmap_color, alpha, 0)
        return overlay
