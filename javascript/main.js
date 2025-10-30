// Smooth scroll to form
function scrollToForm() {
    document.getElementById('pledge-form').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadPledgeData();
    setupFormSubmission();
});

// Form submission handler
function setupFormSubmission() {
    const form = document.getElementById('climate-form');
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Collect form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            mobile: document.getElementById('mobile').value,
            state: document.getElementById('state').value,
            profile: document.getElementById('profile').value,
            commitments: getSelectedCommitments(),
            date: new Date().toLocaleDateString(),
            timestamp: new Date().toISOString()
        };
        
        // Calculate love rating
        formData.loveRating = calculateLoveRating(formData.commitments.length);
        
        try {
            // Submit to Google Sheets
            await submitToGoogleSheets(formData);
            
            // Generate certificate
            generateCertificate(formData.name, formData.commitments.length);
            
            // Reset form
            form.reset();
            
            // Reload pledge data
            setTimeout(() => {
                loadPledgeData();
            }, 2000);
            
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('There was an error submitting your pledge. Please try again.');
        }
    });
}

// Get selected commitments
function getSelectedCommitments() {
    const checkboxes = document.querySelectorAll('input[name="commitment"]:checked');
    return Array.from(checkboxes).map(cb => cb.value);
}

// Calculate love rating (hearts)
function calculateLoveRating(commitmentCount) {
    if (commitmentCount >= 7) return '⭐⭐⭐⭐⭐';
    if (commitmentCount >= 5) return '⭐⭐⭐⭐';
    if (commitmentCount >= 3) return '⭐⭐⭐';
    if (commitmentCount >= 1) return '⭐⭐';
    return '⭐';
}

// Load pledge data (from Google Sheets or mock data)
async function loadPledgeData() {
    try {
        const data = await fetchPledgeData();
        updateKPIs(data);
        updatePledgeWall(data);
    } catch (error) {
        console.error('Error loading pledge data:', error);
        // Use mock data if API fails
        useMockData();
    }
}

// Update KPI counters
function updateKPIs(data) {
    const totalPledges = data.length;
    const students = data.filter(p => p.profile === 'Student').length;
    const professionals = data.filter(p => p.profile === 'Working Professional').length;
    
    animateCounter('total-pledges', totalPledges);
    animateCounter('student-count', students);
    animateCounter('professional-count', professionals);
}

// Animate counter
function animateCounter(elementId, targetValue) {
    const element = document.getElementById(elementId);
    const duration = 2000;
    const steps = 60;
    const increment = targetValue / steps;
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= targetValue) {
            element.textContent = targetValue.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, duration / steps);
}

// Update pledge wall
function updatePledgeWall(data) {
    const tbody = document.getElementById('pledge-list');
    tbody.innerHTML = '';
    
    // Show latest 20 pledges
    const recentPledges = data.slice(-20).reverse();
    
    recentPledges.forEach((pledge, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${1000 + data.length - index}</td>
            <td>${pledge.name}</td>
            <td>${pledge.date}</td>
            <td>${pledge.state || 'N/A'}</td>
            <td>${pledge.profile}</td>
            <td>${pledge.loveRating}</td>
        `;
        tbody.appendChild(row);
    });
}

// Use mock data for testing
function useMockData() {
    const mockData = [
        {
            name: 'Rahul Sharma',
            date: '10/28/2025',
            state: 'Maharashtra',
            profile: 'Student',
            loveRating: '⭐⭐⭐⭐⭐'
        },
        {
            name: 'Priya Singh',
            date: '10/29/2025',
            state: 'Delhi',
            profile: 'Working Professional',
            loveRating: '⭐⭐⭐⭐'
        },
        {
            name: 'Amit Kumar',
            date: '10/30/2025',
            state: 'Karnataka',
            profile: 'Student',
            loveRating: '⭐⭐⭐⭐⭐'
        }
    ];
    
    updateKPIs(mockData);
    updatePledgeWall(mockData);
}

// Modal controls
function closeModal() {
    document.getElementById('certificate-modal').style.display = 'none';
}

// Share on social media
function shareOnSocial() {
    const text = "I just took the Climate Action Pledge! Join me in making a difference. 🌍 #ClimateAction #CoolEnoughToCare";
    const url = encodeURIComponent(window.location.href);
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`;
    window.open(twitterUrl, '_blank');
}
