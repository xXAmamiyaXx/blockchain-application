# Cross-Platform Docker Setup Guide

This blockchain application is designed to work seamlessly on both **Windows** and **macOS** (including Apple Silicon).

## Prerequisites

### Windows
- Docker Desktop for Windows (latest version)
- WSL2 enabled (recommended for better performance)
- Git for Windows

### macOS
- Docker Desktop for Mac (latest version)
- Git (pre-installed or via Homebrew)

## Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd blockchain-application
```

### 2. Environment Setup
Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

Edit `.env` with your database credentials:
```
DB_CONNECTION=pgsql
DB_HOST=db
DB_PORT=5432
DB_DATABASE=blockchain_db
DB_USERNAME=postgres
DB_PASSWORD=your_secure_password
```

### 3. Build and Run
```bash
docker compose up --build
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000

## Platform-Specific Notes

### Windows Users

#### Performance Optimization
- **Use WSL2**: Ensure Docker Desktop is configured to use WSL2 backend for better performance
- **File System**: Store project files in WSL2 filesystem (`\\wsl$\Ubuntu\home\...`) for faster I/O

#### Common Issues

**Issue: Slow build times**
- Solution: Move project to WSL2 filesystem

**Issue: Permission errors**
- Solution: Run Docker Desktop as Administrator
- The Dockerfile now handles permissions gracefully with fallback

**Issue: Line ending problems**
- Solution: Configure Git to use LF line endings:
  ```bash
  git config --global core.autocrlf input
  ```

### macOS Users

#### Apple Silicon (M1/M2/M3)
- The application now automatically detects and uses the correct architecture
- No need for Rosetta emulation

#### Intel Macs
- Works out of the box with native performance

#### Common Issues

**Issue: Port already in use**
- Solution: Check if ports 5173, 8000, or 5433 are already in use:
  ```bash
  lsof -i :5173
  lsof -i :8000
  lsof -i :5433
  ```

## Development Workflow

### Rebuilding After Changes

Frontend changes (CSS, JSX):
```bash
docker compose up --build -d frontend
```

Backend changes (PHP, Laravel):
```bash
docker compose restart backend
```

Database reset:
```bash
docker compose down -v
docker compose up --build
```

### Viewing Logs
```bash
# All services
docker compose logs -f

# Specific service
docker compose logs -f frontend
docker compose logs -f backend
docker compose logs -f db
```

### Stopping Services
```bash
# Stop all services
docker compose down

# Stop and remove volumes (clean slate)
docker compose down -v
```

## Troubleshooting

### Database Connection Issues
1. Ensure `.env` file has correct credentials
2. Wait for database to fully initialize (check logs: `docker compose logs db`)
3. Verify database container is running: `docker ps`

### Frontend Not Updating
The frontend uses a production build. After making changes:
```bash
docker compose up --build -d frontend
```
Then hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)

### Backend Errors
Check Laravel logs:
```bash
docker compose exec backend cat storage/logs/laravel.log
```

## Architecture Compatibility

The Docker configuration automatically detects and uses:
- `linux/amd64` for Intel processors
- `linux/arm64` for Apple Silicon and ARM-based Windows devices

No manual platform specification needed!

## Additional Resources

- [Docker Desktop for Windows](https://docs.docker.com/desktop/install/windows-install/)
- [Docker Desktop for Mac](https://docs.docker.com/desktop/install/mac-install/)
- [WSL2 Setup Guide](https://docs.microsoft.com/en-us/windows/wsl/install)
