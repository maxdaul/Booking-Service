const User = require('../models/User');

class UserController {
    static async getUser(req, res) {
        try {
            const user = await User.find(req.user.userId);
            if (!user) {
                return res.status(404).json({error: 'Пользователь не найден'});
            }
            res.json(user);
        } catch (err) {
            console.error(err);
            res.status(500).json({error: 'Ошибка сервера'});
        }
    }

    static async update(req, res) {
        try {
            const {id} = req.params;
            const {rights} = req.body;
            if (rights !== 'user' && rights !== 'admin'){
                return res.status(404).json({error: 'Роли могут быть только user или admin'});
            }
            const exists = await User.getById(id);
            if (!exists) {
                return res.status(404).json({error: 'Пользователь не найден'});
            }

            const updated = await User.update(id, {rights});
            res.json(updated);
        } catch (err) {
            res.status(400).json({error: err.message});
        }
    }
}

module.exports = UserController;