// Freedom Tree JavaScript with enhanced interactivity

// Sample teacher vision data
const teacherVisions = [
  {
    name: "Ms. Shikha Agrawal",
    school: "Delhi Public School",
    vision: "I envision an India where every child has access to quality education regardless of their background. Education should be a tool for empowerment, not discrimination.",
    sankalp: "I commit to creating an inclusive classroom environment where every student feels valued and heard."
  },
  {
    name: "Mr. Rajesh Kumar",
    school: "Kendriya Vidyalaya",
    vision: "Education in free India should focus on critical thinking and problem-solving rather than rote memorization.",
    sankalp: "I pledge to incorporate more interactive and discussion-based learning methods in my teaching."
  },
  {
    name: "Ms. Priya Sharma",
    school: "St. Mary's School",
    vision: "I dream of an educational system that nurtures creativity and innovation in our students.",
    sankalp: "I commit to organizing at least one creative activity per week for my students."
  },
  {
    name: "Dr. Anil Verma",
    school: "Central Academy",
    vision: "Our education should instill values of patriotism, integrity, and service to the nation.",
    sankalp: "I pledge to integrate value education in my curriculum and lead by example."
  },
  {
    name: "Ms. Geeta Patel",
    school: "Gandhi Memorial School",
    vision: "Digital literacy is crucial for our students to become future-ready citizens of India.",
    sankalp: "I commit to enhancing my digital teaching skills and helping students become tech-savvy."
  }
];

// Track likes in localStorage
let likedVisions = JSON.parse(localStorage.getItem('likedVisions')) || [];
let currentVisionIndex = -1;

// Initialize the tree when the page loads
document.addEventListener('DOMContentLoaded', function() {
  createBranches();
  
  // Add event listeners for interactive elements
  const likeBtn = document.getElementById('likeBtn');
  const seasonToggle = document.getElementById('seasonToggle');
  
  if (likeBtn) {
    likeBtn.addEventListener('click', likeVision);
  }
  
  if (seasonToggle) {
    seasonToggle.addEventListener('click', toggleSeasonalTheme);
  }
  
  // Add branch preview event listeners
  document.addEventListener('mousemove', (e) => {
    const preview = document.getElementById('branchPreview');
    if (preview) {
      preview.style.left = (e.pageX + 10) + 'px';
      preview.style.top = (e.pageY + 10) + 'px';
    }
  });
});

// Function to create branches on the tree
function createBranches() {
  const branchesContainer = document.getElementById('branchesContainer');
  const trunkHeight = 400;
  const trunkWidth = 30;
  
  // Clear existing branches
  if (branchesContainer) {
    branchesContainer.innerHTML = '';
  }
  
  teacherVisions.forEach((vision, index) => {
    const branch = document.createElement('div');
    branch.className = 'branch';
    branch.dataset.index = index;
    
    // Calculate branch position and angle
    const angle = (index * 40) - 80; // Distribute branches from -80 to +80 degrees
    const length = 100 + (index * 15); // Vary branch lengths
    
    // Position branches starting from the top of the trunk
    const branchX = (trunkWidth / 2) + (length / 2) * Math.cos(angle * Math.PI / 180);
    const branchY = trunkHeight - (length / 2) * Math.sin(angle * Math.PI / 180);
    
    branch.style.width = `${length}px`;
    branch.style.height = '10px';
    branch.style.left = `${branchX}px`;
    branch.style.bottom = `${branchY}px`;
    branch.style.transform = `rotate(${angle}deg)`;
    
    // Add click event to display vision
    branch.addEventListener('click', () => {
      displayVision(vision, index);
    });
    
    // Add hover event for preview
    branch.addEventListener('mouseenter', (e) => {
      showPreview(e, vision);
    });
    
    branch.addEventListener('mouseleave', () => {
      hidePreview();
    });
    
    if (branchesContainer) {
      branchesContainer.appendChild(branch);
    }
  });
  
  // Update stats
  updateStats();
  
  // Display first vision by default
  if (teacherVisions.length > 0) {
    displayVision(teacherVisions[0], 0);
  }
}

// Function to display selected vision
function displayVision(vision, index) {
  const visionCard = document.getElementById('featuredVision');
  if (!visionCard) return;
  
  visionCard.innerHTML = `
    <h3>${vision.name} - ${vision.school}</h3>
    <p><strong>Vision:</strong> ${vision.vision}</p>
    <p><strong>Sankalp:</strong> ${vision.sankalp}</p>
  `;
  
  currentVisionIndex = index;
  
  // Update like button
  updateLikeButton(index);
}

// Function to show preview on hover
function showPreview(event, vision) {
  // Remove any existing preview
  hidePreview();
  
  const preview = document.createElement('div');
  preview.className = 'branch-preview';
  preview.id = 'branchPreview';
  preview.innerHTML = `
    <h4>${vision.name}</h4>
    <p>${vision.vision.substring(0, 100)}...</p>
  `;
  
  // Position preview near the branch
  preview.style.left = (event.pageX + 10) + 'px';
  preview.style.top = (event.pageY + 10) + 'px';
  preview.style.display = 'block';
  
  document.body.appendChild(preview);
}

// Function to hide preview
function hidePreview() {
  const preview = document.getElementById('branchPreview');
  if (preview) {
    preview.remove();
  }
}

// Function to like a vision
function likeVision() {
  if (currentVisionIndex === -1) {
    alert('Please select a vision first');
    return;
  }
  
  // Add like to array
  likedVisions.push(currentVisionIndex);
  localStorage.setItem('likedVisions', JSON.stringify(likedVisions));
  
  // Update like button
  const likeBtn = document.getElementById('likeBtn');
  const likeCount = likedVisions.filter(id => id === currentVisionIndex).length;
  
  if (likeBtn) {
    likeBtn.innerHTML = '❤️ Liked (<span id="likeCount">' + likeCount + '</span>)';
  }
  
  // Add animation effect
  if (likeBtn) {
    likeBtn.style.transform = 'scale(1.1)';
    setTimeout(() => {
      likeBtn.style.transform = 'scale(1)';
    }, 300);
  }
}

// Function to update like button
function updateLikeButton(index) {
  const likeBtn = document.getElementById('likeBtn');
  if (!likeBtn) return;
  
  const likeCount = likedVisions.filter(id => id === index).length;
  
  if (likedVisions.includes(index)) {
    likeBtn.innerHTML = '❤️ Liked (<span id="likeCount">' + likeCount + '</span>)';
  } else {
    likeBtn.innerHTML = '❤️ Like this vision (<span id="likeCount">' + likeCount + '</span>)';
  }
}

// Function to toggle seasonal theme
function toggleSeasonalTheme() {
  const tree = document.getElementById('freedomTree');
  const toggleBtn = document.getElementById('seasonToggle');
  
  if (!tree || !toggleBtn) return;
  
  if (tree.classList.contains('independence-day')) {
    tree.classList.remove('independence-day');
    toggleBtn.textContent = 'Switch to Independence Day Theme';
  } else {
    tree.classList.add('independence-day');
    toggleBtn.textContent = 'Switch to Regular Theme';
  }
}

// Function to update statistics
function updateStats() {
  const branchCount = document.getElementById('branchCount');
  const teacherCount = document.getElementById('teacherCount');
  const schoolCount = document.getElementById('schoolCount');
  
  if (branchCount) branchCount.textContent = teacherVisions.length;
  if (teacherCount) teacherCount.textContent = teacherVisions.length;
  
  // Get unique schools
  if (schoolCount) {
    const schools = [...new Set(teacherVisions.map(vision => vision.school))];
    schoolCount.textContent = schools.length;
  }
}
