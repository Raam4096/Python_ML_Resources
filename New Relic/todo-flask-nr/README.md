# Flask Todo App with New Relic APM

A simple Todo application built with Flask, monitored with **New Relic APM** for application performance monitoring.

## Overview

This project demonstrates:
- **Flask API** with RESTful endpoints for managing todos
- **New Relic APM Integration** for performance monitoring
- **Browser Agent Integration** for real-user monitoring (RUM)
- **Simple Frontend** with vanilla JavaScript
- **Production-ready** with Gunicorn configuration

## Project Structure

```
todo-flask-nr/
├── app.py                    # Flask application (API + routes)
├── requirements.txt          # Python dependencies
├── newrelic.ini              # New Relic APM configuration
├── gunicorn.conf.py          # Gunicorn tuning (production)
├── .env                      # Environment variables
├── .gitignore
├── README.md
├── public/
│   ├── index.html            # Main UI (includes NR Browser snippet)
│   ├── app.js                # Frontend logic
│   └── style.css             # Styling
└── logs/                     # Application logs (created at runtime)
```

## Prerequisites

- **Python 3.8+**
- **pip** (Python package manager)
- **New Relic Account** (free tier available at https://newrelic.com)

## Installation

### 1. Clone or Download

```bash
cd todo-flask-nr
```

### 2. Create Virtual Environment (Optional but Recommended)

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure New Relic

#### Step 1: Get Your License Key
1. Log in to [New Relic](https://newrelic.com)
2. Navigate to **Account Settings** → **API keys**
3. Create or copy your **License Key**

#### Step 2: Update Configuration Files

**Option A: Using `.env` file (Recommended)**
```bash
# .env
NEW_RELIC_LICENSE_KEY=your_actual_license_key_here
NEW_RELIC_APP_NAME=Flask Todo App
```

**Option B: Update `newrelic.ini`**
```ini
[newrelic]
license_key = your_actual_license_key_here
app_name = Flask Todo App
```

**Option C: Update `public/index.html`** (for Browser monitoring)
Replace placeholders in the New Relic Browser snippet:
```javascript
window.NREUM.loader_config={
    agentID:"YOUR_AGENT_ID",
    licenseKey:"YOUR_LICENSE_KEY",
    applicationID:"YOUR_APP_ID"
};
```

## Running the Application

### Development Mode

```bash
python app.py
```

The app will start at `http://localhost:5000`

### Production Mode (with Gunicorn)

```bash
gunicorn -c gunicorn.conf.py app:app
```

## API Endpoints

### Health Check
```bash
GET /api/health
```
Returns server status and timestamp.

### Get All Todos
```bash
GET /api/todos
```
Returns list of all todos.

### Create Todo
```bash
POST /api/todos
Content-Type: application/json

{
  "title": "Buy groceries"
}
```
Returns the created todo with ID.

### Update Todo
```bash
PUT /api/todos/:id
Content-Type: application/json

{
  "title": "Updated title",
  "completed": true
}
```

### Delete Todo
```bash
DELETE /api/todos/:id
```
Returns 204 No Content on success.

## Monitoring with New Relic

### APM (Application Performance Monitoring)
- Tracks transaction response times
- Monitors error rates
- Analyzes database and external service calls
- Distributed tracing across services

### Browser Agent (Real User Monitoring)
- Collects JavaScript errors
- Tracks page load times
- Monitors AJAX requests
- Analyzes user interactions

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEW_RELIC_LICENSE_KEY` | Your New Relic license key | Required |
| `NEW_RELIC_APP_NAME` | Application name in New Relic | Flask Todo App |
| `NEW_RELIC_LOG_LEVEL` | Logging level | info |
| `FLASK_ENV` | Flask environment | development |
| `FLASK_DEBUG` | Enable Flask debug mode | False |
| `GUNICORN_WORKERS` | Number of Gunicorn workers | CPU count |
| `GUNICORN_BIND` | Gunicorn bind address | 0.0.0.0:5000 |

## Development

### Adding New Endpoints

```python
@app.route('/api/custom', methods=['GET'])
def custom_endpoint():
    return jsonify({'message': 'Hello'})
```

### Enabling Custom Metrics

```python
import newrelic.agent

@newrelic.agent.function_trace()
def my_function():
    # Your code here
    pass
```

### Frontend Development

Edit files in `public/` directory:
- `index.html` - HTML structure
- `app.js` - JavaScript logic
- `style.css` - Styling

## Troubleshooting

### New Relic Agent Not Starting
1. Verify `NEW_RELIC_LICENSE_KEY` is set correctly
2. Check `newrelic.ini` configuration
3. View logs: `cat newrelic_agent.log` (or `type newrelic_agent.log` on Windows)

### Port Already in Use
```bash
# Change port in app.py or environment
python app.py --port 5001
```

### Browser Agent Not Collecting Data
1. Ensure license key is correct in `index.html`
2. Check New Relic Browser application is created
3. Verify JavaScript console for errors

## Performance Tips

- Use **Gunicorn** with multiple workers for production
- Enable **browser monitoring** for frontend insights
- Configure **distributed tracing** for multi-service setups
- Use **New Relic dashboards** to visualize performance data

## Deployment

### Heroku
```bash
# Add buildpacks
heroku buildpacks:add heroku/python

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### AWS, Azure, GCP
Follow each platform's Python application deployment guide.

## License

MIT License - Feel free to use and modify!

## Support

- [New Relic Documentation](https://docs.newrelic.com)
- [Flask Documentation](https://flask.palletsprojects.com)
- [Gunicorn Documentation](https://gunicorn.org)

---

**Happy monitoring!** 🚀
