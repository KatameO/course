const express = require('express');
const router = express.Router();
const db = require('../database/db');

// Получить все группы
router.get('/', async (req, res) => {
    try {
        const groups = await db.allAsync(`
            SELECT sg.*, 
                   COUNT(s.id) as student_count
            FROM student_group sg
            LEFT JOIN student s ON sg.id = s.student_group_id
            GROUP BY sg.id
            ORDER BY sg.name
        `);
        res.json(groups);
    } catch (error) {
        console.error('❌ Ошибка загрузки групп:', error);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

// Получить группу со студентами
router.get('/:id', async (req, res) => {
    try {
        const group = await db.getAsync(
            "SELECT * FROM student_group WHERE id = ?",
            [req.params.id]
        );
        
        if (!group) {
            return res.status(404).json({ error: 'Группа не найдена' });
        }
        
        const students = await db.allAsync(`
            SELECT s.* FROM student s
            WHERE s.student_group_id = ?
            ORDER BY s.name
        `, [req.params.id]);
        
        group.students = students;
        res.json(group);
    } catch (error) {
        console.error('❌ Ошибка:', error);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

module.exports = router;