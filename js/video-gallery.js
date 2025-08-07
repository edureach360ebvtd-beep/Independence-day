// Video Gallery JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Sample video data - in a real implementation this would come from a database
    const videoData = [
        {
            id: 1,
            title: "My vision for education in free India",
            name: "Priya Sharma",
            school: "Delhi Public School",
            type: "teachers",
            videoUrl: "https://www.youtube.com/watch?v=sample1"
        },
        {
            id: 2,
            title: "What freedom means to me",
            name: "Amit Verma",
            school: "Delhi Public School",
            grade: "8th Grade",
            type: "students",
            videoUrl: "https://www.youtube.com/watch?v=sample2"
        },
        {
            id: 3,
            title: "My commitment to making math enjoyable",
            name: "Rajesh Kumar",
            school: "Kendriya Vidyalaya",
            type: "teachers",
            videoUrl: "https://www.youtube.com/watch?v=sample3"
        },
        {
            id: 4,
            title: "Letter to our Prime Minister",
            name: "Sneha Gupta",
            school: "Kendriya Vidyalaya",
            grade: "10th Grade",
            type: "students",
            videoUrl: "https://www.youtube.com/watch?v=sample4"
        },
        {
            id: 5,
            title: "Science education for future innovators",
            name: "Anjali Patel",
            school: "St. Mary's School",
            type: "teachers",
            videoUrl: "https://www.youtube.com/watch?v=sample5"
        },
        {
            id: 6,
            title: "My dream for India's future",
            name: "Rohan Mehta",
            school: "St. Mary's School",
            grade: "5th Grade",
            type: "students",
            videoUrl: "https://www.youtube.com/watch?v=sample6"
        }
    ];
    
    // Get DOM elements
    const filterButtons = document.querySelectorAll('.filter-btn');
    const videoGrid = document.getElementById('video-grid');
    
    // Add event listeners to filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter videos based on button data
            const filterType = this.dataset.filter;
            filterVideos(filterType);
        });
    });
    
    // Function to filter videos
    function filterVideos(type) {
        const videoCards = document.querySelectorAll('.video-card');
        
        videoCards.forEach(card => {
            if (type === 'all') {
                card.style.display = 'block';
            } else {
                if (card.dataset.type === type) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    }
    
    // Add click event to play icons (in a real implementation, this would open the video)
    const playIcons = document.querySelectorAll('.play-icon');
    playIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            const videoCard = this.closest('.video-card');
            const videoId = videoCard.dataset.id;
            
            // In a real implementation, you would open the video in a modal or redirect to the video page
            alert('In a real implementation, this would open the video. For now, this is a placeholder.');
        });
    });
    
    // Function to dynamically generate video cards (not used in this static version)
    function generateVideoCards() {
        videoGrid.innerHTML = '';
        
        videoData.forEach(video => {
            const videoCard = document.createElement('div');
            videoCard.className = 'video-card';
            videoCard.dataset.type = video.type;
            videoCard.dataset.id = video.id;
            
            videoCard.innerHTML = `
                <div class="video-thumbnail">
                    <img src="../assets/placeholder-video.jpg" alt="${video.type} Video">
                    <div class="play-icon">▶</div>
                </div>
                <div class="video-info">
                    <h3>${video.name}</h3>
                    <p>${video.school}${video.grade ? ', ' + video.grade : ''}</p>
                    <p class="video-description">${video.title}</p>
                </div>
            `;
            
            videoGrid.appendChild(videoCard);
        });
    }
});
