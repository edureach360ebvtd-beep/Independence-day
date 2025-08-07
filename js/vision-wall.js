// Vision Wall JavaScript with enhanced interactivity

// Sample vision data with themes
const visionData = [
  {
    id: 1,
    name: "Priya Sharma",
    school: "Delhi Public School",
    subject: "English Literature",
    vision: "To raise learners who are fearless, empathetic, and responsible global citizens.",
    sankalp: "I will create a classroom where every child feels safe to speak, grow, and dream.",
    photo: "../assets/placeholder-teacher.jpg",
    theme: "saffron"
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    school: "Kendriya Vidyalaya",
    subject: "Mathematics",
    vision: "To build logical thinkers who can solve real-world problems with creativity.",
    sankalp: "I commit to making math enjoyable and relatable for every student.",
    photo: "../assets/placeholder-teacher.jpg",
    theme: "white"
  },
  {
    id: 3,
    name: "Anjali Patel",
    school: "St. Mary's School",
    subject: "Science",
    vision: "To nurture curious minds who question, explore, and innovate for a better tomorrow.",
    sankalp: "I will encourage hands-on experiments and scientific thinking in my classroom.",
    photo: "../assets/placeholder-teacher.jpg",
    theme: "green"
  },
  {
    id: 4,
    name: "Vikram Singh",
    school: "Modern Education Academy",
    subject: "Social Studies",
    vision: "To develop socially aware citizens who understand their role in nation-building.",
    sankalp: "I commit to connecting history with current events to make learning meaningful.",
    photo: "../assets/placeholder-teacher.jpg",
    theme: "saffron"
  },
  {
    id: 5,
    name: "Sunita Verma",
    school: "Little Flowers School",
    subject: "Computer Science",
    vision: "To empower students with digital literacy and 21st-century skills.",
    sankalp: "I will integrate technology meaningfully in my teaching to enhance learning.",
    photo: "../assets/placeholder-teacher.jpg",
    theme: "white"
  },
  {
    id: 6,
    name: "Amitabh Choudhary",
    school: "Bright Minds Academy",
    subject: "Languages",
    vision: "To foster an environment where multilingual learners thrive.",
    sankalp: "I will celebrate linguistic diversity in my classroom and encourage all languages.",
    photo: "../assets/placeholder-teacher.jpg",
    theme: "green"
  }
];

// Track likes in localStorage
let likedVisions = JSON.parse(localStorage.getItem('likedVisions')) || [];
let currentVisionId = null;

// Initialize the vision wall
document.addEventListener('DOMContentLoaded', function() {
  displayAllVisions();
  setupEventListeners();
});

// Display all visions in the grid
function displayAllVisions() {
  const visionGrid = document.getElementById('visionGrid');
  if (!visionGrid) return;
  
  visionGrid.innerHTML = '';
  
  visionData.forEach(vision => {
    const visionCard = createVisionCard(vision);
    visionGrid.appendChild(visionCard);
  });
}

// Create a vision card element
function createVisionCard(vision) {
  const card = document.createElement('div');
  card.className = `vision-card ${vision.theme}-theme`;
  card.dataset.id = vision.id;
  
  card.innerHTML = `
    <div class="teacher-photo">
      <img src="${vision.photo}" alt="${vision.name}">
    </div>
    <div class="teacher-info">
      <h3>${vision.name}</h3>
      <p>School: ${vision.school}</p>
      <p>Subject: ${vision.subject}</p>
    </div>
    <div class="vision-content">
      <h4>My Vision:</h4>
      <p>"${vision.vision.substring(0, 100)}..."</p>
      <h4>My Sankalp:</h4>
      <p>"${vision.sankalp.substring(0, 100)}..."</p>
    </div>
  `;
  
  // Add click event to display full vision
  card.addEventListener('click', () => {
    displayFullVision(vision);
  });
  
  return card;
}

// Display full vision in the featured section
function displayFullVision(vision) {
  const featuredVision = document.getElementById('featuredVision');
  if (!featuredVision) return;
  
  const visionContent = featuredVision.querySelector('.vision-content');
  if (visionContent) {
    visionContent.innerHTML = `
      <h4>${vision.name} - ${vision.school}</h4>
      <p><strong>Vision:</strong> ${vision.vision}</p>
      <p><strong>Sankalp:</strong> ${vision.sankalp}</p>
    `;
  }
  
  currentVisionId = vision.id;
  
  // Update like button
  updateLikeButton(vision.id);
}

// Update like button based on whether vision is liked
function updateLikeButton(visionId) {
  const likeBtn = document.getElementById('likeBtn');
  if (!likeBtn) return;
  
  const likes = likedVisions.filter(id => id === visionId).length;
  
  if (likedVisions.includes(visionId)) {
    likeBtn.innerHTML = '❤️ Liked (<span id="likeCount">' + likes + '</span>)';
  } else {
    likeBtn.innerHTML = '❤️ Like this vision (<span id="likeCount">' + likes + '</span>)';
  }
}

// Like a vision
function likeVision() {
  if (!currentVisionId) {
    alert('Please select a vision first');
    return;
  }
  
  // Add like to array
  likedVisions.push(currentVisionId);
  localStorage.setItem('likedVisions', JSON.stringify(likedVisions));
  
  // Update like button
  updateLikeButton(currentVisionId);
  
  // Add animation effect
  const likeBtn = document.getElementById('likeBtn');
  if (likeBtn) {
    likeBtn.style.transform = 'scale(1.1)';
    setTimeout(() => {
      likeBtn.style.transform = 'scale(1)';
    }, 300);
  }
}

// Filter visions by theme
function filterVisions(theme) {
  const visionGrid = document.getElementById('visionGrid');
  if (!visionGrid) return;
  
  visionGrid.innerHTML = '';
  
  const filteredData = theme === 'all' ? visionData : visionData.filter(vision => vision.theme === theme);
  
  filteredData.forEach(vision => {
    const visionCard = createVisionCard(vision);
    visionGrid.appendChild(visionCard);
  });
}

// Search visions by name or school
function searchVisions(query) {
  const visionGrid = document.getElementById('visionGrid');
  if (!visionGrid) return;
  
  visionGrid.innerHTML = '';
  
  const filteredData = visionData.filter(vision => 
    vision.name.toLowerCase().includes(query.toLowerCase()) ||
    vision.school.toLowerCase().includes(query.toLowerCase())
  );
  
  filteredData.forEach(vision => {
    const visionCard = createVisionCard(vision);
    visionGrid.appendChild(visionCard);
  });
}

// Set up event listeners for interactive elements
function setupEventListeners() {
  // Filter buttons
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      
      // Add active class to clicked button
      this.classList.add('active');
      
      // Filter visions
      const theme = this.dataset.filter;
      filterVisions(theme);
    });
  });
  
  // Search input
  const searchInput = document.getElementById('visionSearch');
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      searchVisions(this.value);
    });
  }
  
  // Like button
  const likeBtn = document.getElementById('likeBtn');
  if (likeBtn) {
    likeBtn.addEventListener('click', likeVision);
  }
}

// Initial render
function renderVisionCards(data) {
  const visionGrid = document.getElementById('vision-grid');
  if (!visionGrid) return;
  
  visionGrid.innerHTML = '';
  
  data.forEach(teacher => {
    const card = document.createElement('div');
    card.className = 'vision-card';
    card.innerHTML = `
      <div class="teacher-photo">
        <img src="${teacher.photo}" alt="${teacher.name}">
      </div>
      <div class="teacher-info">
        <h3>${teacher.name}</h3>
        <p>School: ${teacher.school}</p>
        <p>Subject: ${teacher.subject}</p>
      </div>
      <div class="vision-content">
        <h4>My Vision:</h4>
        <p>"${teacher.vision}"</p>
        <h4>My Sankalp:</h4>
        <p>"${teacher.sankalp}"</p>
      </div>
    `;
    visionGrid.appendChild(card);
  });
}

// Keep existing functionality for backward compatibility
renderVisionCards(visionData);

// Filter functionality
const schoolFilter = document.getElementById('school-filter');
if (schoolFilter) {
  schoolFilter.addEventListener('change', function() {
    const selectedSchool = this.value;
    if (selectedSchool === 'all') {
      renderVisionCards(visionData);
    } else {
      const filteredData = visionData.filter(teacher => 
        teacher.school.toLowerCase().includes(selectedSchool.toLowerCase())
      );
      renderVisionCards(filteredData);
    }
  });
}
