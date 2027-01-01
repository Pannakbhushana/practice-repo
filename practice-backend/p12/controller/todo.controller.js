const {TodoModel} = require("../model/todo.model");

class TodoController {

    async getTodo (req, res){
        try{
            const data = await TodoModel.find(req.query);
            res.status(200).send({message:"success", data});
        }
        catch(err){
            res.status(500).send({message:err.message});
        }
    }

    async addTodo (req, res){
        try{
            const data = new TodoModel(req.body);
            await data.save();
            res.status(201).send({message:"New todo added successfully", data});
        }
        catch(err){
            res.status(500).send({message:err.message});
        }
    }

    async updateTodo (req, res){
        try{
            const {id} = req.params;
            const data = await TodoModel.findByIdAndUpdate({_id:id}, req.body);
            res.status(200).send({message:"Todo updated successfully", data});
        }
        catch(err){
            res.status(500).send({message:err.message});
        }
    }

    async deleteTodo (req, res){
        try{
            const {id} = req.params;
            const data = await TodoModel.findByIdAndDelete({_id:id});
            res.status(200).send({message:"todo deleted successfully"});
        }
        catch(err){
            res.status(500).send({message:err.message});
        }
    }

};

module.exports = new TodoController();