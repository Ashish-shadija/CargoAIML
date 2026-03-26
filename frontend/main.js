const fileInput = document.getElementById('fileInput');
const viewport = document.getElementById('viewport');
const placeholder = document.getElementById('uploadPlaceholder');
const canvas = document.getElementById('scanCanvas');
const ctx = canvas.getContext('2d');
const riskValue = document.getElementById('riskValue');
const riskRing = document.getElementById('riskRing');
const riskStatus = document.getElementById('riskStatus');
const anomalyMeter = document.getElementById('anomalyMeter');

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                startScanning(img);
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
});

function startScanning(img) {
    placeholder.classList.add('hidden');
    canvas.classList.remove('hidden');
    viewport.classList.add('scanning');
    
    // Scale image to fit canvas while maintaining aspect ratio
    const ratio = Math.min(viewport.clientWidth / img.width, viewport.clientHeight / img.height);
    canvas.width = img.width * ratio;
    canvas.height = img.height * ratio;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    // Reset UI
    updateRisk(0);
    anomalyMeter.style.width = '0%';

    // Simulate scanning sequence
    setTimeout(() => {
        // Step 1: Tier 1 Detection
        showAnomalies();
    }, 1500);

    setTimeout(() => {
        // Step 2: Final Result
        viewport.classList.remove('scanning');
        const finalRisk = Math.floor(Math.random() * 90) + 10;
        updateRisk(finalRisk);
        drawMockDetections(finalRisk);
    }, 4000);
}

function updateRisk(val) {
    riskValue.innerText = val + '%';
    riskRing.className = 'risk-ring';
    if (val > 70) {
        riskRing.classList.add('high');
        riskStatus.innerText = 'CRITICAL THREAT DETECTED';
    } else if (val > 0) {
        riskRing.classList.add('low');
        riskStatus.innerText = 'PASS: CLEARANCE GRANTED';
    } else {
        riskStatus.innerText = 'Scanning...';
    }
}

function showAnomalies() {
    anomalyMeter.style.width = '65%';
}

function drawMockDetections(risk) {
    if (risk > 70) {
        ctx.strokeStyle = '#ff3e3e';
        ctx.lineWidth = 4;
        ctx.strokeRect(canvas.width * 0.3, canvas.height * 0.4, 100, 80);
        
        ctx.fillStyle = '#ff3e3e';
        ctx.font = 'bold 16px Inter';
        ctx.fillText('PROHIBITED: WEAPON 92%', canvas.width * 0.3, canvas.height * 0.4 - 10);

        // Simulated heatmap overlay
        ctx.fillStyle = 'rgba(255, 62, 62, 0.2)';
        ctx.beginPath();
        ctx.arc(canvas.width * 0.35, canvas.height * 0.45, 60, 0, Math.PI * 2);
        ctx.fill();
    }
}
