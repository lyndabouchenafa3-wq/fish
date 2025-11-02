# Security Awareness Training - Recruitment Portal Simulation

## Overview
A bilingual (English/French) educational demonstration site that simulates a personalized recruitment portal to teach users about phishing and credential security risks. The application features a professional Microsoft-inspired design while clearly marking itself as a security awareness training exercise.

## Purpose
This application serves as an educational tool for security awareness training. It demonstrates how convincing phishing attempts can appear while maintaining ethical transparency through prominent warning labels and disclaimers.

## Project Architecture

### Technology Stack
- **Frontend**: React with TypeScript, Tailwind CSS, Shadcn UI components
- **Backend**: Express.js with in-memory storage (MemStorage)
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state, React Context for language
- **Styling**: Microsoft Fluent Design inspired color palette

### Key Features
1. **Bilingual Interface**: Complete English/French translation support with live toggle
2. **Simulated Recruitment Portal**: Personalized welcome for "Lynda Sofia Bouchenafa" with 7 professional job roles
3. **Security Awareness Elements**:
   - Red "SECURITY AWARENESS TRAINING" label (top-right corner)
   - Prominent amber warning banner on all pages
   - Clear disclaimers about demonstration nature
4. **Data Collection**: Captures and displays all submitted credentials for training review
5. **Admin Dashboard**: Review interface for trainers to see all submissions

## Application Flow

### 1. Login Page (`/`)
- Displays personalized welcome message
- Lists 7 available job roles with checkmark icons
- Login form with email/password fields
- Security badges ("Verified Profile", "Secure Connection")
- Language toggle (EN/FR)
- Stores credentials in sessionStorage upon submission

### 2. Application Page (`/application`)
- Role selection dropdown (7 options)
- Start date picker
- Background information textarea
- Retrieves login credentials from sessionStorage
- Submits combined data (login + application) to backend

### 3. Admin Dashboard (`/admin`)
- Statistics cards showing total and today's submissions
- Grid of submission cards with all captured data
- Delete functionality for individual submissions
- Fully bilingual interface

## Data Structure

### Submission Schema
```typescript
{
  id: string;
  email: string;
  password: string;
  selectedRole: string | null;
  startDate: string | null;
  backgroundInfo: string | null;
  language: string;
  submittedAt: Date;
}
```

## API Routes

### `POST /api/submissions`
Creates a new submission with login and application data.

**Request Body:**
```json
{
  "email": "string",
  "password": "string",
  "selectedRole": "string",
  "startDate": "string",
  "backgroundInfo": "string",
  "language": "en" | "fr"
}
```

### `GET /api/submissions`
Retrieves all submissions sorted by submission date (newest first).

### `DELETE /api/submissions/:id`
Deletes a specific submission by ID.

## Available Job Roles

1. Public Relations Officer
2. Communication & Media Specialist
3. Cultural Project Manager
4. Content Strategist / Social Media Manager
5. Brand Communication Executive
6. Corporate Affairs Coordinator
7. Event & Partnership Manager

All roles are fully translated in both English and French.

## Design Guidelines

### Colors (Microsoft Palette)
- **Primary Blue**: `#0078D4` (hsl(207 90% 54%))
- **Success Green**: `#107C10` (for checkmarks)
- **Warning Amber**: `#FF8C00` (for warning banner)
- **Destructive Red**: For demo label badge

### Typography
- **Font**: Segoe UI (Microsoft's system font) with fallback to system fonts
- **Sizes**: H1 (2rem), H2 (1.5rem), Body (1rem), Small (0.875rem)

### Component Standards
- Input heights: `h-12` (48px)
- Card padding: `p-8` for main cards, `p-6` for secondary
- Border radius: `rounded-lg` for cards, `rounded-md` for inputs
- Shadows: `shadow-lg` for elevated cards

## Development Notes

### Session Management
- Login credentials are stored in `sessionStorage` to persist between route navigation
- Data is cleared when browser session ends
- This is intentional for the training demonstration (not production security)

### Storage
- Uses in-memory storage (MemStorage) for simplicity
- Data persists during runtime but clears on server restart
- Suitable for training sessions and demonstrations

### Testing Considerations
- All interactive elements have `data-testid` attributes
- Components are designed for E2E testing with Playwright
- Forms validate required fields before submission

## Running the Application

The application runs on a single port (5000) with both frontend and backend:

```bash
npm run dev
```

This starts:
- Express server for backend API
- Vite server for frontend (served through Express)

## Security & Ethics

**Important**: This application is designed for educational purposes only. It includes:

1. **Clear Warning Labels**: Red "SECURITY AWARENESS TRAINING" badge visible on all pages
2. **Warning Banners**: Amber alert banner instructing users not to enter real passwords
3. **Transparent Intent**: All text clearly indicates this is a demonstration/training exercise
4. **No Malicious Intent**: Data is only used for training review by authorized trainers

The goal is to educate users about phishing risks while maintaining complete transparency and ethical standards.

## Future Enhancements

Potential additions for expanded training programs:
- Analytics dashboard showing common user mistakes
- Multiple phishing scenarios/templates
- Export functionality for training reports
- Educational debrief page explaining red flags
- User completion tracking and certificates
