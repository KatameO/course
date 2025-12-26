const express = require('express');
const cors = require('cors');
const session = require('express-session');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');
const SQLiteStore = require('connect-sqlite3')(session);
const db = require('./database/db');

const app = express();

const corsOptions = {
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: true,
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

app.use(session({
    store: new SQLiteStore({ db: 'sessions.db', dir: '.' }),
    secret: 'react-lab-secret-key-123',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 24 * 60 * 60 * 1000, httpOnly: true, secure: false, sameSite: 'lax' }
}));

app.use(passport.initialize());
app.use(passport.session());

function ensureAuthenticated(req, res, next) {
    if (req.isAuthenticated()) return next();
    res.status(401).json({ error: 'Требуется авторизация' });
}

// PASSPORT
passport.use(new LocalStrategy(async (username, password, done) => {
    try {
        const user = await db.getAsync("SELECT * FROM user WHERE username = ?", [username]);
        if (!user) return done(null, false, { message: 'Неверный логин' });
        const isMatch = await bcrypt.compare(password, user.password);
        if (isMatch) return done(null, user);
        return done(null, false, { message: 'Неверный пароль' });
    } catch (e) { return done(e); }
}));

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
    try {
        const user = await db.getAsync("SELECT * FROM user WHERE id = ?", [id]);
        done(null, user);
    } catch (e) { done(e); }
});

// АУТЕНТИФИКАЦИЯ
app.post('/api/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        await db.runAsync("INSERT INTO user (username, password) VALUES (?, ?)", [username, hashedPassword]);
        res.json({ success: true });
    } catch (e) { res.status(500).json({ success: false }); }
});

app.post('/api/login', (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
        if (err || !user) return res.status(401).json({ success: false, message: info?.message });
        req.login(user, (err) => {
            if (err) return res.status(500).json({ success: false });
            res.json({ success: true, user: { id: user.id, username: user.username } });
        });
    })(req, res, next);
});

app.post('/api/logout', (req, res) => {
    req.logout(() => { req.session.destroy(); res.json({ success: true }); });
});

app.get('/api/check-auth', (req, res) => {
    res.json({ isAuthenticated: req.isAuthenticated(), user: req.user ? { id: req.user.id, username: req.user.username } : null });
});

// СТУДЕНТЫ
app.get('/api/students', async (req, res) => {
    const students = await db.allAsync("SELECT s.*, g.name as group_name FROM student s LEFT JOIN student_group g ON s.student_group_id = g.id");
    res.json(students);
});

app.get('/api/students/:id', async (req, res) => {
    const student = await db.getAsync("SELECT s.*, g.name as group_name FROM student s LEFT JOIN student_group g ON s.student_group_id = g.id WHERE s.id = ?", [req.params.id]);
    res.json(student);
});

app.post('/api/students', ensureAuthenticated, async (req, res) => {
    const { name, student_group_id } = req.body;
    const result = await db.runAsync("INSERT INTO student (name, student_group_id) VALUES (?, ?)", [name, student_group_id]);
    res.json({ id: result.id });
});

app.put('/api/students/:id', ensureAuthenticated, async (req, res) => {
    const { name, student_group_id } = req.body;
    await db.runAsync("UPDATE student SET name = ?, student_group_id = ? WHERE id = ?", [name, student_group_id, req.params.id]);
    res.json({ success: true });
});

app.delete('/api/students/:id', ensureAuthenticated, async (req, res) => {
    await db.runAsync("DELETE FROM student WHERE id = ?", [req.params.id]);
    res.json({ success: true });
});

// ГРУППЫ
app.get('/api/groups', async (req, res) => {
    const groups = await db.allAsync("SELECT * FROM student_group");
    res.json(groups);
});

app.get('/api/groups/:id', async (req, res) => {
    const group = await db.getAsync("SELECT * FROM student_group WHERE id = ?", [req.params.id]);
    if (!group) return res.status(404).json({ error: "404" });
    const students = await db.allAsync("SELECT id, name, is_leader FROM student WHERE student_group_id = ?", [req.params.id]);
    res.json({ ...group, students });
});

app.post('/api/groups/:groupId/leader/:studentId', ensureAuthenticated, async (req, res) => {
    const { groupId, studentId } = req.params;
    await db.runAsync("UPDATE student SET is_leader = 0 WHERE student_group_id = ?", [groupId]);
    await db.runAsync("UPDATE student SET is_leader = 1 WHERE id = ? AND student_group_id = ?", [studentId, groupId]);
    res.json({ success: true });
});

app.post('/api/groups', ensureAuthenticated, async (req, res) => {
    await db.runAsync("INSERT INTO student_group (name) VALUES (?)", [req.body.name]);
    res.json({ success: true });
});

app.put('/api/groups/:id', ensureAuthenticated, async (req, res) => {
    await db.runAsync("UPDATE student_group SET name = ? WHERE id = ?", [req.body.name, req.params.id]);
    res.json({ success: true });
});

app.delete('/api/groups/:id', ensureAuthenticated, async (req, res) => {
    await db.runAsync("DELETE FROM student_group WHERE id = ?", [req.params.id]);
    res.json({ success: true });
});

// ДИСЦИПЛИНЫ (Чтобы больше не отваливались)
app.get('/api/disciplines', async (req, res) => {
    const rows = await db.allAsync("SELECT * FROM discipline");
    res.json(rows);
});

app.post('/api/disciplines', ensureAuthenticated, async (req, res) => {
    await db.runAsync("INSERT INTO discipline (name) VALUES (?)", [req.body.name]);
    res.json({ success: true });
});

app.put('/api/disciplines/:id', ensureAuthenticated, async (req, res) => {
    await db.runAsync("UPDATE discipline SET name = ? WHERE id = ?", [req.body.name, req.params.id]);
    res.json({ success: true });
});

app.delete('/api/disciplines/:id', ensureAuthenticated, async (req, res) => {
    await db.runAsync("DELETE FROM discipline WHERE id = ?", [req.params.id]);
    res.json({ success: true });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server: http://localhost:${PORT}`));