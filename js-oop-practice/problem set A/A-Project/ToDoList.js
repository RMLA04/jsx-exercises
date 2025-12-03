class TodoList {
    constructor(name) {
        this.name = name;
        this.items = [];
    }

    addItem(title) {
        const item = new TodoItem(title);
        this.items.push(item);
    }

    getCompleted() {
        return this.items.filter(item => item.completed);
    }

    getPending() {
        return this.items.filter(item => !item.completed);
    }

    removeCompleted() {
        this.items = this.items.filter(item => !item.completed);
    }


    render(containerElement) {
       
        containerElement.innerHTML = '';

        const ul = document.createElement('ul');

        this.items.forEach((item) => {
            const li = document.createElement('li');

            const checkbox = item.completed ? '[x]' : '[ ]';
            li.textContent = `${checkbox} ${item.title}`;

            ul.appendChild(li);
        });

        containerElement.appendChild(ul);
    }
}

