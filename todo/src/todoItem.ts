export class TodoItem {
    constructor(
        public id: number,
        public task: string,
        public complete: boolean = false
    ) {
        // no statements required
    }

    printDetails(): void {
        console.log(`${this.id}\t${this.task} ${this.complete ? "\t(complete)" : ""}`);
    }
}

export class TodoCollection {
    private nextId: number = 1;
    private todoItems: TodoItem[] = [];

    addTodo(task: string): number {
        while (this.getTodoById(this.nextId)) {
            this.nextId++;
        }

        this.todoItems.push(new TodoItem(this.nextId, task));

        return this.nextId;
    }

    getTodoById(id: number): TodoItem | undefined {
        return this.todoItems.find(item => item.id === id);
    }
}