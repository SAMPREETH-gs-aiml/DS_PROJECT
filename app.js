const lessons = [
  { id: "stack", title: "Stack", icon: "▤", group: "LINEAR STRUCTURES" },
  { id: "hanoi", title: "Tower of Hanoi", icon: "△", group: "ALGORITHMS" },
  { id: "queue", title: "Queue", icon: "⇥", group: "LINEAR STRUCTURES" },
  { id: "singly", title: "Singly linked list", icon: "⌁", group: "LINEAR STRUCTURES" },
  { id: "sparse", title: "Sparse matrix", icon: "▦", group: "SPECIALIZED STRUCTURES" },
  { id: "circular", title: "Circular linked list", icon: "↻", group: "LINEAR STRUCTURES" },
  { id: "binary", title: "Binary tree", icon: "⑂", group: "TREE STRUCTURES" },
  { id: "bst", title: "Binary search tree", icon: "⌘", group: "TREE STRUCTURES" },
  { id: "avl", title: "AVL tree", icon: "⚖", group: "TREE STRUCTURES" },
];

const state = {
  active: "stack",
  completed: new Set(),
  stack: [12, 24, 36],
  queue: ["packet-01", "packet-02", "packet-03"],
  singly: [14, 28, 42],
  circular: ["A", "B", "C", "D"],
  matrix: makeMatrix(),
  binaryValues: [1, 2, 3, 4, 5, 6, 7],
  bstValues: [42, 24, 65, 12, 33, 54, 78],
  avlValues: [30, 20, 10],
  hanoiCount: 3,
  hanoiPegs: [],
  hanoiMoves: [],
  hanoiTimer: null,
  hanoiStep: 0,
  traversalTimer: null,
  message: "",
  result: "",
  found: null,
};

function makeMatrix() {
  const matrix = Array.from({ length: 6 }, () => Array(8).fill(0));
  [[0, 1, 7], [1, 5, 3], [2, 2, 9], [3, 6, 4], [4, 0, 2], [5, 4, 6]].forEach(([r, c, v]) => { matrix[r][c] = v; });
  return matrix;
}

const details = {
  stack: {
    title: "Stack", kicker: "LINEAR STRUCTURE · LIFO",
    intro: "A stack is a collection where the last item added is the first one removed. Think of a stack of plates: you add to and take from the top.",
    definition: "The top is the only door in or out. Push adds an item; pop removes it. That simple rule powers undo buttons, browser history, and function calls.",
    useCase: "When your app calls one function from another, the runtime stacks each call frame. Returning from a function pops its frame, so execution resumes exactly where it left off.",
    tags: ["LIFO", "push / pop", "one-ended access"],
    complexity: ["O(1)", "O(1)", "O(n)"],
    code: `// A stack backed by a JavaScript array
const stack = [];

function push(value) {
  stack.push(value);           // add at the top
}

function pop() {
  if (stack.length === 0) return null;
  return stack.pop();          // remove the top
}

function peek() {
  return stack[stack.length - 1] ?? null;
}`,
    insight: "Try pushing a value, then pop it. The newest value always leaves first.",
  },
  hanoi: {
    title: "Tower of Hanoi", kicker: "RECURSION · DEPTH-FIRST TRAVERSAL",
    intro: "Move the whole tower from peg A to C. Move one disk at a time, and never put a larger disk on a smaller one.",
    definition: "The recursive idea is: move the top n−1 disks out of the way, move the largest disk, then move those n−1 disks onto it. Each recursive call explores a smaller subproblem—a depth-first traversal of the solution.",
    useCase: "The same divide-and-conquer pattern appears in directory searches, exploring game states, parsing nested expressions, and navigating dependency trees.",
    tags: ["recursion", "DFS", "2ⁿ − 1 moves"],
    complexity: ["O(2ⁿ)", "O(n)", "O(2ⁿ)"],
    code: `function solve(n, from, spare, to) {
  if (n === 0) return;           // base case
  solve(n - 1, from, to, spare); // explore first
  moveDisk(from, to);            // do the work
  solve(n - 1, spare, from, to); // explore next
}`,
    insight: "Use “Next move” to trace the recursive solution one legal move at a time.",
  },
  queue: {
    title: "Queue", kicker: "LINEAR STRUCTURE · FIFO",
    intro: "A queue processes items in the order they arrive: first in, first out. New work joins the back; the next item leaves from the front.",
    definition: "A queue preserves arrival order. Enqueue adds at the rear; dequeue removes from the front. Real queues keep front and rear pointers so both operations are constant time.",
    useCase: "A network router buffers incoming packets in a queue. When several packets arrive faster than they can be sent, the router holds them and forwards them in order as bandwidth becomes available.",
    tags: ["FIFO", "enqueue / dequeue", "front → rear"],
    complexity: ["O(1)", "O(1)", "O(n)"],
    code: `class Queue {
  items = [];
  front = 0;

  enqueue(value) { this.items.push(value); }

  dequeue() {
    if (this.front === this.items.length) return null;
    return this.items[this.front++];
  }

  get size() { return this.items.length - this.front; }
}`,
    insight: "Imagine the queue is a router’s packet buffer. The oldest packet is sent first.",
  },
  singly: {
    title: "Singly linked list", kicker: "LINEAR STRUCTURE · POINTERS",
    intro: "A linked list is a chain of nodes. Each node stores a value and a pointer to the next node; the final node points to null.",
    definition: "Unlike an array, nodes do not need neighboring memory. You follow links from the head to visit items. Inserting at the head is quick, but finding an item takes a walk.",
    useCase: "A music player can keep a playlist as linked nodes: each track points to the next one. Adding a track after the current song only changes a couple of links, without shifting later items.",
    tags: ["head → tail", "next pointer", "dynamic size"],
    complexity: ["O(1)*", "O(1)*", "O(n)"],
    code: `class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

function prepend(head, value) {
  const node = new Node(value);
  node.next = head;
  return node;                  // new head
}

// *Insert/delete is O(1) when you already have the node.`,
    insight: "Click Traverse to follow each next pointer from HEAD to null.",
  },
  sparse: {
    title: "Sparse matrix", kicker: "SPECIALIZED STRUCTURE · SPACE SAVING",
    intro: "A sparse matrix is mostly zeros. Instead of storing every empty cell, store only the nonzero values and their coordinates.",
    definition: "A dense 6 × 8 grid needs 48 values. This matrix stores only its nonzero entries as (row, column, value) triples—useful when the grid is huge and almost empty.",
    useCase: "Recommendation engines model users and products as a sparse matrix: each person rates only a tiny fraction of all products. Sparse storage avoids spending memory on every unrated product.",
    tags: ["mostly zeros", "coordinate triples", "memory efficient"],
    complexity: ["O(k)", "O(1)", "O(k)"],
    code: `// Store only non-zero entries as [row, col, value]
const entries = [
  [0, 1, 7],
  [1, 5, 3],
  [2, 2, 9],
];

function getValue(row, col) {
  const entry = entries.find(
    ([r, c]) => r === row && c === col
  );
  return entry ? entry[2] : 0;
}`,
    insight: "Click any grid cell to turn a zero into a value (or clear it). k = number of nonzero cells.",
  },
  circular: {
    title: "Circular linked list", kicker: "LINEAR STRUCTURE · LOOPING",
    intro: "A circular linked list connects the last node back to the first. There is no null at the end—the chain loops around.",
    definition: "A circular list is useful when you want to keep cycling through items. Stop a traversal when you return to the starting node, not when you encounter null.",
    useCase: "An operating system can use a circular list for round-robin scheduling. After giving one process a time slice, it advances to the next; the last process loops back to the first.",
    tags: ["last → head", "round-robin", "cyclic traversal"],
    complexity: ["O(1)*", "O(1)*", "O(n)"],
    code: `function traverse(head) {
  if (!head) return;
  let current = head;

  do {
    visit(current.value);
    current = current.next;
  } while (current !== head); // stop at start
}`,
    insight: "Traverse the ring to see each node highlighted. The final link returns to HEAD.",
  },
  binary: {
    title: "Binary tree", kicker: "TREE STRUCTURE · TRAVERSAL",
    intro: "A binary tree is made of nodes, each with at most two children: left and right. Start at the root and follow edges to explore it.",
    definition: "The root is the top node; leaves have no children. A tree can be full (0 or 2 children per node), complete (levels filled left to right), or perfect (all leaves on the same level and every internal node has 2 children).",
    useCase: "Expression parsers represent math as a binary tree: operators are parent nodes and operands are leaves. Traversal then evaluates or prints the expression in different orders.",
    tags: ["root / child / leaf", "pre · in · post · level", "hierarchical"],
    complexity: ["O(n)", "O(h)", "O(n)"],
    code: `function inorder(node) {
  if (!node) return;
  inorder(node.left);       // left
  visit(node.value);        // root
  inorder(node.right);      // right
}

function preorder(node) {
  if (!node) return;
  visit(node.value);
  preorder(node.left);
  preorder(node.right);
}`,
    insight: "Try the traversal buttons. In a search tree, inorder traversal gives sorted values.",
  },
  bst: {
    title: "Binary search tree", kicker: "TREE STRUCTURE · ORDERED SEARCH",
    intro: "A binary search tree (BST) is a binary tree with an ordering rule: values smaller than a node go left; larger values go right.",
    definition: "That rule lets search discard half of the remaining tree at each step—when the tree is balanced. Insert and delete must preserve the ordering rule.",
    useCase: "A search index can keep keys in a BST so it can quickly find a record, add new keys, and return them in sorted order by walking inorder.",
    tags: ["left < root < right", "inorder = sorted", "search / insert / delete"],
    complexity: ["O(log n)*", "O(log n)*", "O(n)"],
    code: `function insert(node, value) {
  if (!node) return new Node(value);
  if (value < node.value)
    node.left = insert(node.left, value);
  else if (value > node.value)
    node.right = insert(node.right, value);
  return node;
}`,
    insight: "Insert a number, search for it, then use inorder to see the sorted order. *Average case.",
  },
  avl: {
    title: "AVL tree", kicker: "TREE STRUCTURE · SELF-BALANCING BST",
    intro: "An AVL tree is a BST that keeps itself balanced. For every node, the heights of its left and right subtrees differ by at most one.",
    definition: "After inserting, walk back up the tree and check each balance factor: height(left) − height(right). If it becomes +2 or −2, rotate nodes to restore balance while keeping the BST ordering.",
    useCase: "In-memory indexes and lookup-heavy systems use balanced trees when predictable performance matters. AVL balancing keeps search, insert, and delete at O(log n), even in the worst case.",
    tags: ["balance factor −1..1", "4 rotation cases", "guaranteed O(log n)"],
    complexity: ["O(log n)", "O(log n)", "O(n)"],
    code: `function rebalance(node) {
  const balance = height(node.left) - height(node.right);

  if (balance > 1) {
    if (height(node.left.left) < height(node.left.right))
      node.left = rotateLeft(node.left); // LR
    return rotateRight(node);             // LL
  }
  if (balance < -1) {
    if (height(node.right.right) < height(node.right.left))
      node.right = rotateRight(node.right); // RL
    return rotateLeft(node);                // RR
  }
  return node;
}`,
    insight: "The starter values 30, 20, 10 trigger a right rotation. Try 10, 20, 30 to see a left rotation.",
  },
};

function renderNav() {
  const nav = document.getElementById("lesson-nav");
  let previousGroup = "";
  nav.innerHTML = lessons.map((lesson) => {
    const heading = lesson.group !== previousGroup ? `<div class="sidebar-label nav-group">${lesson.group}</div>` : "";
    previousGroup = lesson.group;
    return `${heading}<button class="nav-item ${state.active === lesson.id ? "active" : ""}" data-action="navigate" data-id="${lesson.id}">
      <span class="nav-icon">${lesson.icon}</span><span class="nav-title">${lesson.title}</span>${state.completed.has(lesson.id) ? '<span class="nav-check">✓</span>' : ""}
    </button>`;
  }).join("");
}

function complexityMarkup(values) {
  return `<div class="complexity">${["Insert", "Remove", "Search"].map((label, index) => `<div class="complexity-item"><span>${label}</span><strong>${values[index]}</strong></div>`).join("")}</div>`;
}

function codeMarkup(code) {
  const escaped = code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const highlighted = escaped.split("\n").map((line) => {
    if (/^\s*\/\//.test(line)) return `<span class="comment">${line}</span>`;
    return line
      .replace(/\b(function|class|const|let|new|return|if|else|while|do|this)\b/g, '<span class="keyword">$1</span>')
      .replace(/\b(push|pop|peek|enqueue|dequeue|visit|insert|inorder|preorder|rebalance|rotateLeft|rotateRight|height|solve|moveDisk|traverse)\b/g, '<span class="function">$1</span>')
      .replace(/(&quot;.*?&quot;|'.*?'|`.*?`)/g, '<span class="string">$1</span>');
  }).join("\n");
  return `<pre class="code-block"><code>${highlighted}</code></pre>`;
}

function panel(title, body, controls = "", meta = "") {
  return `<section class="panel"><div class="panel-header"><span class="panel-title">${title}</span><span class="panel-meta">${meta}</span></div>${body}${controls ? `<div class="controls">${controls}</div>` : ""}</section>`;
}

function controlsFor(id) {
  if (id === "stack") return `<input class="control-input" id="value-input" type="number" placeholder="Value" aria-label="Value to push"><button class="btn primary" data-action="stack-push">+ Push</button><button class="btn" data-action="stack-pop">− Pop</button><button class="btn subtle" data-action="stack-clear">Clear</button><span class="message" id="action-message"></span>`;
  if (id === "hanoi") return `<label class="panel-meta" for="disk-count">DISKS</label><select class="control-input" id="disk-count" aria-label="Number of disks">${[3, 4, 5].map((n) => `<option value="${n}" ${state.hanoiCount === n ? "selected" : ""}>${n}</option>`).join("")}</select><button class="btn primary" data-action="hanoi-next">Next move</button><button class="btn" data-action="hanoi-solve">▶ Solve</button><button class="btn subtle" data-action="hanoi-reset">Reset</button><span class="message" id="action-message"></span>`;
  if (id === "queue") return `<input class="control-input wide" id="value-input" type="text" placeholder="Packet / task" aria-label="Packet or task to enqueue"><button class="btn primary" data-action="queue-add">+ Enqueue</button><button class="btn" data-action="queue-remove">− Dequeue</button><button class="btn subtle" data-action="queue-reset">Reset</button><span class="message" id="action-message"></span>`;
  if (id === "singly") return `<input class="control-input" id="value-input" type="number" placeholder="Value" aria-label="Node value"><button class="btn primary" data-action="list-add">+ Append</button><button class="btn" data-action="list-prepend">← Prepend</button><button class="btn" data-action="list-remove">− Remove</button><button class="btn subtle" data-action="list-traverse">▷ Traverse</button><span class="message" id="action-message"></span>`;
  if (id === "sparse") return `<button class="btn primary" data-action="matrix-random">Add random value</button><button class="btn subtle" data-action="matrix-reset">Reset grid</button><span class="message" id="action-message">Click a cell to edit it.</span>`;
  if (id === "circular") return `<input class="control-input" id="value-input" type="text" maxlength="5" placeholder="Value" aria-label="Node value"><button class="btn primary" data-action="circular-add">+ Append</button><button class="btn" data-action="circular-remove">− Remove</button><button class="btn subtle" data-action="circular-traverse">▷ Traverse</button><span class="message" id="action-message"></span>`;
  if (id === "binary") return `<div class="traversal-row">${[["pre", "Preorder"], ["in", "Inorder"], ["post", "Postorder"], ["level", "Level order"]].map(([key, label]) => `<button class="btn" data-action="traverse-tree" data-order="${key}">${label}</button>`).join("")}</div><span class="traversal-result" id="traversal-result"></span>`;
  if (id === "bst" || id === "avl") return `<input class="control-input" id="value-input" type="number" placeholder="Number" aria-label="Number to insert or search"><button class="btn primary" data-action="${id}-insert">+ Insert</button><button class="btn" data-action="${id}-search">⌕ Search</button><button class="btn" data-action="${id}-remove">− Delete</button><button class="btn subtle" data-action="${id}-reset">Reset</button><span class="message" id="action-message"></span>`;
  return "";
}

function visualizerFor(id) {
  if (id === "stack") {
    const items = state.stack.length ? state.stack.map((value, i) => `<div class="stack-cell ${i === state.stack.length - 1 ? "top-cell" : ""}">${value}</div>`).join("") : `<span class="empty-hint">empty stack</span>`;
    return panel("Stack visualizer", `<div class="visualizer"><div class="stack-stage"><span class="stack-top">TOP →</span><div class="stack-pile">${items}</div></div></div>`, controlsFor(id), `${state.stack.length} ITEMS`);
  }
  if (id === "hanoi") {
    if (!state.hanoiPegs.length) resetHanoi();
    const pegs = state.hanoiPegs.map((peg, pegIndex) => `<div class="hanoi-peg">${peg.map((disk) => `<div class="disk" style="width:${35 + disk * 19}px"></div>`).join("")}<span class="peg-label">PEG ${["A", "B", "C"][pegIndex]}</span></div>`).join("");
    const moves = Math.pow(2, state.hanoiCount) - 1;
    return panel("Move the disks", `<div class="visualizer"><div class="hanoi-stage">${pegs}</div><p class="step-message">${state.message || `Move ${state.hanoiStep} of ${moves} · ${state.hanoiStep === moves ? "Puzzle solved!" : "Smallest disk stays at the top."}`}</p></div>`, controlsFor(id), `${moves} TOTAL MOVES`);
  }
  if (id === "queue") {
    const items = state.queue.length ? state.queue.map((value, i) => `${i === 0 ? '<span class="queue-arrow">FRONT →</span>' : ""}<div class="queue-cell">${escapeHtml(value)}<small>packet ${String(i + 1).padStart(2, "0")}</small></div>`).join('<span class="queue-arrow">→</span>') + '<span class="queue-arrow">→ REAR</span>' : '<span class="empty-queue">queue is empty</span>';
    return panel("Packet buffer", `<div class="visualizer"><div class="queue-wrap"><div class="queue-line">${items}</div></div></div>`, controlsFor(id), `${state.queue.length} IN BUFFER`);
  }
  if (id === "singly") {
    const nodes = state.singly.map((value, i) => `<div class="list-node" data-node-index="${i}">${i === 0 ? '<span class="head-label">HEAD</span>' : ""}${escapeHtml(value)}</div>`).join("");
    return panel("Follow the pointers", `<div class="visualizer"><div class="list-track">${nodes || '<span class="empty-hint">empty list</span>'}</div></div>`, controlsFor(id), `${state.singly.length} NODES`);
  }
  if (id === "sparse") {
    const nonzero = state.matrix.flat().filter((v) => v !== 0).length;
    const grid = state.matrix.map((row, r) => row.map((value, c) => `<button class="matrix-cell ${value ? "nonzero" : ""}" data-action="matrix-cell" data-row="${r}" data-col="${c}" aria-label="Row ${r}, column ${c}, value ${value || "zero"}">${value || "·"}</button>`).join("")).join("");
    const entries = state.matrix.flatMap((row, r) => row.flatMap((v, c) => v ? [`(${r}, ${c}) → ${v}`] : [])).join("<br>");
    return panel("6 × 8 sparse grid", `<div class="visualizer"><div class="matrix-layout"><div class="matrix-grid" style="grid-template-columns:repeat(8,minmax(0,1fr))">${grid}</div><div class="matrix-summary"><strong>${nonzero} / 48</strong><br>cells stored<br><br>Dense: 48 values<br>Sparse: ${nonzero} values<div class="sparse-entries">${entries || "No nonzero entries yet."}</div></div></div></div>`, controlsFor(id), `${nonzero} NONZERO`);
  }
  if (id === "circular") {
    const nodes = state.circular.map((value, i) => `<div class="circular-node" data-node-index="${i}">${i === 0 ? '<span class="head-label">HEAD</span>' : ""}${escapeHtml(value)}</div>`).join("");
    return panel("The chain loops back", `<div class="visualizer"><div class="circular-track"><div class="circular-nodes">${nodes || '<span class="empty-hint">empty ring</span>'}</div><div class="circular-loop"></div></div></div>`, controlsFor(id), `${state.circular.length} NODES`);
  }
  if (id === "binary") {
    return panel("Explore the tree", `<div class="visualizer"><div class="tree-wrap">${renderTree(buildLevelTree(state.binaryValues), { showBalance: false })}</div></div>`, controlsFor(id), "PERFECT BINARY TREE");
  }
  if (id === "bst" || id === "avl") {
    const root = id === "bst" ? buildBst(state.bstValues) : buildAvl(state.avlValues);
    const hint = id === "avl" ? (state.message || `Balance factor = height(left) − height(right) · ${state.avlValues.length} values`) : `${state.bstValues.length} VALUES · LEFT < ROOT < RIGHT`;
    return panel(id === "bst" ? "BST explorer" : "Self-balancing explorer", `<div class="visualizer"><div class="tree-wrap">${renderTree(root, { showBalance: id === "avl", found: state.found })}</div></div>`, controlsFor(id), hint);
  }
  return "";
}

function renderLesson() {
  const lesson = details[state.active];
  state.completed.add(state.active);
  const app = document.getElementById("lesson");
  app.innerHTML = `<div class="lesson-heading"><div class="eyebrow"><span class="eyebrow-mark"></span>${lesson.kicker}</div><h1>${lesson.title}</h1><p class="lede">${lesson.intro}</p></div>
  <div class="workspace-grid">${visualizerFor(state.active)}<div class="side-stack">
    <section class="panel info-card"><h3>The idea</h3><p>${lesson.definition}</p><div class="tag-row">${lesson.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div></section>
    <section class="panel info-card"><h3>Out in the real world</h3><p>${lesson.useCase}</p>${complexityMarkup(lesson.complexity)}</section>
  </div></div>
  <div class="note" style="margin-top:15px"><span class="note-icon">✳</span><span>${lesson.insight}</span></div>
  <section class="panel code-panel"><div class="panel-header"><span class="panel-title">The code behind the idea</span><span class="code-label">JAVASCRIPT</span></div>${codeMarkup(lesson.code)}</section>`;
  document.getElementById("breadcrumb-current").textContent = lesson.title.toUpperCase();
  renderNav();
  updateProgress();
}

function updateProgress() {
  const count = state.completed.size;
  document.getElementById("progress-value").textContent = `${count} / ${lessons.length}`;
  document.getElementById("progress-bar").style.width = `${count / lessons.length * 100}%`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function getInputValue() {
  const input = document.getElementById("value-input");
  return input ? input.value.trim() : "";
}

function showMessage(text, isError = false) {
  const target = document.getElementById("action-message");
  if (target) {
    target.textContent = text;
    target.classList.toggle("error-message", isError);
  }
}

function resetHanoi() {
  if (state.hanoiTimer) clearInterval(state.hanoiTimer);
  state.hanoiTimer = null;
  state.hanoiStep = 0;
  state.hanoiPegs = [Array.from({ length: state.hanoiCount }, (_, i) => state.hanoiCount - i), [], []];
  state.hanoiMoves = [];
  const solve = (n, from, spare, to) => {
    if (n === 0) return;
    solve(n - 1, from, to, spare);
    state.hanoiMoves.push([from, to]);
    solve(n - 1, spare, from, to);
  };
  solve(state.hanoiCount, 0, 1, 2);
}

function playHanoiStep() {
  if (state.hanoiStep >= state.hanoiMoves.length) return false;
  const [from, to] = state.hanoiMoves[state.hanoiStep];
  const disk = state.hanoiPegs[from].pop();
  if (disk === undefined || (state.hanoiPegs[to].length && state.hanoiPegs[to][state.hanoiPegs[to].length - 1] < disk)) return false;
  state.hanoiPegs[to].push(disk);
  state.hanoiStep += 1;
  return true;
}

function buildLevelTree(values) {
  if (!values.length) return null;
  const nodes = values.map((value) => value === null || value === undefined ? null : ({ value, left: null, right: null }));
  nodes.forEach((node, i) => {
    if (node) {
      node.left = nodes[i * 2 + 1] || null;
      node.right = nodes[i * 2 + 2] || null;
    }
  });
  return nodes[0];
}

function buildBst(values) {
  let root = null;
  values.forEach((value) => { root = bstInsert(root, value); });
  return root;
}

function bstInsert(node, value) {
  if (!node) return { value, left: null, right: null };
  if (value < node.value) node.left = bstInsert(node.left, value);
  else if (value > node.value) node.right = bstInsert(node.right, value);
  return node;
}

function bstDelete(node, value) {
  if (!node) return null;
  if (value < node.value) node.left = bstDelete(node.left, value);
  else if (value > node.value) node.right = bstDelete(node.right, value);
  else {
    if (!node.left) return node.right;
    if (!node.right) return node.left;
    let successor = node.right;
    while (successor.left) successor = successor.left;
    node.value = successor.value;
    node.right = bstDelete(node.right, successor.value);
  }
  return node;
}

function nodeHeight(node) {
  return node ? 1 + Math.max(nodeHeight(node.left), nodeHeight(node.right)) : 0;
}

function avlHeight(node) {
  return node ? node.height : 0;
}

function updateAvlHeight(node) {
  node.height = 1 + Math.max(avlHeight(node.left), avlHeight(node.right));
}

function rotateRight(y) {
  const x = y.left;
  const subtree = x.right;
  x.right = y;
  y.left = subtree;
  updateAvlHeight(y);
  updateAvlHeight(x);
  return x;
}

function rotateLeft(x) {
  const y = x.right;
  const subtree = y.left;
  y.left = x;
  x.right = subtree;
  updateAvlHeight(x);
  updateAvlHeight(y);
  return y;
}

function avlInsert(node, value, rotations) {
  if (!node) return { value, left: null, right: null, height: 1 };
  if (value < node.value) node.left = avlInsert(node.left, value, rotations);
  else if (value > node.value) node.right = avlInsert(node.right, value, rotations);
  else return node;
  updateAvlHeight(node);
  const balance = avlHeight(node.left) - avlHeight(node.right);
  if (balance > 1 && value < node.left.value) { rotations.push(`LL case at ${node.value}: rotate right`); return rotateRight(node); }
  if (balance < -1 && value > node.right.value) { rotations.push(`RR case at ${node.value}: rotate left`); return rotateLeft(node); }
  if (balance > 1 && value > node.left.value) { rotations.push(`LR case at ${node.value}: rotate left, then right`); node.left = rotateLeft(node.left); return rotateRight(node); }
  if (balance < -1 && value < node.right.value) { rotations.push(`RL case at ${node.value}: rotate right, then left`); node.right = rotateRight(node.right); return rotateLeft(node); }
  return node;
}

function avlDelete(node, value, rotations) {
  if (!node) return null;
  if (value < node.value) node.left = avlDelete(node.left, value, rotations);
  else if (value > node.value) node.right = avlDelete(node.right, value, rotations);
  else {
    if (!node.left) return node.right;
    if (!node.right) return node.left;
    let successor = node.right;
    while (successor.left) successor = successor.left;
    node.value = successor.value;
    node.right = avlDelete(node.right, successor.value, rotations);
  }

  updateAvlHeight(node);
  const balance = avlHeight(node.left) - avlHeight(node.right);
  if (balance > 1) {
    if (avlHeight(node.left.left) >= avlHeight(node.left.right)) {
      rotations.push(`LL case at ${node.value}: rotate right`);
      return rotateRight(node);
    }
    rotations.push(`LR case at ${node.value}: rotate left, then right`);
    node.left = rotateLeft(node.left);
    return rotateRight(node);
  }
  if (balance < -1) {
    if (avlHeight(node.right.right) >= avlHeight(node.right.left)) {
      rotations.push(`RR case at ${node.value}: rotate left`);
      return rotateLeft(node);
    }
    rotations.push(`RL case at ${node.value}: rotate right, then left`);
    node.right = rotateRight(node.right);
    return rotateLeft(node);
  }
  return node;
}

function buildAvl(values) {
  let root = null;
  values.forEach((value) => { root = avlInsert(root, value, []); });
  return root;
}

function renderTree(root, options = {}) {
  if (!root) return '<div class="empty-hint">Tree is empty. Insert a value to begin.</div>';
  const nodes = [];
  const edges = [];
  let maxDepth = 0;
  function layout(node, depth, minX, maxX, parent) {
    if (!node) return;
    maxDepth = Math.max(maxDepth, depth);
    const x = (minX + maxX) / 2;
    const y = 30 + depth * 65;
    nodes.push({ node, x, y });
    if (parent) edges.push({ x1: parent.x, y1: parent.y + 13, x2: x, y2: y - 13 });
    const nextParent = { x, y };
    layout(node.left, depth + 1, minX, x, nextParent);
    layout(node.right, depth + 1, x, maxX, nextParent);
  }
  layout(root, 0, 28, 532, null);
  const edgeMarkup = edges.map((e) => `<line class="tree-edge" x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}"/>`).join("");
  const nodeMarkup = nodes.map(({ node, x, y }) => {
    const balance = nodeHeight(node.left) - nodeHeight(node.right);
    const className = `${options.found === node.value ? "found" : ""}`;
    return `<g class="tree-node ${className}"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y}">${escapeHtml(node.value)}</text>${options.showBalance ? `<text class="balance-label" x="${x + 19}" y="${y - 11}">bf ${balance}</text>` : ""}</g>`;
  }).join("");
  const height = Math.max(200, 60 + maxDepth * 65);
  return `<svg class="tree-svg" style="height:${height}px" viewBox="0 0 560 ${height}" role="img" aria-label="Tree diagram">${edgeMarkup}${nodeMarkup}</svg>`;
}

function treeTraversal(root, order) {
  const result = [];
  function walk(node) {
    if (!node) return;
    if (order === "pre") result.push(node.value);
    walk(node.left);
    if (order === "in") result.push(node.value);
    walk(node.right);
    if (order === "post") result.push(node.value);
  }
  if (order === "level") {
    const queue = root ? [root] : [];
    while (queue.length) {
      const current = queue.shift();
      result.push(current.value);
      if (current.left) queue.push(current.left);
      if (current.right) queue.push(current.right);
    }
  } else walk(root);
  return result;
}

function animateNodes(selector, count, delay = 300) {
  if (state.traversalTimer) clearInterval(state.traversalTimer);
  const nodes = [...document.querySelectorAll(selector)];
  nodes.forEach((node) => node.classList.remove("highlight"));
  let index = 0;
  state.traversalTimer = setInterval(() => {
    nodes.forEach((node) => node.classList.remove("highlight"));
    if (index >= count) {
      clearInterval(state.traversalTimer);
      state.traversalTimer = null;
      return;
    }
    if (nodes[index]) nodes[index].classList.add("highlight");
    index += 1;
  }, delay);
}

function resetState(id) {
  if (id === "stack") state.stack = [12, 24, 36];
  if (id === "queue") state.queue = ["packet-01", "packet-02", "packet-03"];
  if (id === "singly") state.singly = [14, 28, 42];
  if (id === "circular") state.circular = ["A", "B", "C", "D"];
  if (id === "matrix") state.matrix = makeMatrix();
  if (id === "bst") state.bstValues = [42, 24, 65, 12, 33, 54, 78];
  if (id === "avl") { state.avlValues = [30, 20, 10]; state.message = ""; }
}

function handleAction(action, target) {
  const value = getInputValue();
  if (action === "navigate") {
    if (state.hanoiTimer) clearInterval(state.hanoiTimer);
    if (state.traversalTimer) clearInterval(state.traversalTimer);
    state.hanoiTimer = null;
    state.active = target.dataset.id;
    state.message = "";
    state.completed.add(state.active);
    renderLesson();
    return;
  }
  if (action === "stack-push") {
    if (value === "" || !Number.isFinite(Number(value))) return showMessage("Enter a number first.", true);
    if (state.stack.length >= 5) return showMessage("Stack is full (5 item demo limit).", true);
    state.stack.push(Number(value));
  } else if (action === "stack-pop") {
    if (!state.stack.length) return showMessage("The stack is already empty.", true);
    state.stack.pop();
  } else if (action === "stack-clear") state.stack = [];
  else if (action === "queue-add") {
    if (!value) return showMessage("Enter a packet or task name.", true);
    state.queue.push(value);
  } else if (action === "queue-remove") {
    if (!state.queue.length) return showMessage("The queue is already empty.", true);
    state.queue.shift();
  } else if (action === "queue-reset") resetState("queue");
  else if (action === "list-add" || action === "list-prepend") {
    if (value === "" || !Number.isFinite(Number(value))) return showMessage("Enter a number first.", true);
    if (action === "list-add") state.singly.push(Number(value));
    else state.singly.unshift(Number(value));
  } else if (action === "list-remove") {
    const index = state.singly.indexOf(Number(value));
    if (value === "" || index < 0) return showMessage("That value is not in the list.", true);
    state.singly.splice(index, 1);
  } else if (action === "list-traverse") {
    renderLesson();
    return animateNodes(".list-node", state.singly.length);
  } else if (action === "matrix-cell") {
    const row = Number(target.dataset.row);
    const col = Number(target.dataset.col);
    state.matrix[row][col] = state.matrix[row][col] ? 0 : Math.floor(Math.random() * 9) + 1;
  } else if (action === "matrix-random") {
    const zeroCells = state.matrix.flatMap((row, r) => row.flatMap((v, c) => v === 0 ? [[r, c]] : []));
    if (zeroCells.length) {
      const [r, c] = zeroCells[Math.floor(Math.random() * zeroCells.length)];
      state.matrix[r][c] = Math.floor(Math.random() * 9) + 1;
    }
  } else if (action === "matrix-reset") resetState("matrix");
  else if (action === "circular-add") {
    if (!value) return showMessage("Enter a node value.", true);
    state.circular.push(value);
  } else if (action === "circular-remove") {
    if (!state.circular.length) return showMessage("The ring is already empty.", true);
    const index = value ? state.circular.indexOf(value) : state.circular.length - 1;
    if (index < 0) return showMessage("That value is not in the ring.", true);
    state.circular.splice(index, 1);
  } else if (action === "circular-traverse") {
    renderLesson();
    return animateNodes(".circular-node", state.circular.length);
  } else if (action === "hanoi-next") {
    if (playHanoiStep()) {
      const [from, to] = state.hanoiMoves[state.hanoiStep - 1];
      state.message = `Move ${state.hanoiStep}: disk ${state.hanoiPegs[to].at(-1)} · ${["A", "B", "C"][from]} → ${["A", "B", "C"][to]}`;
    }
    else state.message = state.hanoiStep >= state.hanoiMoves.length ? "Puzzle solved!" : "";
  } else if (action === "hanoi-solve") {
    if (state.hanoiTimer) { clearInterval(state.hanoiTimer); state.hanoiTimer = null; }
    else {
      if (state.hanoiStep >= state.hanoiMoves.length) resetHanoi();
      state.hanoiTimer = setInterval(() => {
        if (!playHanoiStep()) {
          clearInterval(state.hanoiTimer);
          state.hanoiTimer = null;
        }
        renderLesson();
      }, 550);
    }
  } else if (action === "hanoi-reset") resetHanoi();
  else if (action === "traverse-tree") {
    const root = buildLevelTree(state.binaryValues);
    const traversal = treeTraversal(root, target.dataset.order);
    const result = document.getElementById("traversal-result");
    result.textContent = traversal.join(" → ");
    const order = target.dataset.order;
    const nodes = [...document.querySelectorAll(".tree-node")];
    if (state.traversalTimer) clearInterval(state.traversalTimer);
    nodes.forEach((node) => node.classList.remove("active"));
    let index = 0;
    state.traversalTimer = setInterval(() => {
      nodes.forEach((node) => node.classList.remove("active"));
      if (index >= traversal.length) { clearInterval(state.traversalTimer); state.traversalTimer = null; return; }
      const node = nodes.find((item) => item.querySelector("text").textContent === String(traversal[index]));
      if (node) node.classList.add("active");
      index += 1;
    }, 420);
    return;
  } else if (action === "bst-insert" || action === "avl-insert") {
    if (value === "" || !Number.isFinite(Number(value))) return showMessage("Enter a number first.", true);
    const number = Number(value);
    if (action === "bst-insert") {
      if (state.bstValues.includes(number)) return showMessage(`${number} is already in the tree.`, true);
      state.bstValues.push(number);
    } else {
      if (state.avlValues.includes(number)) return showMessage(`${number} is already in the tree.`, true);
      const rotations = [];
      let root = buildAvl(state.avlValues);
      root = avlInsert(root, number, rotations);
      state.avlValues = treeTraversal(root, "in");
      state.message = rotations.length ? rotations.join(" · ") : `Inserted ${number}. Balance factors stay between −1 and 1.`;
    }
  } else if (action === "bst-search" || action === "avl-search") {
    if (value === "" || !Number.isFinite(Number(value))) return showMessage("Enter a number to search.", true);
    const values = action === "bst-search" ? state.bstValues : state.avlValues;
    state.found = values.includes(Number(value)) ? Number(value) : null;
    renderLesson();
    showMessage(state.found !== null ? `Found ${state.found} in the tree.` : `${value} is not in the tree.`, state.found === null);
    return;
  } else if (action === "bst-remove" || action === "avl-remove") {
    if (value === "" || !Number.isFinite(Number(value))) return showMessage("Enter a number to delete.", true);
    const values = action === "bst-remove" ? state.bstValues : state.avlValues;
    if (!values.includes(Number(value))) return showMessage(`${value} is not in the tree.`, true);
    const root = action === "bst-remove" ? buildBst(values) : buildAvl(values);
    const rotations = [];
    const changed = action === "bst-remove" ? bstDelete(root, Number(value)) : avlDelete(root, Number(value), rotations);
    const sorted = treeTraversal(changed, "in");
    if (action === "bst-remove") state.bstValues = sorted;
    else state.avlValues = sorted;
    state.found = null;
    if (action === "avl-remove") state.message = rotations.length ? `Deleted ${value}. ${rotations.join(" · ")}` : `Deleted ${value}. Tree remains balanced.`;
  } else if (action === "bst-reset") { resetState("bst"); state.found = null; }
  else if (action === "avl-reset") { resetState("avl"); state.found = null; }
  else return;

  if (action.startsWith("stack-") || action.startsWith("queue-") || action.startsWith("list-") || action.startsWith("circular-") || action.startsWith("bst-")) state.message = "";
  renderLesson();
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (target) handleAction(target.dataset.action, target);
});

document.addEventListener("change", (event) => {
  if (event.target.id === "disk-count") {
    state.hanoiCount = Number(event.target.value);
    resetHanoi();
    renderLesson();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.id === "value-input") {
    const button = event.target.closest(".controls").querySelector(".btn.primary");
    if (button) button.click();
  }
});

renderLesson();
