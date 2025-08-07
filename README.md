# Shiksha Ke Sipahi: Meri Soch, Mera Sankalp

Celebrating Independence Day 2025 with a focus on educational empowerment and teacher/student expression.

## Campaign Overview

"Shiksha Ke Sipahi: Meri Soch, Mera Sankalp" (Soldiers of Education: My Thought, My Commitment) is a digital campaign designed to engage educators and students in expressing their vision for education in a free India. The campaign runs from August 10-15, 2025, and features two distinct pathways:

1. **Teacher Campaign**: Share educational vision and commitment through our Vision Wall
2. **Student Campaign**: Express thoughts on freedom and education through various creative formats

## Web Components

All web components have been professionally redesigned with a modern, patriotic aesthetic using a saffron/white/green/blue color palette and enhanced interactivity.

### Main Pages

- `web/index.html` - Landing page with campaign introduction and pathway options
- `web/teacher-form.html` - Form for teachers to submit their vision and commitment
- `web/student-form.html` - Form for students to submit their expressions
- `web/vision-wall.html` - Dynamic display of teacher visions with filtering capabilities
- `web/freedom-tree.html` - Interactive visualization of campaign participation
- `web/qr-generator.html` - QR code generator for certificates and videos
- `web/video-gallery.html` - Gallery for student and teacher video submissions
- `web/admin-dashboard.html` - Administrative interface for data management

### Interactive Features

1. **Vision Wall**
   - Dynamic grid display of teacher submissions
   - Theme-based filtering (Empowerment, Innovation, Values, All)
   - Search functionality by teacher name
   - Featured vision highlighting
   - Like functionality with localStorage persistence

2. **Freedom Tree**
   - Interactive tree visualization with branch positioning
   - Hover previews for teacher visions
   - Seasonal theme toggle (summer/winter)
   - Statistics display (branches, teachers, schools)
   - Like button for featured visions

3. **QR Generator**
   - Certificate QR code generation
   - Video QR code generation
   - Download functionality for generated QR codes
   - Usage instructions with icons

4. **Video Gallery**
   - Filterable video display (All, Student, Teacher)
   - Featured video highlighting
   - Like functionality for videos
   - Responsive video card layout

## Forms

### Teacher Form
- Name, school, and subject inputs
- Vision statement (200 character limit)
- Commitment statement (200 character limit)
- Photo upload requirement
- Optional video upload
- Real-time character counting
- Form validation

### Student Form
- Name, school, and grade inputs
- Expression type selection (Journal, Letter, Art, Video)
- Content submission (500 character limit)
- Work upload option
- Real-time character counting
- Form validation

## Design Assets

- Certificate templates
- Social media posters
- Website banners
- Canva design templates

## Technical Implementation

### Frontend
- HTML5/CSS3/JavaScript
- Responsive design for all devices
- Google Fonts (Poppins)
- Modern UI with gradient backgrounds and card-based layouts

### Backend
- Google Apps Script for form processing
- Google Sheets for data storage
- CSV export functionality
- Static hosting ready for Vercel deployment

### Deployment
- Vercel-ready with `vercel.json` configuration
- GitHub repository integration
- Static file serving

## Local Development

To preview the campaign locally:
```bash
python3 server.py
```
or
```bash
node server.js
```

Then visit `http://localhost:3000` to view the landing page.

## Campaign Timeline

- **August 10-15, 2025**: Campaign period
- **August 10**: Teacher campaign launch
- **August 11-14**: Student activities week
- **August 15**: Independence Day celebration with grand assembly

## Color Palette

- Saffron (#FF9933) - Courage and sacrifice
- White (#FFFFFF) - Peace and truth
- Green (#138808) - Faith and chivalry
- Blue (#000080) - Empowerment and innovation

## Fonts

- Poppins (Google Fonts) - Modern, clean, and professional

## Enhancements

All components have been enhanced with:
- Consistent styling and layout
- Interactive elements (like buttons, filters)
- Responsive design
- Professional typography
- Enhanced visual hierarchy
- Modern button animations
- Section headers with decorative elements
- Card-based layouts with hover effects
- Gradient backgrounds for visual appeal

## 🚀 Quick Start

1. **Review the Campaign Kit**: Start with `docs/campaign-kit.md` for complete details
2. **Set up the Website**: Host all files in the `web/` directory on a web server
3. **Customize Design Assets**: Modify templates in `design/` and `css/` as needed
4. **Prepare Documentation**: Use files in `docs/` for internal reference and external communication

## 🧩 Key Features Implemented

### Web Components
- **Responsive Landing Page** with teacher/student pathways
- **Teacher Submission Form** with character limits and file upload
- **Student Expression Form** with multiple activity options
- **Dynamic Vision Wall** showcasing teacher visions and commitments
- **Freedom Tree Interactive Display** with hanging vision cards
- **Administrative Dashboard** with CSV export functionality
- **QR Code Generator** for certificates and videos
- **Video Gallery** for student and teacher video submissions
- **Mobile-Optimized Design** for all devices

### Digital Assets
- **Certificate Template** in both HTML and design guidelines
- **Social Media Poster** design with national colors
- **Email Templates** for certificate delivery
- **Principal's Speech** draft for assembly inauguration
- **Social Media Captions** for campaign promotion

### Documentation
- **Complete Campaign Kit** with implementation guidelines
- **National Pledge** text for assembly
- **Campaign Summary** for school coordination
- **Multi-platform Social Media Content**

---

## 🎨 Design Guidelines

### Color Palette
- Saffron: #ff9933
- White: #ffffff
- Green: #138808
- Blue: #000080

### Fonts
- Primary: Poppins (Google Fonts)
- Secondary: Traditional Indian font for Hindi text

---

## 📤 Implementation Notes

### For Schools
1. Host the website on your school server or a cloud platform
2. Promote the campaign through school channels
3. Collect submissions by August 14th
4. Display the Vision Wall prominently on August 15th
5. Distribute printed certificates during the assembly

### Technical Requirements
- Modern web browser support
- JavaScript enabled for form validation and dynamic displays
- File upload capability for images/videos
- PDF generation capability for certificates (server-side)

---

## 📞 Support

For campaign support and queries:
- Email: campaign@shikshakesipahi2025.in
- Website: www.shikshakesipahi2025.in

---

## 📄 License

This campaign material is provided for educational use during Independence Day celebrations. All content is copyright of the respective schools implementing the campaign.

*"Freedom is not just political — it's educational, emotional, and intellectual."*
