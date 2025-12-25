# Ishleen Lamba - AI & ML Engineering Portfolio

A modern, elegant, and professional personal portfolio website for Ishleen Lamba, an AI & ML Engineering student at Chandigarh University. The website features smooth animations, day/night theme switching, and a responsive design suitable for tech recruiters and internship opportunities.

## 🌟 Features

### Core Features
- **Single-page scrolling design** with smooth navigation
- **Day/Night theme toggle** with localStorage persistence
- **Fully responsive** design for desktop, tablet, and mobile
- **Modern typography** using Google Fonts (Inter & Poppins)
- **Clean design** with soft gradients and subtle shadows

### Animations & Interactions
- **Typewriter animation** in hero section
- **Floating animations** for profile elements
- **Text gradient animations** for headings
- **Scroll reveal animations** for sections
- **Smooth scrolling** between sections
- **Hover effects** on interactive elements

### Sections
1. **Home** - Hero section with animated text and CTA buttons
2. **About** - Professional bio with skills and stats
3. **Projects** - Showcase of 6 AI/ML projects with tech stacks
4. **Education** - Academic timeline and learning areas
5. **Services** - Student-level services offered
6. **Contact** - Contact form with social links

## 🚀 Live Demo

To view the live website, go to the **Publish tab** and deploy the project. The website is ready for deployment on GitHub Pages or Netlify.

## 🛠️ Technical Implementation

### Frontend Technologies
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables
- **Vanilla JavaScript** - Interactive functionality
- **Font Awesome** - Icons
- **Google Fonts** - Typography (Inter & Poppins)

### Key Features Implementation

#### Theme Switching
- Automatic theme detection from localStorage
- Smooth transitions between light and dark modes
- Animated theme toggle button
- Persistent user preferences

#### Responsive Design
- Mobile-first approach
- CSS Grid and Flexbox layouts
- Responsive typography using `clamp()`
- Hamburger menu for mobile navigation

#### Animations
- CSS-based animations for performance
- Intersection Observer API for scroll animations
- Custom typewriter effect
- Floating animations with random delays

#### Form Handling
- Client-side form validation
- Loading states during submission
- Success/error message display
- Form reset after successful submission

## 📁 Project Structure

```
portfolio-ishleen-lamba/
├── index.html              # Main HTML file
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   └── script.js          # JavaScript functionality
└── README.md              # Project documentation
```

## 🎯 Content Overview

### Personal Information
- **Name**: Ishleen Lamba
- **University**: Chandigarh University
- **Degree**: Bachelor of Engineering (B.E.)
- **Specialization**: Artificial Intelligence & Machine Learning
- **Duration**: 2024 – 2028

### Projects Included
1. **Intelligent Chatbot** - AI-powered conversational agent
2. **Stock Price Predictor** - ML model for financial forecasting
3. **Image Classification System** - Deep learning for image recognition
4. **Plant Disease Detection** - Computer vision for agriculture
5. **Sentiment Analysis Tool** - NLP for social media analysis
6. **Student Performance Predictor** - ML for academic outcomes

### Services Offered
- AI/ML Project Development
- Python Programming
- Data Analysis
- Web Development Basics
- Research & Learning Assistance
- AI Model Training

## 🎨 Design System

### Color Palette (Light Theme)
- **Primary**: #6366f1 (Indigo)
- **Secondary**: #ec4899 (Pink)
- **Accent**: #06b6d4 (Cyan)
- **Background**: #ffffff
- **Text Primary**: #1e293b
- **Text Secondary**: #64748b

### Color Palette (Dark Theme)
- **Primary**: #818cf8 (Light Indigo)
- **Secondary**: #f472b6 (Light Pink)
- **Accent**: #22d3ee (Light Cyan)
- **Background**: #0f172a
- **Text Primary**: #f1f5f9
- **Text Secondary**: #cbd5e1

### Typography
- **Primary Font**: Inter (body text)
- **Secondary Font**: Poppins (headings)
- **Font Weights**: 300, 400, 500, 600, 700

### Spacing System
- Based on 0.5rem (8px) increments
- Consistent spacing throughout the design
- Responsive spacing for different screen sizes

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px and above

## 🔧 Customization Guide

### Changing Colors
Modify the CSS variables in `:root` and `[data-theme="dark"]` selectors:

```css
:root {
  --primary-color: #your-color;
  --secondary-color: #your-color;
  --accent-color: #your-color;
}
```

### Updating Content
1. **Personal Information**: Edit the text content in `index.html`
2. **Projects**: Modify project cards in the projects section
3. **Skills**: Update skills grid in the about section
4. **Services**: Edit service cards in the services section

### Adding New Projects
Add a new project card following this structure:

```html
<div class="project-card">
  <div class="project-image">
    <i class="fas fa-icon-name"></i>
  </div>
  <div class="project-content">
    <h3 class="project-title">Project Title</h3>
    <p class="project-description">Project description...</p>
    <div class="project-tech">
      <span class="tech-tag">Tech 1</span>
      <span class="tech-tag">Tech 2</span>
    </div>
  </div>
</div>
```

### Updating Contact Information
Modify the contact details in the contact section:

```html
<div class="contact-text">
  <h4>Email</h4>
  <p>your.email@domain.com</p>
</div>
```

## 🚀 Deployment

### GitHub Pages
1. Push code to GitHub repository
2. Go to repository Settings → Pages
3. Select source branch (usually `main`)
4. Website will be available at `https://yourusername.github.io/repository-name`

### Netlify
1. Drag and drop project folder to Netlify
2. Website will be automatically deployed
3. Custom domain can be configured

### Vercel
1. Import GitHub repository to Vercel
2. Automatic deployments on push
3. Custom domain support available

## 🔍 Performance Optimizations

- **CSS Animations**: Hardware-accelerated transforms
- **Image Optimization**: Font Awesome icons instead of images
- **Lazy Loading**: Intersection Observer for scroll animations
- **Minified Code**: Production-ready CSS and JavaScript
- **Mobile-First**: Optimized for mobile devices

## 🌟 Future Enhancements

### Potential Improvements
- **Blog Section**: Add a blog for technical articles
- **Project Gallery**: Image carousel for project screenshots
- **Testimonials**: Client/student testimonials section
- **Skills Progress**: Animated skill bars or charts
- **Timeline Animation**: Enhanced education timeline
- **Multi-language Support**: Internationalization

### Advanced Features
- **Portfolio Analytics**: Track visitor interactions
- **Contact Form Backend**: Real email sending functionality
- **Project Filtering**: Filter projects by technology
- **Dark Mode Schedule**: Automatic dark mode based on time
- **Print Stylesheet**: Optimized printing of portfolio

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and make your own modifications. Some ideas for contributions:
- Add new animation effects
- Improve responsive design
- Add new sections or components
- Optimize performance
- Add accessibility features

## 📞 Support

If you encounter any issues or have questions about customization, please:
1. Check the browser console for JavaScript errors
2. Ensure all files are properly linked
3. Verify that you're using a modern browser
4. Clear browser cache if styles aren't updating

---

**Built with ❤️ for Ishleen Lamba - AI & ML Engineering Student at Chandigarh University**