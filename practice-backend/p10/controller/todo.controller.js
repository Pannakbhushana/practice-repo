const {TodoModel} = require("../model/todo.model");
const { AuthModel } = require("../model/auth.model");

class TodoController {
    async getTodo (req, res){
        try{
            const data = await TodoModel.find(req.query);
            res.status(200).send({status:200, message:"success", data});
            
        }catch(err){
            res.status(500).send({status:500, message:err.message})
        }
    }

    async addTodo (req, res){
        try{
            const todo = new TodoModel(req.body);
            await todo.save()
            res.status(200).send({status:200, message:"success", data:todo});
        }catch(err){
            res.status(500).send({status:500, message:err.message})
        }
    }

    async updateTodo (req, res){
        try{
            const {id} = req.params;
            const updatedTodo = await TodoModel.findByIdAndUpdate({_id:id}, req.body);
            res.status(200).send({status:200, message:"success", data:updatedTodo});
        }catch(err){
            res.status(500).send({status:500, message:err.message})
        }
    }

    async deleteTodo (req, res){
        try{
            const {id} = req.params;
            const updatedTodo = await TodoModel.findByIdAndDelete({_id:id});
            res.status(200).send({status:200, message:"success", data:updatedTodo});
        }catch(err){
            res.status(500).send({status:500, message:err.message})
        }
    }
}

module.exports = new TodoController();