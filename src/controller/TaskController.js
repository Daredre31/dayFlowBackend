const taskModel = require('../models/Taskmodel.js');



const addTask = async (req, res) => {
  const {
    title,
    priority,
    category,
    dueDate,
    dueTime,
    completed = false,
    completedAt = null
  } = req.body;

  if (!title || !priority || !category) {
    return res.status(400).json({
      message: "Please provide required fields"
    });
  }

  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized user"
      });
    }

    const checkExistence = await taskModel.findOne({
      title,
      userId
    });

    if (checkExistence) {
      return res.status(400).json({
        message: "Task already exists"
      });
    }

    const newTask = await taskModel.create({
      title,
      priority,
      category,
      dueDate,
      dueTime,
      completed,
      completedAt,
      userId
    });

    return res.status(201).json({
      message: "Task created successfully",
      data: newTask
    });

  } catch (error) {
    return res.status(500).json({
      message: "Error occurred",
      error: error.message
    });
  }
};



const getAlltaskAPI = async (req, res) => {
  try {
    const userId = req.user?.id;

     console.log(" userId from token:", userId);

    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized user"
      });
    }

    const tasks = await taskModel.find({ userId });

    console.log("tasks found:", tasks.length)

    return res.status(200).json({
      message: "All tasks fetched successfully",
      data: tasks
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};



const deleteTask = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      message: "Task id is required"
    });
  }

  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized user"
      });
    }

    const deletedTask = await taskModel.findOneAndDelete({
      _id: id,
      userId
    });

    if (!deletedTask) {
      return res.status(404).json({
        message: "Task not found or already deleted"
      });
    }

    return res.status(200).json({
      message: "Task deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

const upDateTask = async () => {
    const {id} = req.params;
    const userId = req.user.id
    const update = req.body

    try {
      const newUpdate = await taskModel.findOneAndUpdate(
        {
          _id:id,
          userId
        },
        update ,
        {new:true}
      )

      if(!newTask) {
        return res.status(404).json({
          success:false ,
          message:"error while updating task"
        })
      }

      res.status(200).json({
        success:true,
        message:"task updated successfully"
      })
    } catch (error) {
      res.status(500).json({
        message:error.message,
        message2:"server error"
      })
    }
}

module.exports = {
  addTask,
  getAlltaskAPI,
  deleteTask,
  upDateTask
};