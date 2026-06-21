const cards = [
  {
    id: "bubble-sort",
    subject: "BASICK ALGORITHM",
    topic: "Sorting",
    term: "Bubble Sort",
    summary: "Bubble sort repeatedly compares adjacent elements and swaps them if they are in the wrong order.",
    points: [
      "After each pass, the largest unsorted element moves to its correct position.",
      "The idea is simple, but it is slow for large arrays.",
    ],
    complexity: "Time complexity: O(n^2)",
  },
  {
    id: "maximum-selection-sort",
    subject: "BASICK ALGORITHM",
    topic: "Sorting",
    term: "Maximum Selection Sort",
    summary: "Maximum selection sort repeatedly selects the largest element from the unsorted part.",
    points: [
      "It swaps the maximum element with the last element of the unsorted part.",
      "After each step, one more element is placed in its final position.",
    ],
    complexity: "Time complexity: O(n^2)",
  },
  {
    id: "insertion-sort",
    subject: "BASICK ALGORITHM",
    topic: "Sorting",
    term: "Insertion Sort",
    summary: "Insertion sort builds the sorted part of the array one element at a time.",
    points: [
      "It takes the next element and inserts it into the correct position among the already sorted elements.",
      "It is efficient for small arrays or nearly sorted arrays.",
    ],
    complexity: "Worst-case time complexity: O(n^2)",
  },
  {
    id: "merge-sort",
    subject: "BASICK ALGORITHM",
    topic: "Sorting",
    term: "Merge Sort",
    summary: "Merge sort is a divide-and-conquer sorting algorithm.",
    points: [
      "It divides the array into two halves, recursively sorts both halves, and then merges the sorted halves.",
      "The main idea is to split the problem into smaller subproblems and combine their results.",
    ],
    complexity: "Time complexity: O(n log n)",
  },
  {
    id: "quick-sort",
    subject: "BASICK ALGORITHM",
    topic: "Sorting",
    term: "Quick Sort",
    summary: "Quick sort is a divide-and-conquer sorting algorithm.",
    points: [
      "It chooses a pivot and partitions the array into elements smaller than the pivot and elements greater than the pivot.",
      "Then it recursively sorts the two parts.",
    ],
    complexity: "Average: O(n log n), worst case: O(n^2)",
  },
  {
    id: "heap-sort",
    subject: "BASICK ALGORITHM",
    topic: "Sorting",
    term: "Heap Sort",
    summary: "Heap sort first builds a heap from the array.",
    points: [
      "It repeatedly removes the maximum element and puts it at the end of the array.",
      "This produces the sorted array from the end backward.",
    ],
    complexity: "Time complexity: Theta(n log n)",
  },
  {
    id: "counting-sort",
    subject: "BASICK ALGORITHM",
    topic: "Sorting",
    term: "Counting Sort",
    summary: "Counting sort counts how many times each value appears.",
    points: [
      "It uses those counts to place the elements in sorted order.",
      "It is useful when the range of values is not too large.",
    ],
    complexity: "Time complexity: Theta(n + k), where k is the range of values",
  },
  {
    id: "bucket-sort",
    subject: "BASICK ALGORITHM",
    topic: "Sorting",
    term: "Bucket Sort",
    summary: "Bucket sort divides the input into buckets according to value.",
    points: [
      "Each bucket is sorted inside.",
      "At the end, all bucket contents are merged together.",
    ],
    complexity: "Average time complexity: Theta(n)",
  },
  {
    id: "radix-sort",
    subject: "BASICK ALGORITHM",
    topic: "Sorting",
    term: "Radix Sort",
    summary: "Radix sort sorts numbers or strings by digits or characters.",
    points: [
      "It processes each digit or character position in a fixed order.",
      "It often uses a stable sorting method for each digit.",
    ],
    complexity: "Time complexity: Theta(d(n + k))",
  },
  {
    id: "comparison-lower-bound",
    subject: "BASICK ALGORITHM",
    topic: "Sorting",
    term: "Lower Bound for Comparison Sorting",
    summary: "Comparison-based sorting algorithms must compare elements to determine their order.",
    points: [
      "Any comparison sort has a theoretical lower bound.",
      "This explains why algorithms like merge sort and heap sort are asymptotically optimal among comparison sorts.",
    ],
    complexity: "Lower bound: Omega(n log n)",
  },
  {
    id: "naive-compression",
    subject: "BASICK ALGORITHM",
    topic: "Data Compression",
    term: "Naive Compression",
    summary: "Naive compression encodes each character with a fixed-length binary code.",
    points: [
      "First, assign a unique code to each different character.",
      "Then replace each character in the input string with its code.",
    ],
    complexity: "If there are d different characters, each character needs log2(d) bits",
  },
  {
    id: "huffman-codes",
    subject: "BASICK ALGORITHM",
    topic: "Data Compression",
    term: "Huffman Codes",
    summary: "Huffman coding uses variable-length binary codes.",
    points: [
      "Characters that appear more frequently get shorter codes.",
      "Characters that appear less frequently get longer codes.",
      "Build a binary tree by repeatedly merging the two nodes with the smallest frequencies.",
    ],
    complexity: "Code is decided by the path from the root to the leaf",
  },
  {
    id: "lzw-compression",
    subject: "BASICK ALGORITHM",
    topic: "Data Compression",
    term: "LZW Compression",
    summary: "LZW is a dictionary-based compression algorithm.",
    points: [
      "It reads the input string and builds a dictionary of repeated patterns.",
      "When the same pattern appears again, it replaces the pattern with a dictionary code.",
      "It is useful when the input contains repeated sequences.",
    ],
    complexity: "Main idea: replace repeated patterns with dictionary codes",
  },
  {
    id: "brute-force-string-matching",
    subject: "BASICK ALGORITHM",
    topic: "String Matching",
    term: "Brute-force String Matching",
    summary: "Brute-force string matching is a simple string matching algorithm.",
    points: [
      "It tries to match the pattern at every possible position in the text.",
      "If all characters match, the pattern is found.",
    ],
    complexity: "Worst-case time complexity: Theta(nm)",
  },
  {
    id: "quick-search",
    subject: "BASICK ALGORITHM",
    topic: "String Matching",
    term: "Quick Search",
    summary: "Quick Search is a string matching algorithm.",
    points: [
      "It tries to find a pattern in a text.",
      "When a mismatch occurs, it shifts the pattern using a shift table.",
    ],
    complexity: "Main idea: use a shift table after mismatches",
  },
  {
    id: "kmp-algorithm",
    subject: "BASICK ALGORITHM",
    topic: "String Matching",
    term: "KMP Algorithm",
    summary: "KMP is a string matching algorithm that avoids repeated comparisons.",
    points: [
      "It uses a prefix table.",
      "When a mismatch occurs, the prefix table tells how much of the previous match can be reused.",
    ],
    complexity: "Time complexity: Theta(n + m)",
  },
  {
    id: "transitive-closure",
    subject: "ADVANCED ALGORITHM",
    topic: "Dynamic Programming",
    term: "Transitive Closure",
    summary: "Transitive closure tells reachability in a graph.",
    points: [
      "For every pair of vertices u and v, it tells whether there is a path from u to v.",
      "It does not care about the path itself or its length.",
      "The result is usually represented by a boolean matrix.",
    ],
    complexity: "Main idea: reachability between every pair of vertices",
  },
  {
    id: "dynamic-programming",
    subject: "ADVANCED ALGORITHM",
    topic: "Dynamic Programming",
    term: "Dynamic Programming",
    summary: "Dynamic programming stores and reuses results of overlapping subproblems.",
    points: [
      "It is not only about calculating necessary parts.",
      "The important idea is to avoid solving the same subproblem again and again.",
      "It is useful when a problem has overlapping subproblems and optimal substructure.",
    ],
    complexity: "Main idea: store and reuse subproblem results",
  },
  {
    id: "bfs",
    subject: "ADVANCED ALGORITHM",
    topic: "Graph",
    term: "BFS",
    summary: "BFS explores a graph level by level using a queue.",
    points: [
      "It first visits vertices close to the starting vertex.",
      "Then it visits vertices farther away.",
      "In an unweighted graph, BFS can find the shortest path from the starting vertex.",
    ],
    complexity: "Time complexity: O(V + E)",
  },
  {
    id: "dfs",
    subject: "ADVANCED ALGORITHM",
    topic: "Graph",
    term: "DFS",
    summary: "DFS explores a graph by going as deep as possible before backtracking.",
    points: [
      "It can be implemented using recursion or a stack.",
      "When it reaches a vertex with no unvisited adjacent vertices, it backtracks.",
      "DFS is useful for cycle detection, connected components, and topological sorting.",
    ],
    complexity: "Time complexity: O(V + E)",
  },
  {
    id: "topological-sorting",
    subject: "ADVANCED ALGORITHM",
    topic: "Graph",
    term: "Topological Sorting",
    summary: "Topological sorting is an ordering of the vertices of a DAG.",
    points: [
      "A DAG is a directed graph with no directed cycle.",
      "For every edge from u to v, u must appear before v in the ordering.",
      "Topological sorting is only possible if the graph has no directed cycle.",
    ],
    complexity: "Main condition: the graph must be a DAG",
  },
  {
    id: "dag-shortest-paths",
    subject: "ADVANCED ALGORITHM",
    topic: "Shortest Paths",
    term: "DAG Shortest Paths",
    summary: "DAG shortest paths use topological ordering to compute shortest paths.",
    points: [
      "First, compute a topological ordering of the vertices.",
      "Then process the vertices in topological order.",
      "For each vertex, relax its outgoing edges.",
    ],
    complexity: "Time complexity: Theta(|V| + |E|)",
  },
  {
    id: "general-mst-algorithm",
    subject: "ADVANCED ALGORITHM",
    topic: "Minimum Spanning Tree",
    term: "General MST Algorithm",
    summary: "A general minimum spanning tree algorithm builds a spanning tree step by step.",
    points: [
      "At each step, it adds a safe edge to the current set of selected edges.",
      "A safe edge can be added without destroying the possibility of getting a minimum spanning tree.",
      "Kruskal and Prim are greedy examples of MST algorithms.",
    ],
    complexity: "Main idea: repeatedly add safe edges",
  },
  {
    id: "kruskal-algorithm",
    subject: "ADVANCED ALGORITHM",
    topic: "Minimum Spanning Tree",
    term: "Kruskal Algorithm",
    summary: "Kruskal algorithm is a greedy algorithm for finding a minimum spanning tree.",
    points: [
      "First, sort all edges by weight in increasing order.",
      "Repeatedly choose the smallest edge that does not create a cycle.",
      "Union-find is usually used to check whether adding an edge creates a cycle.",
    ],
    complexity: "Time complexity: Theta(|E| log |E|)",
  },
  {
    id: "prim-algorithm",
    subject: "ADVANCED ALGORITHM",
    topic: "Minimum Spanning Tree",
    term: "Prim Algorithm",
    summary: "Prim algorithm is a greedy algorithm for finding a minimum spanning tree.",
    points: [
      "It starts from one vertex and grows a tree.",
      "At each step, it chooses the cheapest edge from inside the tree to outside the tree.",
      "The algorithm stops when all vertices are included.",
    ],
    complexity: "With a priority queue: Theta(|E| log |V|)",
  },
  {
    id: "dijkstra-algorithm",
    subject: "ADVANCED ALGORITHM",
    topic: "Shortest Paths",
    term: "Dijkstra Algorithm",
    summary: "Dijkstra algorithm finds single-source shortest paths in a weighted graph.",
    points: [
      "It computes the shortest distance from one starting vertex to all other vertices.",
      "It repeatedly selects the unvisited vertex with the smallest current distance.",
      "It works correctly only when all edge weights are non-negative.",
    ],
    complexity: "With a priority queue: O(E log V)",
  },
  {
    id: "bellman-ford",
    subject: "ADVANCED ALGORITHM",
    topic: "Shortest Paths",
    term: "Bellman-Ford",
    summary: "Bellman-Ford finds single-source shortest paths in a weighted graph.",
    points: [
      "Unlike Dijkstra, Bellman-Ford can handle negative edge weights.",
      "It repeatedly goes through all edges and tries to improve distance values.",
      "If a distance can still be improved after V - 1 rounds, there is a reachable negative cycle.",
    ],
    complexity: "Time complexity: Theta(|V||E|)",
  },
  {
    id: "floyd-warshall",
    subject: "ADVANCED ALGORITHM",
    topic: "Shortest Paths",
    term: "Floyd-Warshall",
    summary: "Floyd-Warshall finds all-pairs shortest paths.",
    points: [
      "It computes the shortest distance between every pair of vertices.",
      "The main idea is dynamic programming.",
      "It can handle negative weights, but not negative cycles for valid shortest paths.",
    ],
    complexity: "Time complexity: Theta(V^3)",
  },
];

const state = {
  subject: "BASICK ALGORITHM",
  currentCard: null,
  seenIds: new Set(),
};

const flashCard = document.querySelector("#flash-card");
const cardTopic = document.querySelector("#card-topic");
const cardTerm = document.querySelector("#card-term");
const cardHint = document.querySelector("#card-hint");
const cardSummary = document.querySelector("#card-summary");
const cardPoints = document.querySelector("#card-points");
const cardComplexity = document.querySelector("#card-complexity");
const cardCount = document.querySelector("#card-count");
const nextButton = document.querySelector("#next-card");
const shuffleButton = document.querySelector("#shuffle-topic");
const subjectTabs = document.querySelectorAll(".subject-tab");

function getFilteredCards() {
  return cards.filter((card) => card.subject === state.subject);
}

function pickRandomCard() {
  const filteredCards = getFilteredCards();

  if (filteredCards.length === 0) {
    renderEmptySubject();
    return;
  }

  if (state.seenIds.size >= filteredCards.length) {
    state.seenIds.clear();
  }

  const unseenCards = filteredCards.filter((card) => !state.seenIds.has(card.id));
  const nextCard = unseenCards[Math.floor(Math.random() * unseenCards.length)];

  state.currentCard = nextCard;
  state.seenIds.add(nextCard.id);
  renderCard(false);
}

function renderCard(isRevealed) {
  cardTopic.textContent = state.currentCard.topic;
  cardTerm.textContent = state.currentCard.term;
  cardSummary.textContent = state.currentCard.summary;
  cardComplexity.textContent = state.currentCard.complexity;
  cardHint.textContent = "Tap to show explanation";
  cardPoints.replaceChildren(
    ...state.currentCard.points.map((point) => {
      const item = document.createElement("li");
      item.textContent = point;
      return item;
    }),
  );

  flashCard.classList.toggle("is-revealed", isRevealed);
  flashCard.setAttribute("aria-expanded", String(isRevealed));

  const filteredCards = getFilteredCards();
  cardCount.textContent = `${state.seenIds.size} / ${filteredCards.length}`;
}

function renderEmptySubject() {
  state.currentCard = null;
  cardTopic.textContent = state.subject;
  cardTerm.textContent = "No cards yet";
  cardSummary.textContent = "Cards for this subject can be added later.";
  cardComplexity.textContent = "0 cards";
  cardHint.textContent = "Tap to show details";
  cardPoints.replaceChildren();
  cardCount.textContent = "0 / 0";
  flashCard.classList.remove("is-revealed");
  flashCard.setAttribute("aria-expanded", "false");
}

function setSubject(subject) {
  state.subject = subject;
  state.seenIds.clear();

  subjectTabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.subject === subject);
  });

  pickRandomCard();
}

flashCard.addEventListener("click", () => {
  if (state.currentCard === null) {
    renderCardDescriptionForEmptySubject();
    return;
  }

  renderCard(!flashCard.classList.contains("is-revealed"));
});

flashCard.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();

    if (state.currentCard === null) {
      renderCardDescriptionForEmptySubject();
      return;
    }

    renderCard(!flashCard.classList.contains("is-revealed"));
  }
});

function renderCardDescriptionForEmptySubject() {
  flashCard.classList.toggle("is-revealed");
  flashCard.setAttribute("aria-expanded", String(flashCard.classList.contains("is-revealed")));
}

nextButton.addEventListener("click", pickRandomCard);

shuffleButton.addEventListener("click", () => {
  state.seenIds.clear();
  pickRandomCard();
});

subjectTabs.forEach((tab) => {
  tab.addEventListener("click", () => setSubject(tab.dataset.subject));
});

pickRandomCard();
