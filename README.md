# Email Cadence Management System

A TypeScript monorepo application for managing email cadences using Next.js, NestJS, and Temporal.io workflows.

## 📁 Project Structure

```
email_cadence/
├── apps/
│   ├── web/          # Next.js frontend (TypeScript)
│   ├── api/          # NestJS backend (TypeScript)
│   └── worker/       # Temporal.io worker (TypeScript)
├── package.json
├── tsconfig.base.json
└── README.md
```

## 🎯 Features

- **Create Email Cadences**: Define multi-step email campaigns with SEND_EMAIL and WAIT steps
- **Enroll Contacts**: Start Temporal.io workflows to execute cadences for contacts
- **Real-time Monitoring**: Query workflow state including current step, version, and status
- **Dynamic Updates**: Update cadence steps while workflows are running via Temporal signals
- **Mock Email Sending**: All emails are mocked (always succeed) for testing

## ⚡ Quick Start

```powershell
# 1. Install dependencies
npm run install:all

# 2. Start Temporal server (Docker Compose)
docker-compose up -d

# 3. Run the application
npm run dev
```

Open http://localhost:3000 to use the app!  
Access Temporal Web UI at http://localhost:8233

## 🔧 Technology Stack

- **Frontend**: Next.js 14 with TypeScript
- **Backend API**: NestJS with TypeScript
- **Workflow Engine**: Temporal.io TypeScript SDK
- **Monorepo**: npm workspaces

## 📋 Prerequisites

Before running this project, ensure you have:

1. **Node.js** (v18 or higher)
2. **npm** (v9 or higher)
3. **Temporal.io Server** running locally or accessible remotely

### Setting up Temporal.io Server

The easiest way to start Temporal is using Docker Compose (included in this project):

```powershell
# Start Temporal server
npm run temporal:start

# View logs (optional)
npm run temporal:logs

# Stop Temporal server (when done)
npm run temporal:stop
```

**Alternative options:**

```powershell
# Using Temporal CLI
temporal server start-dev

# Or using Docker directly
docker run -p 7233:7233 -p 8233:8233 temporalio/auto-setup:1.22.0
```

The server will be available at `localhost:7233` by default.
The Temporal Web UI will be available at `http://localhost:8233`.

## 🚀 Installation

### 1. Install Root Dependencies

```powershell
cd c:\Users\jcond\email_cadence\email_cadence
npm install
```

### 2. Install All App Dependencies

```powershell
# Install API dependencies
cd apps\api
npm install
cd ..\..

# Install Worker dependencies
cd apps\worker
npm install
cd ..\..

# Install Web dependencies
cd apps\web
npm install
cd ..\..
```

Or use the convenience script:

```powershell
npm run install:all
```

## ⚙️ Configuration

### Temporal.io Configuration

The following environment variables can be set to configure Temporal.io connection:

**For API (apps/api):**
- `TEMPORAL_ADDRESS` - Temporal server address (default: `localhost:7233`)
- `TEMPORAL_NAMESPACE` - Temporal namespace (default: `default`)
- `TASK_QUEUE` - Task queue name (default: `email-cadence-queue`)

**For Worker (apps/worker):**
- `TEMPORAL_ADDRESS` - Temporal server address (default: `localhost:7233`)
- `TEMPORAL_NAMESPACE` - Temporal namespace (default: `default`)
- `TASK_QUEUE` - Task queue name (default: `email-cadence-queue`)

**For Web (apps/web):**
- `NEXT_PUBLIC_API_URL` - API server URL (default: `http://localhost:3001`)

### Setting Environment Variables (Windows PowerShell)

```powershell
# Example: Configure Temporal.io server
$env:TEMPORAL_ADDRESS="localhost:7233"
$env:TEMPORAL_NAMESPACE="default"
$env:TASK_QUEUE="email-cadence-queue"
```

Or create `.env` files in each app directory.

## 🏃 Running the Application

### Step 1: Start Temporal Server

Using npm script (recommended):
```powershell
npm run temporal:start
```

Or using Docker Compose directly:
```powershell
docker-compose up -d
```

Wait a few seconds for Temporal to fully start. You can verify it's running:
```powershell
# View logs
npm run temporal:logs
# or
docker-compose logs -f temporal
```

### Step 2: Run All Services Together (Recommended)

```powershell
npm run dev
```

This starts all three applications concurrently:
- Web frontend at http://localhost:3000
- API server at http://localhost:3001
- Temporal worker

### Alternative: Run Services Individually

Open three separate terminal windows:

**Terminal 1 - API Server:**
```powershell
npm run dev:api
# or
cd apps\api
npm run start:dev
```

**Terminal 2 - Temporal Worker:**
```powershell
npm run dev:worker
# or
cd apps\worker
npm run dev
```

**Terminal 3 - Web Frontend:**
```powershell
npm run dev:web
# or
cd apps\web
npm run dev
```

## 📱 Using the Application

1. **Open the web interface** at http://localhost:3000
2. **Create a Cadence** in the "Create Cadence" tab
3. **Start an Enrollment** using the cadence ID in the "Start Enrollment" tab
4. **Monitor Workflow** progress and update running workflows in the "Monitor Workflow" tab

**Bonus:** Access Temporal Web UI at http://localhost:8233 to see workflows in Temporal's dashboard.

### Stopping the Application

**Stop the application** (web, api, worker):
Press `Ctrl+C` in the terminal running `npm run dev`

**Stop Temporal server:**
```powershell
# Using npm script
npm run temporal:stop

# Or using Docker Compose directly
docker-compose down
```

## 🔌 API Reference

### Cadence Endpoints

#### Create Cadence
```http
POST http://localhost:3001/cadences
Content-Type: application/json

{
  "name": "Welcome Flow",
  "steps": [
    {
      "id": "1",
      "type": "SEND_EMAIL",
      "subject": "Welcome",
      "body": "Hello there"
    },
    {
      "id": "2",
      "type": "WAIT",
      "seconds": 10
    },
    {
      "id": "3",
      "type": "SEND_EMAIL",
      "subject": "Follow up",
      "body": "Checking in"
    }
  ]
}
```

**Response:**
```json
{
  "id": "cad_1",
  "name": "Welcome Flow",
  "steps": [...]
}
```

#### Get Cadence
```http
GET http://localhost:3001/cadences/cad_1
```

#### Update Cadence
```http
PUT http://localhost:3001/cadences/cad_1
Content-Type: application/json

{
  "name": "Updated Welcome Flow",
  "steps": [...]
}
```

### Enrollment Endpoints

#### Create Enrollment (Start Workflow)
```http
POST http://localhost:3001/enrollments
Content-Type: application/json

{
  "cadenceId": "cad_1",
  "contactEmail": "user@example.com"
}
```

**Response:**
```json
{
  "id": "enr_1",
  "cadenceId": "cad_1",
  "contactEmail": "user@example.com",
  "workflowId": "cadence-workflow-enr_1",
  "currentStepIndex": 0,
  "stepsVersion": 1,
  "status": "RUNNING"
}
```

#### Get Enrollment Status
```http
GET http://localhost:3001/enrollments/enr_1
```

**Response:**
```json
{
  "id": "enr_1",
  "cadenceId": "cad_1",
  "contactEmail": "user@example.com",
  "workflowId": "cadence-workflow-enr_1",
  "currentStepIndex": 2,
  "stepsVersion": 1,
  "status": "RUNNING"
}
```

#### Update Running Workflow
```http
POST http://localhost:3001/enrollments/enr_1/update-cadence
Content-Type: application/json

{
  "steps": [
    {
      "id": "1",
      "type": "SEND_EMAIL",
      "subject": "Updated Welcome",
      "body": "New content"
    },
    {
      "id": "2",
      "type": "WAIT",
      "seconds": 5
    },
    {
      "id": "3",
      "type": "SEND_EMAIL",
      "subject": "Updated Follow up",
      "body": "New follow up"
    }
  ]
}
```

## 💡 Example Workflow Using PowerShell

```powershell
# 1. Create a cadence
$cadence = Invoke-RestMethod -Uri "http://localhost:3001/cadences" -Method Post -ContentType "application/json" -Body '{
  "name": "Welcome Flow",
  "steps": [
    {"id": "1", "type": "SEND_EMAIL", "subject": "Welcome", "body": "Hello there"},
    {"id": "2", "type": "WAIT", "seconds": 10},
    {"id": "3", "type": "SEND_EMAIL", "subject": "Follow up", "body": "Checking in"}
  ]
}'

Write-Host "Created cadence: $($cadence.id)"

# 2. Start an enrollment
$enrollment = Invoke-RestMethod -Uri "http://localhost:3001/enrollments" -Method Post -ContentType "application/json" -Body "{
  `"cadenceId`": `"$($cadence.id)`",
  `"contactEmail`": `"user@example.com`"
}"

Write-Host "Started enrollment: $($enrollment.id)"
Write-Host "Workflow ID: $($enrollment.workflowId)"

# 3. Check status
Start-Sleep -Seconds 2
$status = Invoke-RestMethod -Uri "http://localhost:3001/enrollments/$($enrollment.id)"
Write-Host "Current step: $($status.currentStepIndex), Status: $($status.status)"

# 4. Update the running workflow
Invoke-RestMethod -Uri "http://localhost:3001/enrollments/$($enrollment.id)/update-cadence" -Method Post -ContentType "application/json" -Body '{
  "steps": [
    {"id": "1", "type": "SEND_EMAIL", "subject": "Updated", "body": "New content"},
    {"id": "2", "type": "WAIT", "seconds": 5}
  ]
}'

Write-Host "Updated workflow cadence"

# 5. Check final status
Start-Sleep -Seconds 7
$finalStatus = Invoke-RestMethod -Uri "http://localhost:3001/enrollments/$($enrollment.id)"
Write-Host "Final step: $($finalStatus.currentStepIndex), Status: $($finalStatus.status), Version: $($finalStatus.stepsVersion)"
```

## 🔍 Cadence Payload Structure

The system uses this JSON format for cadence definitions:

```json
{
  "id": "cad_123",
  "name": "Welcome Flow",
  "steps": [
    {
      "id": "1",
      "type": "SEND_EMAIL",
      "subject": "Welcome",
      "body": "Hello there"
    },
    {
      "id": "2",
      "type": "WAIT",
      "seconds": 10
    },
    {
      "id": "3",
      "type": "SEND_EMAIL",
      "subject": "Follow up",
      "body": "Checking in"
    }
  ]
}
```

### Step Types

**SEND_EMAIL:**
- `id`: Unique step identifier
- `type`: "SEND_EMAIL"
- `subject`: Email subject line
- `body`: Email body content

**WAIT:**
- `id`: Unique step identifier
- `type`: "WAIT"
- `seconds`: Number of seconds to wait

## 🔄 Workflow Update Rules

When updating a running workflow via signal:

1. **Already completed steps remain completed** - No re-execution
2. **Current step index is preserved** - Workflow continues from where it was
3. **If new steps length ≤ currentStepIndex** - Workflow marks as COMPLETED
4. **Otherwise** - Workflow continues from currentStepIndex using new steps
5. **Steps version is incremented** - Track number of updates

## 📧 Mock Email Implementation

The `SEND_EMAIL` activity logs the email details and always returns success:

```typescript
{
  "success": true,
  "messageId": "msg_1234567890_abc123",
  "timestamp": 1234567890
}
```

No real emails are sent. Check the worker console logs to see "sent" emails.

## 🐛 Troubleshooting

### Worker Cannot Connect to Temporal

**Error:** `Connection refused` or `Unable to connect`

**Solution:**
1. Ensure Temporal.io server is running:
   ```powershell
   npm run temporal:start
   # or
   docker-compose up -d
   ```
2. Verify the server is at `localhost:7233`
3. Check logs: `npm run temporal:logs` or `docker-compose logs temporal`
4. Check environment variables are set correctly

### API Cannot Start Workflow

**Error:** `Failed to start workflow`

**Solution:**
1. Make sure the worker is running
2. Verify task queue names match across API and worker
3. Check Temporal.io server is accessible

### Web App Cannot Connect to API

**Error:** Network errors or CORS issues

**Solution:**
1. Ensure Atemporal:start` | Start Temporal server (Docker Compose) |
| `npm run temporal:stop` | Stop Temporal server |
| `npm run temporal:logs` | View Temporal server logs |
| `npm run PI server is running at `localhost:3001`
2. Check `NEXT_PUBLIC_API_URL` in web app configuration
3. Verify CORS is enabled in the API (already configured)

## 📝 Development Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Run all services (web + api + worker) |
| `npm run dev:web` | Run Next.js frontend only |
| `npm run dev:api` | Run NestJS API only |
| `npm run dev:worker` | Run Temporal worker only |
| `npm run install:all` | Install dependencies for all apps |

## 🏗️ Architecture

### Data Flow

1. **User creates cadence** → Web → API → In-memory storage
2. **User enrolls contact** → Web → API → Start Temporal workflow
3. **Workflow executes** → Worker processes steps → Activities (mock email)
4. **User monitors** → Web → API → Query Temporal workflow state
5. **User updates cadence** → Web → API → Signal Temporal workflow

### Temporal Workflow Features

- **Workflow**: `emailCadenceWorkflow` - Main execution logic
- **Activity**: `sendEmail` - Mock email sender
- **Signal**: `updateCadence` - Update steps while running
- **Query**: `getState` - Get current workflow state

## 📄 License

This is a code assessment project. No license specified.

## 👨‍💻 Notes

- No authentication required (as per requirements)
- No test cases included (as per requirements)
- UI design is intentionally basic (functionality focused)
- All data is stored in-memory (restarts will clear data)
- Temporal.io handles workflow persistence and fault tolerance