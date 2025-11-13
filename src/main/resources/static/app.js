const baseUrl = '/api/students';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('studentForm');
    const listEl = document.getElementById('studentsList');
    const msg = document.getElementById('message');
    const submitBtn = document.getElementById('submitBtn');

    async function loadStudents() {
        try {
            const res = await fetch(baseUrl);
            if (!res.ok) throw new Error('Failed to load students');
            const students = await res.json();
            renderList(students);
        } catch (e) {
            console.error(e);
            msg.textContent = 'Error loading students';
        }
    }

    function renderList(students) {
        listEl.innerHTML = '';
        if (!students || students.length === 0) {
            listEl.innerHTML = '<li>No students yet.</li>';
            return;
        }
        students.forEach(s => {
            const li = document.createElement('li');
            const meta = document.createElement('div');
            meta.className = 'meta';
            meta.textContent = `${s.rollNumber} — ${s.firstName} ${s.lastName || ''} (${s.email || 'no email'})`;
            const del = document.createElement('button');
            del.textContent = 'Delete';
            del.className = 'delete';
            del.addEventListener('click', () => deleteStudent(s.id));
            li.appendChild(meta);
            li.appendChild(del);
            listEl.appendChild(li);
        });
    }

    async function addStudent(data) {
        submitBtn.disabled = true;
        try {
            const res = await fetch(baseUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            if (res.status === 201 || res.ok) {
                msg.textContent = 'Student added';
                form.reset();
                loadStudents();
            } else {
                const errText = await res.text();
                msg.textContent = 'Add failed: ' + errText;
            }
        } catch (e) {
            console.error(e);
            msg.textContent = 'Network error while adding';
        } finally {
            submitBtn.disabled = false;
        }
    }

    async function deleteStudent(id) {
        try {
            const res = await fetch(`${baseUrl}/${id}`, { method: 'DELETE' });
            if (res.status === 204 || res.ok) {
                msg.textContent = 'Deleted';
                loadStudents();
            } else {
                msg.textContent = 'Delete failed';
            }
        } catch (e) {
            console.error(e);
            msg.textContent = 'Network error while deleting';
        }
    }

    form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const formData = new FormData(form);
        const data = {
            rollNumber: formData.get('rollNumber').trim(),
            firstName: formData.get('firstName').trim(),
            lastName: formData.get('lastName').trim(),
            email: formData.get('email').trim()
        };
        if (!data.rollNumber || !data.firstName) {
            msg.textContent = 'Roll Number and First Name are required';
            return;
        }
        addStudent(data);
    });

    // initial load
    loadStudents();
});
