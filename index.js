const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.use(express.json())

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

let tasks = [{ id: "1", title: "NewTask", description: "new Description", dueDate: "2024-04-12", status: "pending" }]


app.get('/getAllTasks', (req, res) => {
    try {
        if (tasks.length == 0) {

            return res.status(404).json({
                status: false,
                message: "no data found",
                data: null
            })

        }

        return res.status(200).json({
            status: false,
            message: "Data Fetched Sucessfully",
            data: tasks
        })

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "something went wrong",
            data: null
        })
    }

})


app.post('/addtask', (req, res) => {
    try {

        const { title, description, dueDate } = req.body

        if (!title) {
            return res.status(404).json({
                status: false,
                message: "Title is required",
                data: null
            })
        }

        let id = tasks.length + 1

        let newTask = { id, title, description, dueDate };

        tasks = [...tasks, newTask];

        return res.status(200).json({
            status: true,
            message: "Task Added Sucessfuly",
            data: tasks
        })


    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "something went wrong",
            data: null
        })
    }

})


app.delete('/deletetask/:taskId', (req, res) => {
    try {

        let { taskId } = req.params

        if (!taskId) {
            return res.status(404).json({
                status: false,
                message: "task Id is required",
                data: null
            })
        }

        filteredTask = tasks.filter((task) => task.id != taskId)

        if (filteredTask.length == tasks.length) {
            return res.status(200).json({
                status: true,
                message: "Task is not found with associated id",
                data: filteredTask
            })
        }

        tasks = [...filteredTask]


        return res.status(200).json({
            status: true,
            message: "Task deleted sucessfully",
            data: null
        })


    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "something went wrong",
            data: null
        })
    }

})


app.patch('/togglestatus/:taskId', (req, res) => {
    try {

        let { taskId } = req.params

        if (!taskId) {
            return res.status(404).json({
                status: false,
                message: "task Id is required",
                data: null
            })
        }



        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].id == taskId) {
                retrivedtask = tasks[i]
            }

        }


        if (retrivedtask == "" || retrivedtask == null) {
            return res.status(200).json({
                status: true,
                message: "Task is not found with associated id",
                data: filteredTask
            })
        }


        if (retrivedtask.status == "pending") {
            updatedTask = { ...retrivedtask, status: "completed" }
        } else {
            updatedTask = { ...retrivedtask, status: "pending" }
        }



        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].id == taskId) {
                tasks[i] = updatedTask
            }

        }

        return res.status(500).json({
            status: false,
            message: "something went wrong",
            data: null
        })




    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "something went wrong",
            data: null
        })
    }

})


app.patch('/updatetask/:taskId', (req, res) => {
    try {

        let { taskId } = req.params
        let { title, description, dueDate } = req.body




        if (!taskId) {
            return res.status(404).json({
                status: false,
                message: "task Id is required",
                data: null
            })
        }


        if (!title || !decription || !dueDate) {
            return res.status(404).json({
                status: false,
                message: "All Fields Are Required",
                data: null
            })
        }



        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].id == taskId) {
                retrivedtask = tasks[i]
            }

        }


        if (retrivedtask == "" || retrivedtask == null) {
            return res.status(200).json({
                status: true,
                message: "Task is not found with associated id",
                data: filteredTask
            })
        }



        updatedTask = { ...retrivedtask, title: title, description: decription, dueDate: dueDate }



        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].id == taskId) {
                tasks[i] = updatedTask
            }

        }

        return res.status(500).json({
            status: false,
            message: "something went wrong",
            data: null
        })




    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "something went wrong",
            data: null
        })
    }

})






