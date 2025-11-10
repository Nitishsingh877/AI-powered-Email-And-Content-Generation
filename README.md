# ContentGenie - AI-Powered Content Creation & Personalization Platform

ContentGenie is a full-stack application that leverages AI to help users generate SEO-optimized blog posts and create dynamic email campaigns. Built with Java Spring Boot backend and React + Vite frontend.

## 🚀 Features

### AI Blog Generator
- **Topic-based Generation**: Input topic, tone, keywords, and target length
- **SEO Optimization**: AI-powered content optimized for search engines
- **Multiple Tones**: Professional, casual, friendly, and authoritative writing styles
- **Draft Management**: Save, edit, and regenerate blog posts
- **Content Library**: Manage all your generated blogs in one place

### Dynamic Email Campaign Builder
- **AI-Powered Suggestions**: Get subject lines, copy tone, and call-to-action recommendations
- **Drag-and-Drop Templates**: Choose from modern, classic, and newsletter templates
- **Campaign Management**: Create, edit, and schedule email campaigns
- **Target Audience Personalization**: Customize content based on audience segments

### Dashboard & Analytics
- **Clean Dashboard UI**: Overview of all content and campaigns
- **Live Preview**: Real-time preview of generated content
- **Performance Tracking**: Monitor content effectiveness
- **Usage Statistics**: Track blogs created, campaigns sent, and engagement metrics

## 🛠 Tech Stack

### Backend
- **Java 17** with **Spring Boot 3.2.0**
- **Spring AI** with **Vertex AI Gemini** for AI-powered content generation
- **Spring Data MongoDB** for data persistence
- **Spring Web** for REST API
- **Maven** for dependency management

### Frontend
- **React 18** with **Vite** for fast development
- **React Router** for navigation
- **Axios** for API communication
- **Lucide React** for icons
- **Modern CSS** with responsive design

### Database
- **MongoDB** for storing blogs, campaigns, and user preferences

## 📋 Prerequisites

Before running the application, ensure you have:

- **Java 17** or higher
- **Node.js 18** or higher
- **MongoDB** (local installation or MongoDB Atlas)
- **Google Cloud Project** with Vertex AI enabled
- **Google Application Default Credentials** configured
- **Maven** (for backend build)
- **npm** or **yarn** (for frontend dependencies)

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd ContentGenie
```

### 2. Backend Setup

#### Configure MongoDB
1. Install MongoDB locally or create a MongoDB Atlas account
2. Update the connection string in `backend/src/main/resources/application.properties`:
```properties
spring.data.mongodb.uri=mongodb://localhost:27017/contentgenie
# OR for MongoDB Atlas:
# spring.data.mongodb.uri=mongodb+srv://<username>:<password>@cluster.mongodb.net/contentgenie
```

#### Configure Google Cloud Vertex AI
1. Install Google Cloud CLI: https://cloud.google.com/sdk/docs/install
2. Set up Application Default Credentials:
   ```bash
   gcloud auth application-default login
   ```
   OR set environment variable:
   ```bash
   set GOOGLE_APPLICATION_CREDENTIALS=path/to/your/service-account-key.json
   ```
3. Enable Vertex AI API in your Google Cloud project
4. Configuration is already set in `application.properties`:
   ```properties
   spring.ai.vertex.ai.gemini.project-id=logical-voyage-471306-q5
   spring.ai.vertex.ai.gemini.location=us-central1
   ```

#### Run Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

## 🔑 Configuration Details

### Required Environment Variables

Ensure Google Application Default Credentials are configured:
```bash
# Option 1: Login with gcloud
gcloud auth application-default login

# Option 2: Set service account key file
set GOOGLE_APPLICATION_CREDENTIALS=path/to/service-account-key.json
```

### API Endpoints

#### Blog Endpoints
- `POST /api/blogs/generate` - Generate new blog post
- `GET /api/blogs` - Get all blog posts
- `GET /api/blogs/{id}` - Get specific blog post
- `PUT /api/blogs/{id}` - Update blog post
- `DELETE /api/blogs/{id}` - Delete blog post
- `POST /api/blogs/{id}/regenerate` - Regenerate blog content

#### Email Campaign Endpoints
- `POST /api/emails/suggestions` - Generate AI suggestions
- `POST /api/emails/campaigns` - Create new campaign
- `GET /api/emails/campaigns` - Get all campaigns
- `GET /api/emails/campaigns/{id}` - Get specific campaign
- `PUT /api/emails/campaigns/{id}` - Update campaign
- `DELETE /api/emails/campaigns/{id}` - Delete campaign

## 🎯 Usage Guide

### Generating Blog Posts
1. Navigate to the "Blog Generator" section
2. Fill in the form:
   - **Topic**: Main subject of your blog
   - **Tone**: Choose writing style (professional, casual, friendly, authoritative)
   - **Keywords**: SEO keywords (comma-separated)
   - **Length**: Target word count (100-2000 words)
3. Click "Generate Blog" and wait for AI processing
4. Review the generated content in the preview tab
5. Save or regenerate as needed

### Creating Email Campaigns
1. Go to "Email Campaigns" section
2. Use AI Suggestions:
   - Select campaign type (promotional, newsletter, welcome, abandoned-cart)
   - Define target audience
   - Specify product/service
   - Get AI-generated subject lines and content
3. Create Campaign:
   - Enter campaign name
   - Choose or customize subject line
   - Select email template
   - Edit content as needed
4. Save and manage campaigns

### Dashboard Overview
- View statistics for total blogs and campaigns
- See recent activity
- Quick access to all features
- Monitor content performance

## 🔧 Customization

### Adding New AI Models
To integrate different AI services, modify the `GeminiService.java`:
```java
// Add new service methods
public String generateWithCustomModel(String prompt) {
    // Implement custom AI integration
}
```

### Custom Email Templates
Add new templates in `EmailCampaigns.jsx`:
```javascript
const templates = [
    // Add your custom template
    { id: 'custom', name: 'Custom Template', preview: 'Your description' }
];
```

### Styling Customization
Modify `App.css` for global styles or create component-specific CSS files.

## 🚀 Deployment

### Backend Deployment
1. Build the JAR file:
```bash
mvn clean package
```
2. Deploy to your preferred platform (AWS, Heroku, etc.)
3. Set environment variables for production

### Frontend Deployment
1. Build for production:
```bash
npm run build
```
2. Deploy the `dist` folder to your hosting service
3. Update API base URL for production

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string format
   - Verify network access for MongoDB Atlas

2. **Vertex AI Errors**
   - Verify Google Cloud credentials are configured
   - Check Vertex AI API is enabled in your project
   - Ensure proper project ID and region settings
   - Verify billing is enabled for your Google Cloud project

3. **CORS Issues**
   - Verify frontend URL in `WebConfig.java`
   - Check if both servers are running on correct ports

4. **Build Errors**
   - Ensure Java 17+ is installed
   - Clear Maven cache: `mvn clean`
   - Update Node.js to latest LTS version

## 📝 Development Notes

### Code Structure
```
ContentGenie/
├── backend/
│   ├── src/main/java/com/contentgenie/
│   │   ├── controller/     # REST controllers
│   │   ├── service/        # Business logic
│   │   ├── model/          # Data models
│   │   ├── repository/     # Data access
│   │   ├── dto/            # Data transfer objects
│   │   └── config/         # Configuration classes
│   └── src/main/resources/
│       └── application.properties
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   └── App.jsx         # Main app component
│   └── package.json
└── README.md
```

### Best Practices
- Follow REST API conventions
- Use proper error handling
- Implement input validation
- Add loading states for better UX
- Use environment variables for sensitive data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation

---

**Happy Content Creating with ContentGenie! 🎉**