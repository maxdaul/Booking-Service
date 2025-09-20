const Resource = require('../models/Resource');

class ResourceController {
    static async create(req, res) {
        try {
            const {name, type, description} = req.body;
            const resource = await Resource.create({
                name,
                type,
                description,
                userId: req.user.userId
            });
            res.status(201).json(resource);
        } catch (err) {
            res.status(500).json({error: 'Ошибка при создании ресурса'});
        }
    }

    static async get(req, res) {
        try {
            const resources = await Resource.getAll();
            res.json(resources);
        } catch (err) {
            res.status(500).json({error: 'Ошибка при получении ресурсов'});
        }
    }

    static async delete(req, res) {
        try {
            const deleted = await Resource.delete(req.params.id);
            if (!deleted) {
                return res.status(404).json({error: 'Ресурс не найден'});
            }
            res.json({success: true});
        } catch (err) {
            res.status(500).json({error: 'Ошибка при удалении ресурса'});
        }
    }

    static async update(req, res) {
        try {
            const {id} = req.params;
            const {name, type, description} = req.body;

            const exists = await Resource.getById(id);
            if (!exists) {
                return res.status(404).json({error: 'Ресурс не найден'});
            }

            const updated = await Resource.update(id, {name, type, description});
            res.json(updated);
        } catch (err) {
            res.status(400).json({error: err.message});
        }
    }
}

module.exports = ResourceController;