/* Simple To-Do app with localStorage persistence */

const LS_KEY = 'todo-web.tasks.v1';

class TodoApp {
  constructor() {
    this.form = document.getElementById('todo-form');
    this.input = document.getElementById('todo-input');
    this.list = document.getElementById('todo-list');
    this.counter = document.getElementById('counter');
    this.clearBtn = document.getElementById('clear-completed');

    this.tasks = this.load();

    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.add(this.input.value.trim());
    });

    this.clearBtn.addEventListener('click', () => this.clearCompleted());

    this.render();
  }

  load() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      console.error('Failed to load tasks', err);
      return [];
    }
  }

  save() {
    localStorage.setItem(LS_KEY, JSON.stringify(this.tasks));
  }

  add(text) {
    if (!text) return;
    const task = { id: Date.now().toString(36), text, done: false };
    this.tasks.unshift(task);
    this.input.value = '';
    this.save();
    this.render();
  }

  toggle(id) {
    this.tasks = this.tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
    this.save();
    this.render();
  }

  remove(id) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.save();
    this.render();
  }

  clearCompleted() {
    this.tasks = this.tasks.filter(t => !t.done);
    this.save();
    this.render();
  }

  render() {
    this.list.innerHTML = '';
    for (const t of this.tasks) {
      const li = document.createElement('li');
      li.className = 'todo-item' + (t.done ? ' completed' : '');

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = !!t.done;
      checkbox.addEventListener('change', () => this.toggle(t.id));

      const label = document.createElement('div');
      label.className = 'todo-label';
      label.textContent = t.text;

      const del = document.createElement('button');
      del.className = 'btn';
      del.title = 'Hapus';
      del.innerHTML = '🗑';
      del.addEventListener('click', () => this.remove(t.id));

      li.appendChild(checkbox);
      li.appendChild(label);
      li.appendChild(del);
      this.list.appendChild(li);
    }

    const remaining = this.tasks.filter(t => !t.done).length;
    this.counter.textContent = `${remaining} tugas`;
  }
}

document.addEventListener('DOMContentLoaded', () => new TodoApp());
