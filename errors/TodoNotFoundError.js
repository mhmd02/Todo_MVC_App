
class TodoNotFoundError extends Error {

    constructor(message){
        super(message);
        this.statusCode = 404;
        this.name = "Not Found Todo!!"
    }
}

export default TodoNotFoundError;