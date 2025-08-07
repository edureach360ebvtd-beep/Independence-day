// QR Code Generator JavaScript
// Note: In a real implementation, you would include a QR code library like qrcode.js

document.addEventListener('DOMContentLoaded', function() {
    // In a real implementation, you would include the QR code library
    // For this demo, we'll simulate QR code generation
    
    const generateBtn = document.getElementById('generate-qr');
    const downloadBtn = document.getElementById('download-qr');
    const contentTextarea = document.getElementById('content');
    const qrContainer = document.getElementById('qr-code-container');
    
    // Sample QR code library simulation
    const QRCode = {
        toCanvas: function(content, options, callback) {
            // Simulate QR code generation
            setTimeout(() => {
                const canvas = document.createElement('canvas');
                canvas.width = 200;
                canvas.height = 200;
                const ctx = canvas.getContext('2d');
                
                // Draw a simple QR code representation
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, 200, 200);
                
                ctx.fillStyle = '#000000';
                // Draw a simple pattern to represent a QR code
                for (let i = 0; i < 200; i += 20) {
                    for (let j = 0; j < 200; j += 20) {
                        if (Math.random() > 0.5 || (i < 60 && j < 60) || (i > 140 && j < 60) || (i < 60 && j > 140)) {
                            ctx.fillRect(i, j, 15, 15);
                        }
                    }
                }
                
                callback(null, canvas);
            }, 500);
        }
    };
    
    let currentQRCode = null;
    
    generateBtn.addEventListener('click', function() {
        const content = contentTextarea.value.trim();
        
        if (!content) {
            alert('Please enter content for the QR code');
            return;
        }
        
        // Clear previous QR code
        qrContainer.innerHTML = '<p>Generating QR code...</p>';
        downloadBtn.disabled = true;
        
        // Generate QR code (simulated)
        QRCode.toCanvas(content, { width: 200 }, function(error, canvas) {
            if (error) {
                qrContainer.innerHTML = '<p>Error generating QR code</p>';
                return;
            }
            
            // Display the generated QR code
            qrContainer.innerHTML = '';
            qrContainer.appendChild(canvas);
            currentQRCode = canvas;
            
            // Enable download button
            downloadBtn.disabled = false;
        });
    });
    
    downloadBtn.addEventListener('click', function() {
        if (!currentQRCode) {
            alert('No QR code to download');
            return;
        }
        
        // Create download link
        const link = document.createElement('a');
        link.download = 'shiksha-ke-sipahi-qr-code.png';
        link.href = currentQRCode.toDataURL();
        link.click();
    });
    
    // Sample content for demonstration
    contentTextarea.value = 'https://shiksha-ke-sipahi.in/certificate/teacher-name';
});
