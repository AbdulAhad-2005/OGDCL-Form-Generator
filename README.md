# OGDCL Form Generator - Custom Office Form Management System# OGDCL Form Generator - Custom Office Form Management System



A powerful, open-source form management platform for creating, managing, and approving custom office forms. Built with modern web technologies and Azure AD authentication.A powerful, open-source form management platform for creating, managing, and approving custom office forms. Built with modern web technologies and Azure AD authentication.



## 🎯 Overview## Quick Start



This application was originally built for **OGDCL (Oil and Gas Development Company Limited)** to streamline their custom office form generation, submission, and approval workflows. Now it's available as a public tool for anyone who needs a robust form management system.### Prerequisites



**Key Features:**- Node.js (v16 or higher)

- 🏗️ Drag-and-drop form builder with 15+ field types- Supabase account and project

- 👥 Multi-role portal system (Admin, Manager, End User)- Git

- ✅ Approval workflow management

- 🔐 Azure AD integration for enterprise security### 1. Environment Setup

- 📊 Comprehensive analytics and reporting

- 📄 Form templates and versioning**Backend Setup:**

- 🔔 Real-time notifications

- 📱 Fully responsive design with Tailwind CSS```bash

cd backend

## 🚀 Quick Startnpm install

```

### Prerequisites

Copy `.env.example` to `.env` and update with your Supabase credentials:

- **Node.js** v18+ and npm

- **Supabase** account (free tier available at [supabase.com](https://supabase.com))```env

- **Git** for version controlDATABASE_URL=your_supabase_connection_string

- **Azure AD account** (optional, for authentication setup)SUPABASE_ANON_KEY=your_supabase_anon_key

PORT=5001

### 1. Clone RepositoryFRONTEND_URL=http://localhost:3000

```

```bash

git clone https://github.com/AbdulAhad-2005/OGDCL-Form-Generator.git**Frontend Setup:**

cd OGDCL-Form-Generator

``````bash

cd ../frontend

### 2. Backend Setupnpm install

```

```bash

cd backend### 2. Database Setup



# Install dependenciesRun the database initialization script:

npm install

```bash

# Copy environment filecd backend

cp .env.example .env# Initialize database only

```npm run setup-db



**Configure `.env` file:**# Or initialize with sample data

npm run setup-db-with-samples

```env```

# Server Configuration

PORT=5000### 3. Start the Application

NODE_ENV=development

FRONTEND_URL=http://localhost:3000**Start Backend:**



# Supabase Configuration```bash

SUPABASE_URL=your_supabase_project_url_herecd backend

SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_herenpm run dev

SUPABASE_ANON_KEY=your_supabase_anon_key_here```



# File Upload Configuration**Start Frontend (in another terminal):**

MAX_FILE_SIZE=10485760  # 10MB in bytes

ALLOWED_FILE_TYPES=image/*,application/pdf,.doc,.docx,.txt```bash

cd frontend

# Securitynpm run dev

JWT_SECRET=your_jwt_secret_here```

BCRYPT_ROUNDS=12

Visit `http://localhost:3000` to access the form builder.

# Email Configuration (for notifications)

SMTP_HOST=smtp.gmail.com## Issues Fixed

SMTP_PORT=587

SMTP_USER=your_email@gmail.com### ✅ Scrolling Problem

SMTP_PASS=your_app_password

- Fixed vertical scrolling in form builder canvas

# Rate Limiting- Forms with many fields now properly scroll

RATE_LIMIT_WINDOW_MS=900000  # 15 minutes- Preview mode also has proper scrolling support

RATE_LIMIT_MAX_REQUESTS=100

### ✅ Database Row Level Security

# CORS Configuration

CORS_ORIGIN=http://localhost:3000- Fixed RLS policies to allow form creation and updates

```- Separated database initialization from sample data

- Added proper error handling for database operations

**Setup Database:**

### ✅ Auto-save Error on Form Edit

```bash

# Initialize database schema- Fixed auto-save triggering immediately after form load

npm run setup-db- Improved error handling to not show errors for auto-save failures

- Added loading state checks to prevent premature saves

# Or with sample data

npm run setup-db-with-samples### ✅ Better Routing and Navigation

```

- Added proper header with navigation

**Start Backend:**- Improved routing structure

- Added back button in form builder

```bash- Better UX with header hiding in full-screen modes

npm run dev

# Server runs on http://localhost:5000### ✅ Database Scripts

```

- `database/init-database.sql` - Clean database initialization

### 3. Frontend Setup- `database/sample-data.sql` - Sample forms and templates

- `setup-database.js` - Automated setup script with error handling

```bash

cd ../frontend## Features



# Install dependencies### ✨ Advanced Form Builder

npm install

- **Drag & Drop Interface**: Intuitive field placement with react-dnd

# Copy environment file- **Rich Field Types**: Text, email, file upload, signature, layout elements

cp .env.example .env- **Field Settings**: Comprehensive validation and styling options

```- **Preview Mode**: Real-time form preview with proper scrolling

- **Auto-save**: Automatic form saving during editing (improved)

**Configure `.env` file:**

### 🔒 Approval Workflow

```env

# API Configuration- **Manager Assignment**: Assign forms to specific managers

VITE_API_URL=http://localhost:5000/api- **Approval Process**: Configurable approval requirements

- **Status Tracking**: Track submission status through approval pipeline

# Azure AD Configuration (Optional - for authentication)- **Comments System**: Managers can add comments during approval

VITE_AZURE_CLIENT_ID=your_azure_client_id

VITE_AZURE_TENANT_ID=your_azure_tenant_id### 🚀 Publishing & Sharing

VITE_AZURE_REDIRECT_URI=http://localhost:3000

```- **Form Publishing**: Publish forms for public access

- **Direct Links**: Shareable form URLs

**Start Frontend:**- **Form Gallery**: Browse available forms for submission

- **Template System**: Create forms from predefined templates

```bash

npm run dev### 📊 Dashboard & Analytics

# Application runs on http://localhost:3000

```- **Admin Dashboard**: Overview of forms and submissions

- **Manager Dashboard**: Approval queue and history

### 4. Access Application- **Statistics**: Form usage and submission metrics

- **Export Options**: Export submission data

- **Main App**: [http://localhost:3000](http://localhost:3000)

- **Admin Portal**: [http://localhost:3000/admin](http://localhost:3000/admin)## Architecture

- **Manager Dashboard**: [http://localhost:3000](http://localhost:3000) (default)

- **End User Portal**: [http://localhost:3000/submit](http://localhost:3000/submit)### Frontend (React + Vite)



## 📁 Project Structure- **React 18** with modern hooks and context

- **Vite** for fast development and building

```- **Tailwind CSS** for styling

OGDCL-Form-Generator/- **React DnD** for drag-and-drop functionality

├── frontend/                    # React + Vite application- **React Router** for navigation

│   ├── src/- **Axios** for API communication

│   │   ├── components/

│   │   │   ├── FormBuilder/     # Drag-and-drop form builder### Backend (Node.js + Express)

│   │   │   │   ├── FormCanvas.jsx

│   │   │   │   ├── FieldRenderer.jsx- **Express.js** REST API server

│   │   │   │   ├── FieldSettings.jsx- **Supabase** for database and real-time features

│   │   │   │   ├── FormField.jsx- **UUID** for unique form identification

│   │   │   │   ├── Sidebar.jsx- **CORS** enabled for frontend communication

│   │   │   │   └── Toolbar.jsx

│   │   │   ├── Dashboard.jsx     # Admin dashboard### Database (PostgreSQL via Supabase)

│   │   │   ├── ManagerDashboard.jsx

│   │   │   ├── FormsList.jsx     # Forms management- **Forms**: Store form configurations and metadata

│   │   │   ├── FormSubmissionPage.jsx- **Submissions**: Store form submission data

│   │   │   ├── SubmissionsList.jsx- **Approvals**: Handle approval workflow

│   │   │   ├── LoginPage.jsx- **Templates**: Predefined form templates

│   │   │   ├── ManagerLogin.jsx

│   │   │   ├── Header.jsx## API Endpoints

│   │   │   ├── ErrorBoundary.jsx

│   │   │   ├── ProtectedRoute.jsx### Forms

│   │   │   └── portals/

│   │   │       ├── AdminPortal.jsx- `GET /api/forms` - Get all forms

│   │   │       ├── ManagerPortal.jsx- `GET /api/forms/:id` - Get specific form

│   │   │       └── EndUserPortal.jsx- `POST /api/forms` - Create new form

│   │   ├── services/- `PUT /api/forms/:id` - Update form

│   │   │   └── api.js           # Axios API configuration- `DELETE /api/forms/:id` - Delete form

│   │   ├── config/- `PATCH /api/forms/:id/publish` - Publish form

│   │   │   ├── api.js           # API base URL- `PATCH /api/forms/:id/unpublish` - Unpublish form

│   │   │   ├── authConfig.js    # Azure AD config

│   │   │   └── constants.js     # Environment variables & constants### Submissions

│   │   ├── contexts/

│   │   │   └── AuthContext.jsx  # Auth state management- `GET /api/submissions` - Get all submissions

│   │   ├── utils/- `POST /api/submissions` - Create new submission

│   │   │   ├── constants.js     # App constants- `GET /api/submissions/:id` - Get specific submission

│   │   │   └── helpers.js       # Utility functions

│   │   ├── App.jsx### Approvals

│   │   ├── index.css

│   │   └── main.jsx- `GET /api/approvals` - Get pending approvals

│   ├── .env.example             # Example environment variables- `POST /api/approvals/:id/approve` - Approve submission

│   ├── .gitignore- `POST /api/approvals/:id/reject` - Reject submission

│   ├── vite.config.js

│   ├── tailwind.config.js## Troubleshooting

│   ├── postcss.config.js

│   └── package.json### Common Issues

│

├── backend/                     # Node.js + Express server1. **Database Connection Errors**

│   ├── config/

│   │   └── database.js          # Supabase connection   - Verify your DATABASE_URL and SUPABASE_ANON_KEY in .env

│   ├── controllers/             # Route controllers   - Make sure your Supabase project is active

│   │   ├── formsController.js   - Run the database setup script again

│   │   ├── submissionsController.js

│   │   ├── approvalsController.js2. **Form Creation Fails**

│   │   └── usersController.js

│   ├── routes/                  # API routes   - Check browser console for errors

│   │   ├── forms.js   - Verify database policies are correctly set

│   │   ├── submissions.js   - Check backend logs for detailed error messages

│   │   ├── approvals.js

│   │   ├── users.js3. **Scrolling Issues**

│   │   └── test.js

│   ├── middleware/   - Clear browser cache

│   │   └── auth.js              # Authentication middleware   - Check that the latest CSS changes are applied

│   ├── database/   - Verify container heights in developer tools

│   │   ├── init-database.sql   # Schema definition

│   │   └── sample-data.sql     # Sample forms & data4. **Auto-save Problems**

│   ├── .env.example   - Ensure the form has a title before editing fields

│   ├── .gitignore   - Check network tab for API call errors

│   ├── server.js               # Express server   - Look for console errors in browser

│   ├── setup-database.js       # Database setup script

│   ├── package.json## Development

│   ├── test-api.js

│   └── debug-db.js### Adding New Field Types

│

├── README.md                    # This file1. Add field type to `Sidebar.jsx`

├── AZURE_AUTH_README.md        # Azure AD setup guide2. Implement rendering in `FieldRenderer.jsx`

├── COMPLETE_README.md          # Complete documentation3. Add settings in `FieldSettings.jsx`

├── PORTAL_ACCESS_GUIDE.md      # Portal access details4. Update validation in form submission

├── ROUTING_GUIDE.md            # Routing documentation

├── .gitignore                  # Root .gitignore### Customizing Styles

└── .env.example                # Root env example

```- Main styles in `src/index.css`

- Component-specific styles use Tailwind classes

## 🔧 Configuration Guides- Form builder layout uses CSS Grid and Flexbox



### Supabase Setup### Database Changes



1. **Create account** at [supabase.com](https://supabase.com)- Create migration files for schema changes

2. **Create new project** - choose PostgreSQL database- Test changes in development first

3. **Get credentials** from **Project Settings → API**:- Update both init-database.sql and sample-data.sql

   - Project URL: `SUPABASE_URL`

   - `anon` key: `SUPABASE_ANON_KEY`## Support

   - `service_role` key: `SUPABASE_SERVICE_ROLE_KEY`

4. **Copy to backend `.env`**For issues or questions:



### Azure AD Setup (Optional)1. Check the troubleshooting section above

2. Review browser console and network tabs

For enterprise authentication using Azure AD, see [AZURE_AUTH_README.md](./AZURE_AUTH_README.md) for step-by-step setup instructions.3. Check backend logs for API errors

4. Verify database connection and policies

## 📚 Features & Capabilities

## License

### Form Builder

- **Field Types**: Text, Email, Number, Select, Checkbox, Radio, Textarea, Date, File upload, Signature, and moreThis project is for educational and development purposes.

- **Validation Rules**: Required, min/max length, email format, number ranges, custom patterns

- **Sections**: Organize fields into logical sections- **File upload** support with validation

- **Conditional Logic**: Show/hide fields based on conditions- **CORS** enabled for cross-origin requests

- **Auto-save**: Form drafts are automatically saved

- **Preview Mode**: Test forms before publishing### Database (Supabase PostgreSQL)

- **Templates**: Reuse form templates across projects

- **Forms**: Store form configurations and metadata

### Approval Workflow- **Submissions**: Store user form submissions

- **Multi-step Approvals**: Route forms through approval chains- **Approvals**: Track approval workflow

- **Manager Dashboard**: View and approve/reject submissions- **Templates**: Predefined form templates

- **Comments & Feedback**: Add notes during approval

- **Status Tracking**: Real-time submission status updates## Setup Instructions

- **Audit Trail**: Complete history of all actions

### Prerequisites

### Analytics & Reporting

- **Admin Dashboard**: Overview of all forms and submissions- Node.js 18+ and npm

- **Performance Metrics**: Track submission rates and approval times- Supabase account and project

- **User Activity**: Monitor user engagement

- **Export Data**: Download forms and submissions as CSV/Excel### Backend Setup



## 🔐 Security & Authentication1. Navigate to backend directory:



### Authentication Methods   ```bash

   cd merged-form-builder/backend

1. **Azure AD** (Recommended for enterprise)   ```

   - SSO integration for single sign-on

   - Centralized user management2. Install dependencies:

   - Automatic user provisioning

   - Complete setup in [AZURE_AUTH_README.md](./AZURE_AUTH_README.md)   ```bash

   npm install

2. **Public Access** (No authentication)   ```

   - Remove auth middleware for open submissions

   - Still requires approval workflow for sensitive forms3. Create environment file:

   - Useful for public feedback and surveys

   ```bash

### Data Security   cp .env.example .env

   ```

- ✅ HTTPS/SSL support for production

- ✅ CORS protection against unauthorized requests4. Configure environment variables in `.env`:

- ✅ SQL injection prevention via parameterized queries

- ✅ XSS protection through React sanitization   ```env

- ✅ Environment variable protection (never committed to git)   SUPABASE_URL=your_supabase_project_url

- ✅ User data isolation by role   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

- ✅ Rate limiting to prevent abuse   SUPABASE_ANON_KEY=your_anon_key

- ✅ JWT token-based authentication   ```



## 🚢 Deployment5. Set up database schema:



### Frontend Deployment   - Go to your Supabase project dashboard

   - Open the SQL Editor

#### Vercel (Recommended)   - Copy and run the contents of `database/schema.sql`

```bash

npm i -g vercel6. Start the server:

vercel --prod   ```bash

```   npm run dev

   ```

#### Netlify

```bash### Frontend Setup

npm run build

# Deploy dist/ folder to Netlify1. Navigate to frontend directory:

```

   ```bash

#### Docker   cd merged-form-builder/frontend

```dockerfile   ```

FROM node:18-alpine

WORKDIR /app2. Install dependencies:

COPY frontend .

RUN npm install && npm run build   ```bash

EXPOSE 3000   npm install

CMD ["npm", "run", "preview"]   ```

```

3. Create environment file:

**Environment Variables:**

```env   ```bash

VITE_API_URL=https://your-api-domain.com/api   echo "VITE_API_URL=http://localhost:5000/api" > .env

VITE_AZURE_CLIENT_ID=your_production_client_id   ```

VITE_AZURE_TENANT_ID=your_production_tenant_id

VITE_AZURE_REDIRECT_URI=https://yourdomain.com4. Start the development server:

```   ```bash

   npm run dev

### Backend Deployment   ```



#### Railway### Supabase Configuration

1. Push code to GitHub

2. Connect Railway to GitHub repository1. **Create a new Supabase project** at https://supabase.com

3. Set environment variables in Railway dashboard2. **Get your credentials** from Project Settings > API

4. Deploy automatically on push3. **Run the database schema** from `backend/database/schema.sql`

4. **Configure Row Level Security** policies as needed

#### Render5. **Update environment variables** with your Supabase credentials

```bash

# Create render.yaml in root## Usage

# Railway dashboard → New → Blueprint from GitHub

```### Creating Forms



#### Heroku (Classic)1. Access the admin dashboard at `http://localhost:3000`

```bash2. Click "Create New Form"

heroku create your-app-name3. Use the drag-and-drop interface to add fields

heroku config:set PORT=50004. Configure field settings in the sidebar

git push heroku main5. Save and publish your form

```

### Form Submissions

**Environment Variables:**

```env1. Access the end-user interface at `http://localhost:3000/submit`

DATABASE_URL=postgresql://user:pass@host:port/db2. Browse available published forms

SUPABASE_URL=production_supabase_url3. Fill out and submit forms

SUPABASE_SERVICE_ROLE_KEY=production_service_key4. Track submission status

PORT=5000

NODE_ENV=production### Managing Approvals

FRONTEND_URL=https://yourdomain.com

CORS_ORIGIN=https://yourdomain.com1. Access the manager dashboard at `http://localhost:3000/manager`

```2. Review pending submissions

3. Approve or reject with comments

### Database (Supabase)4. Track approval history



- ✅ Fully managed PostgreSQL## API Endpoints

- ✅ Automatic backups

- ✅ Point-in-time recovery### Forms

- ✅ No additional setup required

- ✅ Free tier available with limits- `GET /api/forms` - List all forms

- `GET /api/forms/:id` - Get specific form

**Production Setup:**- `POST /api/forms` - Create new form

1. Create separate Supabase project for production- `PUT /api/forms/:id` - Update form

2. Configure backups in Supabase dashboard- `DELETE /api/forms/:id` - Delete form

3. Enable SSL enforcement- `PATCH /api/forms/:id/publish` - Publish form

4. Set up read replicas for scaling- `PATCH /api/forms/:id/unpublish` - Unpublish form

5. Monitor disk usage and upgrade if needed

### Submissions

## 🛠️ Development

- `GET /api/submissions` - List all submissions

### Adding New Field Types- `GET /api/submissions/form/:formId` - Get form submissions

- `POST /api/submissions` - Create submission

1. **Update Sidebar** (`frontend/src/components/FormBuilder/Sidebar.jsx`)- `PUT /api/submissions/:id` - Update submission

   - Add field type option- `DELETE /api/submissions/:id` - Delete submission

   - Define default properties

### Approvals

2. **Add Renderer** (`frontend/src/components/FormBuilder/FieldRenderer.jsx`)

   - Create rendering component for new field- `GET /api/approvals` - List all approvals

   - Handle user interactions- `GET /api/approvals/pending` - Get pending approvals

- `GET /api/approvals/manager/:managerId` - Get manager approvals

3. **Add Settings** (`frontend/src/components/FormBuilder/FieldSettings.jsx`)- `POST /api/approvals/:submissionId/approve` - Approve submission

   - Add configuration options- `POST /api/approvals/:submissionId/reject` - Reject submission

   - Validation settings

## Project Structure

4. **Update Validation** (`frontend/src/utils/helpers.js`)

   - Add validation logic```

   - Error messagesmerged-form-builder/

├── frontend/

5. **Update Constants** (`frontend/src/config/constants.js`)│   ├── src/

   - Add to `FIELD_TYPES` object│   │   ├── components/

│   │   │   ├── FormBuilder/         # Form builder components

### Adding API Endpoints│   │   │   ├── Dashboard.jsx        # Admin dashboard

│   │   │   ├── EndUserHome.jsx      # End user interface

1. **Create Controller** (`backend/controllers/`)│   │   │   └── ManagerDashboard.jsx # Manager interface

   ```javascript│   │   ├── services/

   // controllers/newController.js│   │   │   └── api.js              # API service layer

   exports.action = async (req, res) => {│   │   └── App.jsx                 # Main app component

     // Implementation│   ├── package.json

   };│   └── tailwind.config.js

   ```├── backend/

│   ├── config/

2. **Add Route** (`backend/routes/`)│   │   └── database.js             # Supabase configuration

   ```javascript│   ├── controllers/                # API controllers

   // routes/new.js│   ├── routes/                     # API routes

   const router = require('express').Router();│   ├── server.js                   # Express server

   const controller = require('../controllers/newController');│   └── package.json

   └── database/

   router.post('/', controller.action);    └── schema.sql                  # Database schema

   module.exports = router;```

   ```

## Customization

3. **Register Route** (`backend/server.js`)

   ```javascript### Adding New Field Types

   app.use('/api/new', require('./routes/new'));

   ```1. Add field type to `Sidebar.jsx` fieldTypes object

2. Implement rendering in `FieldRenderer.jsx`

4. **Update Frontend Service** (`frontend/src/services/api.js`)3. Add settings in `FieldSettings.jsx`

   ```javascript4. Update default labels and placeholders

   export const apiCall = () => api.post('/new', {});

   ```### Styling Customization



### Database Schema Changes- Modify `tailwind.config.js` for theme changes

- Update `index.css` for custom styles

1. **Create Migration** (`backend/database/migrations/`)- Component styles are in Tailwind classes

2. **Update Schema** (`backend/database/init-database.sql`)

3. **Run Migration** (`npm run setup-db`)### Database Customization



## 📝 API Documentation- Modify `schema.sql` for database changes

- Update API controllers for new fields

### Core Endpoints- Adjust frontend models accordingly



**Forms:**## Deployment

- `GET /api/forms` - List all forms

- `POST /api/forms` - Create new form### Frontend (Vercel/Netlify)

- `GET /api/forms/:id` - Get form details

- `PUT /api/forms/:id` - Update form1. Build the project: `npm run build`

- `DELETE /api/forms/:id` - Delete form2. Deploy the `dist` folder

3. Set environment variables in deployment platform

**Submissions:**

- `POST /api/submissions` - Submit form### Backend (Railway/Heroku)

- `GET /api/submissions` - List submissions (paginated)

- `GET /api/submissions/:id` - Get submission details1. Configure production environment variables

- `PUT /api/submissions/:id` - Update submission2. Deploy backend to hosting service

- `DELETE /api/submissions/:id` - Delete submission3. Update frontend API URL to production backend



**Approvals:**### Database (Supabase)

- `GET /api/approvals` - List pending approvals

- `GET /api/approvals/:id` - Get approval details- Already hosted on Supabase cloud

- `PUT /api/approvals/:id` - Approve/Reject submission- Configure production security policies

  - Body: `{ status: "approved|rejected", comments: "..." }`- Set up backups and monitoring



**Users:**## Contributing

- `GET /api/users` - List users (admin only)

- `GET /api/users/profile` - Get current user profile1. Fork the repository

- `PUT /api/users/:id` - Update user2. Create a feature branch

3. Make your changes

For complete API documentation, see [COMPLETE_README.md](./COMPLETE_README.md)4. Test thoroughly

5. Submit a pull request

## 🐛 Troubleshooting

## License

### Environment Variables Not Loading

This project is licensed under the MIT License.

**Frontend:**

- ✅ Ensure variables start with `VITE_` prefix## Support

- ✅ Restart dev server after `.env` changes

- ✅ Access via: `import.meta.env.VITE_VARIABLE_NAME`For issues and questions, please check the documentation or create an issue in the project repository.

- ✅ Never use in build-time configurations

**Backend:**
- ✅ Ensure `.env` is in root `backend/` directory
- ✅ Access via: `process.env.VARIABLE_NAME`
- ✅ Verify `.env` is in `.gitignore`

### Database Connection Issues

```bash
# Test connection
cd backend
node test-db-connection.js

# Verify .env has correct SUPABASE_URL
# Check Supabase project is active
# Verify service role key has database permissions
```

### CORS Errors

- ✅ Verify `FRONTEND_URL` matches frontend URL exactly
- ✅ Check backend `CORS_ORIGIN` setting
- ✅ Ensure backend is running on correct port
- ✅ Clear browser cache and try again

### Authentication Issues

See [AZURE_AUTH_README.md](./AZURE_AUTH_README.md) for detailed troubleshooting

### Form Builder Issues

- ✅ Check browser console for errors
- ✅ Clear local storage: `localStorage.clear()`
- ✅ Verify all field properties are valid
- ✅ Test with sample form first

## 📖 Additional Documentation

- **[AZURE_AUTH_README.md](./AZURE_AUTH_README.md)** - Detailed Azure AD setup and configuration
- **[COMPLETE_README.md](./COMPLETE_README.md)** - Comprehensive feature documentation
- **[PORTAL_ACCESS_GUIDE.md](./PORTAL_ACCESS_GUIDE.md)** - Portal roles and access control
- **[ROUTING_GUIDE.md](./ROUTING_GUIDE.md)** - Application routing structure

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository** on GitHub
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes** and test thoroughly
4. **Commit with clear messages**: `git commit -m 'Add amazing feature'`
5. **Push to your fork**: `git push origin feature/amazing-feature`
6. **Create a Pull Request** with detailed description

### Contribution Guidelines

- Follow existing code style and conventions
- Add comments for complex logic
- Test all changes thoroughly
- Update documentation for new features
- Ensure no sensitive data in commits

## 📋 Issues & Support

- **Found a Bug?** [Create an Issue](https://github.com/AbdulAhad-2005/OGDCL-Form-Generator/issues)
- **Have a Question?** [Start a Discussion](https://github.com/AbdulAhad-2005/OGDCL-Form-Generator/discussions)
- **Security Concern?** Email: security@ogdcl-forms.com

## 📄 License

This project is licensed under the **MIT License** - see [LICENSE](./LICENSE) file for details.

You are free to:
- ✅ Use commercially
- ✅ Modify and distribute
- ✅ Use privately
- ✅ Use for patent claims

With conditions:
- ⚠️ Include original license and copyright
- ⚠️ Document changes to code

## 🙏 Acknowledgments

- Originally developed for **OGDCL (Oil and Gas Development Company Limited)**
- Built with:
  - [React](https://react.dev) - UI framework
  - [Vite](https://vitejs.dev) - Build tool
  - [Express.js](https://expressjs.com) - Backend framework
  - [Supabase](https://supabase.com) - Database & auth
  - [Tailwind CSS](https://tailwindcss.com) - Styling
  - [Azure AD/MSAL](https://learn.microsoft.com/en-us/azure/active-directory/develop/) - Authentication
- Community contributions and feedback

## 📞 Contact & Support

- **Email**: support@ogdcl-forms.com
- **GitHub Issues**: [Project Issues](https://github.com/AbdulAhad-2005/OGDCL-Form-Generator/issues)
- **Discussion Forum**: [Project Discussions](https://github.com/AbdulAhad-2005/OGDCL-Form-Generator/discussions)

## 🚀 Roadmap

Future planned features:
- [ ] Advanced reporting and analytics
- [ ] Email notifications integration
- [ ] Payment gateway integration
- [ ] Advanced conditional logic builder
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] Real-time collaboration
- [ ] Form versioning and rollback

## 📊 Project Statistics

- **Lines of Code**: ~5000+
- **Components**: 20+
- **API Endpoints**: 15+
- **Database Tables**: 8+
- **Supported Field Types**: 12+

---

**Made with ❤️ by [Your Organization]**

*Last Updated: November 9, 2025*

*Repository: [OGDCL-Form-Generator](https://github.com/AbdulAhad-2005/OGDCL-Form-Generator)*
