import cv2
import numpy as np

def apply_clahe(image):
    """
    Apply Contrast Limited Adaptive Histogram Equalization (CLAHE) to an image.
    Works best for grayscale/low-contrast X-ray scans.
    """
    if len(image.shape) == 3:
        # Convert to LAB to apply CLAHE to L channel
        lab = cv2.cvtColor(image, cv2.COLOR_BGR2LAB)
        l, a, b = cv2.split(lab)
        clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
        cl = clahe.apply(l)
        limg = cv2.merge((cl, a, b))
        final_img = cv2.cvtColor(limg, cv2.COLOR_LAB2BGR)
        return final_img
    else:
        # Grayscale
        clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
        return clahe.apply(image)

def calculate_risk_score(detection_conf, anomaly_score):
    """
    Tier 3 Combined Risk Formula: (Tier 1 conf × 0.7 + anomaly score × 0.3)
    """
    return (detection_conf * 70) + (anomaly_score * 30)

def get_risk_description(score):
    if score > 80:
        return "HIGH RISK: Possible prohibited/concealed items detected."
    elif score > 50:
        return "MEDIUM RISK: Suspicious patterns or unusual density found."
    return "LOW RISK: Declared cargo matches scan profile."
