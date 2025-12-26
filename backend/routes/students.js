const express = require('express');
const router = express.Router();
const db = require('../database/db');

// Получить всех студентов с группами
router.get('/', async (req, res) => {
    try {
        const students = await db.allAsync(`
            SELECT s.*, sg.name as group_name 
            FROM student s
            LEFT JOIN student_group sg ON s.student_group_id = sg.id
            ORDER BY s.name
        `);
        res.json(students);
    } catch (error) {
        console.error('❌ Ошибка загрузки студентов:', error);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

// Получить студента с оценками
router.get('/:id', async (req, res) => {
    try {
        const student = await db.getAsync(`
            SELECT s.*, sg.name as group_name 
            FROM student s
            LEFT JOIN student_group sg ON s.student_group_id = sg.id
            WHERE s.id = ?
        `, [req.params.id]);
        
        if (!student) {
            return res.status(404).json({ error: 'Студент не найден' });
        }
        
        // Получаем оценки студента
        const grades = await db.allAsync(`
            SELECT 
                ab.mark,
                d.name as discipline_name,
                rt.name as report_type,
                sgs.mark_date,
                sgs.semester
            FROM attestation_book ab
            INNER JOIN student_group_session sgs ON ab.student_group_session_id = sgs.id
            INNER JOIN teacher_discipline td ON sgs.teacher_discipline_id = td.id
            INNER JOIN discipline d ON td.discipline_id = d.id
            INNER JOIN report_type rt ON sgs.report_type_id = rt.id
            WHERE ab.student_id = ?
            ORDER BY sgs.mark_date DESC
        `, [req.params.id]);
        
        student.grades = grades;
        res.json(student);
    } catch (error) {
        console.error('❌ Ошибка:', error);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

module.exports = router;