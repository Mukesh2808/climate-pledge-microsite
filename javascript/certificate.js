// Generate certificate using HTML Canvas
function generateCertificate(name, commitmentCount) {
    const canvas = document.getElementById('certificate-canvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;
    
    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, 800, 600);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(1, '#764ba2');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 800, 600);
    
    // Border
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 20;
    ctx.strokeRect(20, 20, 760, 560);
    
    // Inner border
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 40, 720, 520);
    
    // Title
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Certificate of Commitment', 400, 120);
    
    // Subtitle
    ctx.font = '24px Arial';
    ctx.fillText('Climate Action Pledge', 400, 160);
    
    // Presented to
    ctx.font = '20px Arial';
    ctx.fillText('This certifies that', 400, 230);
    
    // Name
    ctx.font = 'bold 36px Arial';
    ctx.fillText(name, 400, 280);
    
    // Statement
    ctx.font = '24px Arial';
    ctx.fillText('is Cool Enough to Care!', 400, 340);
    
    // Love rating
    const loveRating = calculateLoveRating(commitmentCount);
    ctx.font = '32px Arial';
    ctx.fillText(loveRating, 400, 390);
    
    // Commitment count
    ctx.font = '18px Arial';
    ctx.fillText(`${commitmentCount} Climate Action${commitmentCount > 1 ? 's' : ''} Committed`, 400, 430);
    
    // Date
    const today = new Date().toLocaleDateString();
    ctx.font = '16px Arial';
    ctx.fillText(`Pledged on ${today}`, 400, 500);
    
    // Show modal
    document.getElementById('certificate-modal').style.display = 'block';
}

// Download certificate
function downloadCertificate() {
    const canvas = document.getElementById('certificate-canvas');
    const link = document.createElement('a');
    link.download = 'climate-action-certificate.png';
    link.href = canvas.toDataURL();
    link.click();
}
