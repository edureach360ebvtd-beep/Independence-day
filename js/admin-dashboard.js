// Admin Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Sample data - in a real implementation this would come from a database
    const teacherEntries = [
        {
            name: "Priya Sharma",
            school: "Delhi Public School",
            subject: "English Literature",
            vision: "To raise learners who are fearless, empathetic, and responsible global citizens.",
            sankalp: "I will create a classroom where every child feels safe to speak, grow, and dream.",
            date: "2025-08-12"
        },
        {
            name: "Rajesh Kumar",
            school: "Kendriya Vidyalaya",
            subject: "Mathematics",
            vision: "To build logical thinkers who can solve real-world problems with creativity.",
            sankalp: "I commit to making math enjoyable and relatable for every student.",
            date: "2025-08-11"
        },
        {
            name: "Anjali Patel",
            school: "St. Mary's School",
            subject: "Science",
            vision: "To nurture curious minds who question, explore, and innovate for a better tomorrow.",
            sankalp: "I will encourage hands-on experiments and scientific thinking in my classroom.",
            date: "2025-08-13"
        },
        {
            name: "Vikram Singh",
            school: "Modern Education Academy",
            subject: "Social Studies",
            vision: "To develop socially aware citizens who understand their role in nation-building.",
            sankalp: "I commit to connecting history with current events to make learning meaningful.",
            date: "2025-08-10"
        }
    ];
    
    const studentEntries = [
        {
            name: "Amit Verma",
            school: "Delhi Public School",
            grade: "8th",
            expressionType: "Journal Entry",
            content: "Freedom means being able to express ourselves without fear. Education helps us understand our rights and responsibilities as citizens of free India.",
            date: "2025-08-12"
        },
        {
            name: "Sneha Gupta",
            school: "Kendriya Vidyalaya",
            grade: "10th",
            expressionType: "Letter to PM",
            content: "Dear Prime Minister, I want to thank you for all the efforts you've made for education in our country. I dream of becoming a scientist who can help India grow.",
            date: "2025-08-11"
        },
        {
            name: "Rohan Mehta",
            school: "St. Mary's School",
            grade: "5th",
            expressionType: "Art Poster",
            content: "My poster shows the Indian flag with books and pencils, representing how education is the foundation of our nation's freedom.",
            date: "2025-08-13"
        },
        {
            name: "Kavita Reddy",
            school: "Modern Education Academy",
            grade: "12th",
            expressionType: "Video Message",
            content: "In my video, I talk about how education empowers us to be critical thinkers and active participants in democracy.",
            date: "2025-08-10"
        }
    ];
    
    // Populate teacher table
    const teacherTableBody = document.querySelector('#teacher-table tbody');
    teacherEntries.forEach(entry => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${entry.name}</td>
            <td>${entry.school}</td>
            <td>${entry.subject}</td>
            <td>${entry.vision}</td>
            <td>${entry.sankalp}</td>
            <td>${entry.date}</td>
        `;
        teacherTableBody.appendChild(row);
    });
    
    // Populate student table
    const studentTableBody = document.querySelector('#student-table tbody');
    studentEntries.forEach(entry => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${entry.name}</td>
            <td>${entry.school}</td>
            <td>${entry.grade}</td>
            <td>${entry.expressionType}</td>
            <td>${entry.content}</td>
            <td>${entry.date}</td>
        `;
        studentTableBody.appendChild(row);
    });
    
    // CSV export functionality
    document.getElementById('export-teachers').addEventListener('click', function() {
        exportToCSV(teacherEntries, 'teacher-entries.csv');
    });
    
    document.getElementById('export-students').addEventListener('click', function() {
        exportToCSV(studentEntries, 'student-entries.csv');
    });
    
    // Function to export data to CSV
    function exportToCSV(data, filename) {
        if (!data || data.length === 0) {
            alert('No data to export');
            return;
        }
        
        // Create CSV content
        const headers = Object.keys(data[0]).join(',');
        const rows = data.map(entry => 
            Object.values(entry).map(value => 
                `"${value.replace(/"/g, '""')}"` // Escape quotes
            ).join(',')
        );
        
        const csvContent = [headers, ...rows].join('\n');
        
        // Create download link
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        
        // Add to document, click, and remove
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
});
