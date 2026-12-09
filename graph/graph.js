class Graph {
    constructor() {
        this.AdjList = new Map();
    }

    addVertex(vertex) {
        if (!this.AdjList.has(vertex)) this.AdjList.set(vertex, []);
    }

    addEdge(from, to) {
        const fromNeighbors = this.AdjList.get(from);
        const toNeighbors = this.AdjList.get(to);
        if (!fromNeighbors || !toNeighbors) {
            throw new Error("Add both vertices before adding an edge.");
        }
        fromNeighbors.push(to);
        toNeighbors.push(from);
    }

    printGraph() {
        for (const [vertex, neighbors] of this.AdjList) {
            console.log(`${String(vertex)} -> ${neighbors.map(String).join(" ")}`);
        }
    }

    BFS(start) {
        if (!this.AdjList.has(start)) throw new Error("Start vertex not found.");
        // Set preserves the same key identity as the adjacency Map.
        const visited = new Set([start]);
        const queue = [start];

        // The queue doubles as visit order; the index avoids costly array shifts.
        for (let head = 0; head < queue.length; head++) {
            for (const neighbor of this.AdjList.get(queue[head])) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }
        return queue;
    }

    DFS(start) {
        if (!this.AdjList.has(start)) throw new Error("Start vertex not found.");
        const visited = new Set();
        const stack = [start];
        const order = [];

        while (stack.length > 0) {
            const vertex = stack.pop();
            if (visited.has(vertex)) continue;
            visited.add(vertex);
            order.push(vertex);

            for (const neighbor of this.AdjList.get(vertex)) {
                if (!visited.has(neighbor)) stack.push(neighbor);
            }
        }
        return order;
    }
}

if (require.main === module) {
    const graph = new Graph();
    for (const vertex of ["A", "B", "C", "D", "E", "F"]) graph.addVertex(vertex);

    graph.addEdge("A", "B");
    graph.addEdge("A", "D");
    graph.addEdge("A", "E");
    graph.addEdge("B", "C");
    graph.addEdge("C", "E");
    graph.addEdge("C", "F");
    graph.addEdge("D", "E");
    graph.addEdge("E", "F");

    graph.printGraph();
    console.log("BFS");
    for (const vertex of graph.BFS("A")) console.log(vertex);
    console.log("DFS");
    for (const vertex of graph.DFS("A")) console.log(vertex);
}

module.exports = { Graph };
