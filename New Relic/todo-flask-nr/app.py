import newrelic.agent

newrelic.agent.initialize('newrelic.ini')

from flask import Flask, request, jsonify, send_from_directory
import os
from datetime import datetime

app = Flask(__name__, static_folder='public', static_url_path='')

# In-memory store (simple on purpose)
todos = []
next_id = 1

def busy_wait(ms):
    """Simple helper to simulate work (for seeing timings)"""
    import time
    end = time.time() + (ms / 1000.0)
    while time.time() < end:
        pass

@app.route('/')
def serve_index():
    """Serve the main index.html"""
    return send_from_directory('public', 'index.html')

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'ok': True,
        'time': datetime.utcnow().isoformat()
    })

@app.route('/api/todos', methods=['GET'])
def get_todos():
    """Get all todos"""
    busy_wait(10)
    return jsonify(todos)

@app.route('/api/todos', methods=['POST'])
def create_todo():
    """Create a new todo"""
    global next_id
    
    data = request.get_json() or {}
    title = str(data.get('title', '')).strip()
    
    if not title:
        return jsonify({'error': 'Title is required'}), 400
    
    todo = {
        'id': next_id,
        'title': title,
        'completed': False,
        'created_at': datetime.utcnow().isoformat()
    }
    todos.append(todo)
    next_id += 1
    
    return jsonify(todo), 201

@app.route('/api/todos/<int:todo_id>', methods=['PUT'])
def update_todo(todo_id):
    """Update a todo"""
    data = request.get_json() or {}
    
    todo = next((t for t in todos if t['id'] == todo_id), None)
    if not todo:
        return jsonify({'error': 'Todo not found'}), 404
    
    if 'title' in data:
        todo['title'] = str(data['title']).strip()
    if 'completed' in data:
        todo['completed'] = bool(data['completed'])
    
    return jsonify(todo)

@app.route('/api/todos/<int:todo_id>', methods=['DELETE'])
def delete_todo(todo_id):
    """Delete a todo"""
    global todos
    
    todo = next((t for t in todos if t['id'] == todo_id), None)
    if not todo:
        return jsonify({'error': 'Todo not found'}), 404
    
    todos = [t for t in todos if t['id'] != todo_id]
    
    return '', 204

@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return jsonify({'error': 'Not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors"""
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
