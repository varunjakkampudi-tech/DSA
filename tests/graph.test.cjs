const assert = require("node:assert/strict");
const { test } = require("node:test");
const { Graph } = require("../graph/graph.js");

test("BFS keeps distinct vertex identities and discovers vertices by distance", () => {
    const graph = new Graph();
    const objectVertex = {};
    for (const vertex of [1, "1", objectVertex, "far", "disconnected"]) {
        graph.addVertex(vertex);
    }
    graph.addEdge(1, "1");
    graph.addEdge(1, objectVertex);
    graph.addEdge("1", "far");
    graph.addEdge("far", objectVertex);
    assert.deepEqual(graph.BFS(1), [1, "1", objectVertex, "far"]);
    assert.deepEqual(graph.BFS("disconnected"), ["disconnected"]);
});

test("DFS returns the stack visit order on a cycle without visiting any vertex twice", () => {
    const graph = new Graph();
    for (const vertex of ["A", "B", "C", "D"]) graph.addVertex(vertex);
    graph.addEdge("A", "B");
    graph.addEdge("A", "C");
    graph.addEdge("B", "D");
    graph.addEdge("C", "D");
    assert.deepEqual(graph.DFS("A"), ["A", "C", "D", "B"]);
});

test("repeat vertex registration preserves edges in both directions", () => {
    const graph = new Graph();
    graph.addVertex("A");
    graph.addVertex("B");
    graph.addEdge("A", "B");
    graph.addVertex("A");
    assert.deepEqual(graph.BFS("A"), ["A", "B"]);
    assert.deepEqual(graph.BFS("B"), ["B", "A"]);
});

test("invalid endpoints and start vertices do not change the graph", () => {
    const graph = new Graph();
    graph.addVertex("A");
    for (const endpoints of [["A", "missing"], ["missing", "A"]]) {
        assert.throws(() => graph.addEdge(...endpoints), /Add both vertices/);
    }
    assert.throws(() => graph.BFS("missing"), /Start vertex not found/);
    assert.throws(() => graph.DFS("missing"), /Start vertex not found/);
    assert.deepEqual(graph.BFS("A"), ["A"]);
    assert.deepEqual(graph.DFS("A"), ["A"]);
});
