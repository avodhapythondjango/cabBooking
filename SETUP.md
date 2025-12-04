# Frontend Setup & Running Guide

## Prerequisites
- Node.js 18+
- npm 9+
- Modern web browser

## Step-by-Step Setup

### 1. Navigate to Client Directory
```bash
cd client
```

### 2. Install Dependencies
```bash
npm install
```

This will install:
- Angular 17
- Angular Material
- RxJS
- TypeScript
- And all other dependencies

**Installation time**: 2-5 minutes depending on internet speed

### 3. Verify Backend is Running
Before starting the Angular app, ensure the backend API is running:
```bash
# Should return HTTP 200
curl http://localhost:5000/swagger
```

If backend is not running, follow [Backend Setup Guide](../server/SETUP.md)

### 4. Update API Configuration (if needed)
Edit `src/app/core/services/auth.service.ts` and `src/app/core/services/drop-request.service.ts`

Default API URL: `http://localhost:5000/api`

If your backend is on a different URL:
```typescript
private apiUrl = 'http://your-backend-url:port/api/auth';
```

### 5. Run Development Server
```bash
npm start
```

Or use Angular CLI directly:
```bash
ng serve --open
```

### Expected Output
```
✔ Compiled successfully.

✔ Build complete. Watching for file changes...

→ Local:   http://localhost:4200/
```

### 6. Access the Application
```
http://localhost:4200
```

You'll be redirected to login page.

## Demo Login Credentials

```
Employee Account:
  Username: employee1
  Password: Pass@123

  Username: employee2
  Password: Pass@123

Admin Account:
  Username: admin1
  Password: Pass@123
```

## Project Structure

```
client/
├── src/
│   ├── app/
│   │   ├── app.component.ts          (Root component with toolbar)
│   │   ├── app.routes.ts             (Routing configuration)
│   │   │
│   │   ├── core/
│   │   │   ├── guards/
│   │   │   │   ├── auth.guard.ts
│   │   │   │   ├── employee.guard.ts
│   │   │   │   └── admin.guard.ts
│   │   │   │
│   │   │   ├── interceptors/
│   │   │   │   └── auth.interceptor.ts
│   │   │   │
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts
│   │   │   │   └── drop-request.service.ts
│   │   │   │
│   │   │   └── models/
│   │   │       └── drop-request.model.ts
│   │   │
│   │   └── features/
│   │       ├── auth/
│   │       │   └── login.component.ts
│   │       │
│   │       ├── employee/
│   │       │   ├── create-drop-request.component.ts
│   │       │   └── my-requests.component.ts
│   │       │
│   │       └── admin/
│   │           ├── pending-requests.component.ts
│   │           ├── assign-cab-dialog.component.ts
│   │           └── scheduled-requests.component.ts
│   │
│   ├── main.ts                       (Bootstrap file)
│   ├── index.html                    (HTML entry point)
│   └── styles.css                    (Global styles)
│
├── package.json
├── tsconfig.json
├── angular.json
└── README.md
```

## Application Flow

### Employee Workflow
1. **Login Page** (`/auth/login`)
   - Enter username & password
   - Submit to get JWT token
   - Redirected to `/employee/requests`

2. **My Requests Page** (`/employee/requests`)
   - View all drop requests
   - See status (Pending/Scheduled)
   - See green checkmark (✓) if cab assigned
   - Button to create new request

3. **Create Drop Request** (`/employee/create`)
   - Fill form (Name, ID, Location, Date/Time)
   - Submit to create request
   - Redirected back to My Requests

### Admin Workflow
1. **Login Page** (`/auth/login`)
   - Enter admin credentials
   - Redirected to `/admin/pending`

2. **Pending Requests** (`/admin/pending`)
   - View all pending requests
   - Click "Assign Cab" button

3. **Assign Cab Dialog**
   - Enter cab number (required)
   - Enter driver name (required)
   - Click "Assign"
   - Request status changes to "Scheduled"

4. **Scheduled Requests** (`/admin/scheduled`)
   - View all scheduled requests
   - See cab number & driver
   - Green checkmark (✓) indicator

## Build for Production

### 1. Build the Application
```bash
npm run build
```

This creates an optimized production build in `dist/cab-booking-client/`

### 2. Serve Production Build
```bash
# Using Angular CLI
ng serve --configuration production

# Or use a simple HTTP server
npx http-server dist/cab-booking-client -p 4200
```

### 3. Deploy to Web Server
Copy contents of `dist/cab-booking-client/` to your web server:
```bash
# Example: Copy to nginx
cp -r dist/cab-booking-client/* /usr/share/nginx/html/
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| npm install fails | Delete `node_modules`, `package-lock.json`, then try again |
| Port 4200 already in use | Change port: `ng serve --port 4300` |
| Cannot connect to backend | Ensure backend API is running on port 5000 |
| 401 Unauthorized | Token expired, login again |
| Blank page | Check browser console for errors, clear cache |
| CORS errors | Check backend CORS policy includes `http://localhost:4200` |

## Development Tools

### Angular DevTools
Install Angular DevTools extension for Chrome:
- [Chrome Extension](https://chrome.google.com/webstore/detail/angular-devtools/)
- Helps with debugging components and services

### VS Code Extensions (Recommended)
- Angular Language Service
- Material Icon Theme
- Prettier - Code Formatter
- ES7+ React/Redux/React-Native snippets

## Testing

### Run Unit Tests
```bash
npm test
```

### Run E2E Tests
```bash
npm run e2e
```

## Code Quality

### Linting
```bash
npm run lint
```

## Common Commands

```bash
# Development server
npm start

# Production build
npm run build

# Run tests
npm test

# Linting
npm run lint

# Angular CLI commands
ng generate component component-name
ng generate service service-name
ng generate interface interface-name
```

## Important Notes

### API Communication
- All HTTP requests go through `AuthInterceptor`
- JWT token is automatically added to every request
- Token is stored in localStorage
- Token expires after 8 hours

### Authentication Flow
1. User logs in → Gets JWT token
2. Token stored in localStorage
3. Token added to all API requests
4. If unauthorized (401), user is redirected to login

### Material UI
- Pre-built Material theme: Indigo & Pink
- Can customize in `src/styles.css`
- Components: Button, Card, Table, Dialog, Form, etc.

### Routing
- Routes defined in `app.routes.ts`
- Employee routes protected by `EmployeeGuard`
- Admin routes protected by `AdminGuard`
- Unauthorized users redirected to login

## Performance Optimization

### Build Size
```bash
npm run build -- --stats-json
npm install -g webpack-bundle-analyzer
webpack-bundle-analyzer dist/cab-booking-client/stats.json
```

### Lazy Loading (Future)
Components can be lazy loaded by updating routes:
```typescript
const routes: Routes = [
  {
    path: 'employee',
    loadChildren: () => import('./features/employee/employee.module').then(m => m.EmployeeModule)
  }
];
```

## Next Steps

1. ✅ Frontend is running
2. 🔄 Ensure [Backend](../server/SETUP.md) is also running
3. 🧪 Login with demo credentials
4. 📝 Test employee and admin workflows
5. 🚀 Ready for production deployment

## Support

For issues:
1. Check browser console for errors (F12)
2. Check terminal output for Angular build errors
3. Verify backend API is running
4. Clear cache: `ng cache clean`
5. Reinstall packages: `npm install`
