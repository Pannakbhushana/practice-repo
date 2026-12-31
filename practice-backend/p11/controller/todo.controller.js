const { TodoModel } = require("../model/todo.model");

class TodoController {
    async getTodo(req, res) {
        try {
            const data = await TodoModel.find(req.query);
            res.status(200).send({ data })
        }
        catch (err) {
            res.status(500).send(err);
        }
    };

    async addTodo(req, res) {
        try {
            const todo = new TodoModel(req.body);
            await todo.save();
            res.status(201).send({ msg: "new todo added", data: todo })
        }
        catch (err) {
            res.status(500).send(err);
        }
    };

    async updateTodo(req, res) {
        try {
            const { id } = req.params;
            const data = await TodoModel.findByIdAndUpdate({ _id: id }, req.body);
            res.status(200).send({ meg: "todo updated", data })
        }
        catch (err) {
            res.status(500).send(err);
        }
    }

    async deleteTodo(req, res) {
        try {
            const { id } = req.params;
            const data = await TodoModel.findByIdAndDelete({ _id: id });
            res.status(200).send({ meg: "todo updated", data })
        }
        catch (err) {
            res.status(500).send(err);
        }
    }
};

module.exports = new TodoController();