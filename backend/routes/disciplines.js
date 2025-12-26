const express = require('express');
const router = express.Router();
const db = require('../database/db');

// Получить все дисциплины
router.get('/', async (req, res) => {
    try {
        const disciplines = await db.allAsync(`
            SELECT d.*, 
                   GROUP_CONCAT(td.teacher_id) as teacher_ids
            FROM discipline d
            LEFT JOIN teacher_discipline td ON d.id = td.discipline_id
            GROUP BY d.id
            ORDER BY d.name
        `);
        res.json(disciplines);
    } catch (error) {
        console.error('❌ Ошибка загрузки дисциплин:', error);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

// Получить дисциплину с преподавателями
router.get('/:id', async (req, res) => {
    try {
        const discipline = await db.getAsync(
            "SELECT * FROM discipline WHERE id = ?",
            [req.params.id]
        );
        
        if (!discipline) {
            return res.status(404).json({ error: 'Дисциплина не найдена' });
        }
        
        // Получаем преподавателей этой дисциплины
        const teachers = await db.allAsync(`
            SELECT t.* FROM teacher t
            INNER JOIN teacher_discipline td ON t.id = td.teacher_id
            WHERE td.discipline_id = ?
        `, [req.params.id]);
        
        discipline.teachers = teachers;
        res.json(discipline);
    } catch (error) {
        console.error('❌ Ошибка:', error);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

module.exports = router;