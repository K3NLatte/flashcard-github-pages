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
  {
    id: "lexical-rule",
    subject: "BASIC PROGRAM",
    topic: "Rules of Programming Language",
    term: "Lexical Rule",
    summary: "字句規則は、プログラムをどんな token に分けるかを決めるルールです。",
    points: [
      "token は、キーワード、識別子、数値、記号などの最小単位です。",
      "例: let x = 10; は let, x, =, 10, ; のような token に分けられます。",
    ],
    complexity: "Short answer: Lexical rules define the tokens of a language.",
  },
  {
    id: "syntax",
    subject: "BASIC PROGRAM",
    topic: "Rules of Programming Language",
    term: "Syntax",
    summary: "syntax は、token をどの順番・形で書けば正しい program になるかを決める文法です。",
    points: [
      "文法が間違っていると、プログラムは実行前にエラーになります。",
      "例: if (x > 0) { ... } は正しい形ですが、if x > 0 { ... } は言語によって syntax error になります。",
    ],
    complexity: "Short answer: Syntax defines the grammar of a program.",
  },
  {
    id: "semantics",
    subject: "BASIC PROGRAM",
    topic: "Rules of Programming Language",
    term: "Semantics",
    summary: "semantics は、正しく書かれた program が何を意味し、どう動くかを決めます。",
    points: [
      "syntax が形のルールなら、semantics は意味のルールです。",
      "例: x = x + 1 は x の値を1増やす、という意味を持ちます。",
    ],
    complexity: "Short answer: Semantics defines the meaning of a program.",
  },
  {
    id: "pragmatics",
    subject: "BASIC PROGRAM",
    topic: "Rules of Programming Language",
    term: "Pragmatics",
    summary: "pragmatics は、プログラミング言語を実際にどう使うかという実践面の話です。",
    points: [
      "読みやすさ、保守しやすさ、使いやすい書き方などに関係します。",
      "例: 変数名を a にするより、totalPrice のように意味が分かる名前にする方が実用的です。",
    ],
    complexity: "Short answer: Pragmatics is about practical use of a programming language.",
  },
  {
    id: "compilation",
    subject: "BASIC PROGRAM",
    topic: "Program Execution",
    term: "Compilation",
    summary: "compilation は、人間が書いた source code を機械語や実行用の形式に翻訳することです。",
    points: [
      "実行前にまとめて変換するので、実行時は速くなりやすいです。",
      "例: C言語の code を compiler で executable file に変換します。",
    ],
    complexity: "Short answer: Compilation translates source code before execution.",
  },
  {
    id: "linkage",
    subject: "BASIC PROGRAM",
    topic: "Program Execution",
    term: "Linkage",
    summary: "linkage は、object files と libraries をつなげて、実行できる program にする処理です。",
    points: [
      "複数のファイルに分かれた code や外部 library を結合します。",
      "例: main.o と math.o と standard library を link して1つの実行ファイルにします。",
    ],
    complexity: "Short answer: Linkage connects object files and libraries.",
  },
  {
    id: "interpretation",
    subject: "BASIC PROGRAM",
    topic: "Program Execution",
    term: "Interpretation",
    summary: "interpretation は、program を実行しながら直接読み取って処理する方式です。",
    points: [
      "compile してから実行するのではなく、interpreter が順番に実行します。",
      "例: Python は多くの場合、interpreter によって code を実行します。",
    ],
    complexity: "Short answer: Interpretation executes source code directly.",
  },
  {
    id: "literals",
    subject: "BASIC PROGRAM",
    topic: "Expression and Evaluation",
    term: "Literals",
    summary: "literal は、code に直接書かれている値です。",
    points: [
      "数値、文字、文字列、真偽値などがあります。",
      "例: 10, 3.14, 'A', \"hello\", true は literals です。",
    ],
    complexity: "Short answer: A literal is a value written directly in the code.",
  },
  {
    id: "identifiers",
    subject: "BASIC PROGRAM",
    topic: "Expression and Evaluation",
    term: "Identifiers",
    summary: "identifier は、program の中で使う名前です。",
    points: [
      "変数名、関数名、クラス名などが identifier です。",
      "例: total, calculateSum, Student は identifiers です。",
    ],
    complexity: "Short answer: An identifier is a name in a program.",
  },
  {
    id: "operators",
    subject: "BASIC PROGRAM",
    topic: "Expression and Evaluation",
    term: "Operators",
    summary: "operator は、operand に対して処理を行う記号やキーワードです。",
    points: [
      "operand は operator が処理する対象です。",
      "例: a + b では + が operator、a と b が operands です。",
    ],
    complexity: "Short answer: An operator performs an operation on operands.",
  },
  {
    id: "arity",
    subject: "BASIC PROGRAM",
    topic: "Expression and Evaluation",
    term: "Arity",
    summary: "arity は、operator がいくつの operand を取るかを表します。",
    points: [
      "unary operator は operand が1つ、binary operator は operand が2つです。",
      "例: -x は unary、a + b は binary です。",
    ],
    complexity: "Short answer: Arity is the number of operands.",
  },
  {
    id: "fixity",
    subject: "BASIC PROGRAM",
    topic: "Expression and Evaluation",
    term: "Fixity",
    summary: "fixity は、operator が operand のどの位置に置かれるかを表します。",
    points: [
      "prefix, infix, postfix などがあります。",
      "例: -x は prefix、a + b は infix、i++ は postfix です。",
    ],
    complexity: "Short answer: Fixity describes the position of an operator.",
  },
  {
    id: "precedence",
    subject: "BASIC PROGRAM",
    topic: "Expression and Evaluation",
    term: "Precedence",
    summary: "precedence は、複数の operator があるとき、どれを先に計算するかの優先順位です。",
    points: [
      "通常、掛け算は足し算より先に計算されます。",
      "例: 2 + 3 * 4 は、3 * 4 が先なので 14 になります。",
    ],
    complexity: "Short answer: Precedence is the priority of operators.",
  },
  {
    id: "associativity",
    subject: "BASIC PROGRAM",
    topic: "Expression and Evaluation",
    term: "Associativity",
    summary: "associativity は、precedence が同じ operator をどちらから評価するかを決めます。",
    points: [
      "left associative なら左から、right associative なら右から評価します。",
      "例: 10 - 3 - 2 は左から計算して (10 - 3) - 2 になります。",
    ],
    complexity: "Short answer: Associativity defines evaluation order when precedence is the same.",
  },
  {
    id: "lazy-and-eager-evaluation",
    subject: "BASIC PROGRAM",
    topic: "Expression and Evaluation",
    term: "Lazy and Eager Evaluation",
    summary: "eager evaluation はすぐに計算し、lazy evaluation は必要になるまで計算を遅らせます。",
    points: [
      "eager は分かりやすいですが、不要な計算も実行することがあります。",
      "lazy は必要な分だけ計算できるので、無限リストなどにも使えます。",
      "例: x = expensiveFunction() は eager ならすぐ実行、lazy なら x が必要な時に実行します。",
    ],
    complexity: "Short answer: Eager evaluation computes immediately, while lazy evaluation computes only when needed.",
  },
  {
    id: "side-effect",
    subject: "BASIC PROGRAM",
    topic: "Expression and Evaluation",
    term: "Side Effect",
    summary: "side effect は、評価によって program の状態が変わることです。",
    points: [
      "変数の値変更、画面出力、ファイル書き込みなどが side effects です。",
      "例: x++ は x の値を変えるので side effect があります。",
    ],
    complexity: "Short answer: A side effect is a change of state caused by evaluation.",
  },
  {
    id: "order-of-evaluation",
    subject: "BASIC PROGRAM",
    topic: "Expression and Evaluation",
    term: "Order of Evaluation",
    summary: "order of evaluation は、expression のどの部分を先に評価するかを決めます。",
    points: [
      "評価順序は side effect がある時に特に重要です。",
      "例: f() + g() で f と g のどちらが先に呼ばれるかは言語仕様によって違う場合があります。",
    ],
    complexity: "Short answer: Order of evaluation defines which part of an expression is evaluated first.",
  },
  {
    id: "sequence-point",
    subject: "BASIC PROGRAM",
    topic: "Expression and Evaluation",
    term: "Sequence Point",
    summary: "sequence point は、それ以前の side effects が完了している必要がある地点です。",
    points: [
      "副作用の順番を理解するために重要な概念です。",
      "例: 文の終わり ; は、多くの言語で処理の区切りになります。",
    ],
    complexity: "Short answer: A sequence point is a point where previous side effects must be completed.",
  },
  {
    id: "basic-types",
    subject: "BASIC PROGRAM",
    topic: "Type",
    term: "Basic Types",
    summary: "basic type は、言語が基本的に持っているデータの種類です。",
    points: [
      "integer, float, character, boolean, string などがあります。",
      "例: 10 は integer、3.14 は float、true は boolean、\"hello\" は string です。",
    ],
    complexity: "Short answer: Basic types are primitive data types.",
  },
  {
    id: "type-conversions",
    subject: "BASIC PROGRAM",
    topic: "Type",
    term: "Type Conversions",
    summary: "type conversion は、値を別の型に変換することです。",
    points: [
      "明示的に変換する場合と、言語が自動で変換する場合があります。",
      "例: \"123\" を number に変換すると 123 として計算できます。",
    ],
    complexity: "Short answer: Type conversion changes a value from one type to another.",
  },
  {
    id: "array-type",
    subject: "BASIC PROGRAM",
    topic: "Type",
    term: "Array",
    summary: "array は、同じ型の要素を順番にまとめたデータ構造です。",
    points: [
      "index を使って要素にアクセスします。",
      "例: scores[0] は scores という array の最初の要素を表します。",
    ],
    complexity: "Short answer: An array stores elements of the same type and accesses them by index.",
  },
  {
    id: "record-and-structure",
    subject: "BASIC PROGRAM",
    topic: "Type",
    term: "Record and Structure",
    summary: "record や structure は、複数の値を名前付きの field としてまとめる型です。",
    points: [
      "異なる型の値を1つのまとまりとして扱えます。",
      "例: Student { name: \"Ken\", age: 20 } は name と age を持つ構造です。",
    ],
    complexity: "Short answer: A structure groups several fields into one value.",
  },
  {
    id: "pointer",
    subject: "BASIC PROGRAM",
    topic: "Type",
    term: "Pointer",
    summary: "pointer は、値そのものではなく memory address を保存する変数です。",
    points: [
      "どこにデータがあるかを指し示します。",
      "例: C言語では int* p は integer の address を持つ pointer です。",
    ],
    complexity: "Short answer: A pointer stores a memory address.",
  },
  {
    id: "stack-memory",
    subject: "BASIC PROGRAM",
    topic: "Memory Model",
    term: "Stack Memory",
    summary: "stack memory は、関数呼び出しや local variables を管理する memory 領域です。",
    points: [
      "関数が呼ばれると stack に情報が積まれ、関数が終わると取り除かれます。",
      "例: function の中で作った local variable は多くの場合 stack に置かれます。",
    ],
    complexity: "Short answer: Stack memory stores function-call information and local variables.",
  },
  {
    id: "heap-memory",
    subject: "BASIC PROGRAM",
    topic: "Memory Model",
    term: "Heap Memory",
    summary: "heap memory は、実行中に動的に確保される data を保存する領域です。",
    points: [
      "必要な時に確保し、不要になったら解放します。",
      "例: new で作った object や動的配列は heap に置かれることがあります。",
    ],
    complexity: "Short answer: Heap memory stores dynamically allocated data.",
  },
  {
    id: "static-memory",
    subject: "BASIC PROGRAM",
    topic: "Memory Model",
    term: "Static Memory",
    summary: "static memory は、program の実行中ずっと存在する data を保存する領域です。",
    points: [
      "global variables や static variables などに使われます。",
      "例: program が始まってから終わるまで残る counter 変数などです。",
    ],
    complexity: "Short answer: Static memory stores data with program-lifetime duration.",
  },
  {
    id: "lifetime",
    subject: "BASIC PROGRAM",
    topic: "Memory Model",
    term: "Lifetime",
    summary: "lifetime は、変数や object が memory の中に存在している期間です。",
    points: [
      "local variable は関数の実行中だけ存在することが多いです。",
      "例: function が終わると、その中の local variable の lifetime も終わります。",
    ],
    complexity: "Short answer: Lifetime is how long a variable exists in memory.",
  },
  {
    id: "subprogram",
    subject: "BASIC PROGRAM",
    topic: "Subprogram",
    term: "Subprogram",
    summary: "subprogram は、何度も使える code block です。",
    points: [
      "function, procedure, method などが subprogram の例です。",
      "例: calculateTotal(price, tax) のような function を作ると再利用できます。",
    ],
    complexity: "Short answer: A subprogram is a reusable named block of code.",
  },
  {
    id: "parameter-passing",
    subject: "BASIC PROGRAM",
    topic: "Subprogram",
    term: "Parameter Passing",
    summary: "parameter passing は、function に argument をどのように渡すかという仕組みです。",
    points: [
      "代表的な方法に pass by value と pass by reference があります。",
      "例: printName(name) では name が function に渡されます。",
    ],
    complexity: "Short answer: Parameter passing is how arguments are passed to a function.",
  },
  {
    id: "pass-by-value",
    subject: "BASIC PROGRAM",
    topic: "Subprogram",
    term: "Pass by Value",
    summary: "pass by value は、元の値の copy を function に渡す方式です。",
    points: [
      "function の中で変更しても、元の変数には影響しません。",
      "例: x = 5 を渡して function 内で x = 10 にしても、元の x は 5 のままです。",
    ],
    complexity: "Short answer: Pass by value passes a copy.",
  },
  {
    id: "pass-by-reference",
    subject: "BASIC PROGRAM",
    topic: "Subprogram",
    term: "Pass by Reference",
    summary: "pass by reference は、元の変数にアクセスできる形で function に渡す方式です。",
    points: [
      "function の中で変更すると、元の変数も変わることがあります。",
      "例: swap(a, b) のように、元の値を入れ替える処理で使われます。",
    ],
    complexity: "Short answer: Pass by reference gives access to the original variable.",
  },
  {
    id: "execution-stack",
    subject: "BASIC PROGRAM",
    topic: "Subprogram",
    term: "Execution Stack",
    summary: "execution stack は、現在実行中の function calls を管理する stack です。",
    points: [
      "function が呼ばれるたびに情報が積まれ、終わると戻ります。",
      "例: main calls A, A calls B の場合、main, A, B の順に stack に積まれます。",
    ],
    complexity: "Short answer: The execution stack stores active function calls.",
  },
  {
    id: "scope",
    subject: "BASIC PROGRAM",
    topic: "Subprogram",
    term: "Scope",
    summary: "scope は、名前が program のどの範囲で有効かを表します。",
    points: [
      "function の中で作った変数は、その function の中だけで使えることが多いです。",
      "例: if block の中で作った variable が block の外で使えない場合があります。",
    ],
    complexity: "Short answer: Scope is where a name can be used.",
  },
  {
    id: "visibility",
    subject: "BASIC PROGRAM",
    topic: "Subprogram",
    term: "Visibility",
    summary: "visibility は、program のある場所から名前や component にアクセスできるかを表します。",
    points: [
      "public, private, protected などの access modifier に関係します。",
      "例: private field は class の外から直接 access できません。",
    ],
    complexity: "Short answer: Visibility is whether a program element can be accessed.",
  },
  {
    id: "exception",
    subject: "BASIC PROGRAM",
    topic: "Exception",
    term: "Exception",
    summary: "exception は、program の通常の流れを中断する error や特別な状態です。",
    points: [
      "file が見つからない、0で割る、network が失敗するなどで発生します。",
      "例: divide(10, 0) は division by zero exception になることがあります。",
    ],
    complexity: "Short answer: An exception interrupts the normal flow of a program.",
  },
  {
    id: "raising-throwing-exception",
    subject: "BASIC PROGRAM",
    topic: "Exception",
    term: "Raising / Throwing Exception",
    summary: "raising や throwing exception は、error が起きたことを signal することです。",
    points: [
      "function が正常に続けられない時に exception を投げます。",
      "例: throw new Error('Invalid input') は invalid input を知らせます。",
    ],
    complexity: "Short answer: Throwing an exception signals an error.",
  },
  {
    id: "exception-propagation",
    subject: "BASIC PROGRAM",
    topic: "Exception",
    term: "Exception Propagation",
    summary: "exception propagation は、handle されていない exception が caller に渡っていくことです。",
    points: [
      "今の function で処理できない exception は、呼び出し元に戻されます。",
      "例: B で起きた exception を B が処理しないと、B を呼んだ A に伝わります。",
    ],
    complexity: "Short answer: Exception propagation passes an unhandled exception to the caller.",
  },
  {
    id: "handling-exception",
    subject: "BASIC PROGRAM",
    topic: "Exception",
    term: "Handling Exception",
    summary: "handling exception は、exception を catch して対応することです。",
    points: [
      "program を止めずに、エラー表示や回復処理を行えます。",
      "例: try { readFile(); } catch (e) { showError(); } のように処理します。",
    ],
    complexity: "Short answer: Handling an exception means catching it and responding to it.",
  },
];

const REVIEW_STORAGE_KEY = "studyFlashcardsReviewIds";

const state = {
  subject: "BASICK ALGORITHM",
  currentCard: null,
  seenIds: new Set(),
  reviewIds: loadReviewIds(),
  reviewOnly: false,
};

const flashCard = document.querySelector("#flash-card");
const cardTopic = document.querySelector("#card-topic");
const cardTerm = document.querySelector("#card-term");
const cardHint = document.querySelector("#card-hint");
const cardSummary = document.querySelector("#card-summary");
const cardPoints = document.querySelector("#card-points");
const cardComplexity = document.querySelector("#card-complexity");
const cardCount = document.querySelector("#card-count");
const progressBar = document.querySelector("#progress-bar");
const markReviewButton = document.querySelector("#mark-review");
const reviewOnlyButton = document.querySelector("#review-only");
const nextButton = document.querySelector("#next-card");
const revealButton = document.querySelector("#reveal-card");
const shuffleButton = document.querySelector("#shuffle-topic");
const subjectTabs = document.querySelectorAll(".subject-tab");

function loadReviewIds() {
  try {
    const storedIds = JSON.parse(localStorage.getItem(REVIEW_STORAGE_KEY) || "[]");
    return new Set(Array.isArray(storedIds) ? storedIds : []);
  } catch {
    return new Set();
  }
}

function saveReviewIds() {
  try {
    localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify([...state.reviewIds]));
  } catch {
    // Ignore storage failures so the flashcards still work without persistence.
  }
}

function getFilteredCards() {
  const subjectCards = cards.filter((card) => card.subject === state.subject);

  if (state.reviewOnly) {
    return subjectCards.filter((card) => state.reviewIds.has(card.id));
  }

  return subjectCards;
}

function getSubjectCards() {
  return cards.filter((card) => card.subject === state.subject);
}

function getSubjectReviewCount() {
  return getSubjectCards().filter((card) => state.reviewIds.has(card.id)).length;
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
  cardPoints.replaceChildren(
    ...state.currentCard.points.map((point) => {
      const item = document.createElement("li");
      item.textContent = point;
      return item;
    }),
  );

  revealButton.disabled = false;
  setRevealState(isRevealed);

  const filteredCards = getFilteredCards();
  updateProgress(state.seenIds.size, filteredCards.length);
  updateReviewControls();
}

function renderEmptySubject() {
  const subjectCards = getSubjectCards();
  const isEmptyReviewMode = state.reviewOnly && subjectCards.length > 0;

  state.currentCard = null;
  cardTopic.textContent = state.subject;
  cardTerm.textContent = isEmptyReviewMode ? "No review cards" : "No cards yet";
  cardSummary.textContent = isEmptyReviewMode
    ? "Use Review later on cards you want to study again."
    : "Cards for this subject can be added later.";
  cardComplexity.textContent = isEmptyReviewMode ? "Review only: 0 cards" : "0 cards";
  cardPoints.replaceChildren();
  revealButton.disabled = true;
  setRevealState(false);
  cardHint.textContent = isEmptyReviewMode ? "Review" : "Empty";
  updateProgress(0, 0);
  updateReviewControls();
}

function setSubject(subject) {
  state.subject = subject;
  state.seenIds.clear();

  subjectTabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.subject === subject);
  });

  pickRandomCard();
  scrollCardIntoView();
}

function setRevealState(isRevealed) {
  flashCard.classList.toggle("is-revealed", isRevealed);
  flashCard.setAttribute("aria-expanded", String(isRevealed));
  cardHint.textContent = isRevealed ? "Answer" : "Question";
  revealButton.textContent = isRevealed ? "Hide" : "Reveal";
  revealButton.setAttribute("aria-pressed", String(isRevealed));
}

function updateProgress(current, total) {
  cardCount.textContent = `${current} / ${total}`;
  progressBar.style.width = total === 0 ? "0%" : `${(current / total) * 100}%`;
}

function updateReviewControls() {
  const isCurrentMarked = state.currentCard !== null && state.reviewIds.has(state.currentCard.id);
  const reviewCount = getSubjectReviewCount();
  const subjectCount = getSubjectCards().length;

  markReviewButton.disabled = state.currentCard === null;
  markReviewButton.textContent = isCurrentMarked ? "Marked for review" : "Review later";
  markReviewButton.classList.toggle("is-active", isCurrentMarked);
  markReviewButton.setAttribute("aria-pressed", String(isCurrentMarked));

  reviewOnlyButton.textContent = state.reviewOnly ? `All cards (${subjectCount})` : `Review only (${reviewCount})`;
  reviewOnlyButton.classList.toggle("is-active", state.reviewOnly);
  reviewOnlyButton.setAttribute("aria-pressed", String(state.reviewOnly));
}

function scrollCardIntoView() {
  if (!window.matchMedia("(max-width: 760px)").matches) {
    return;
  }

  requestAnimationFrame(() => {
    flashCard.scrollIntoView({ block: "start", behavior: "smooth" });
  });
}

function toggleCurrentCard() {
  if (state.currentCard === null) {
    renderCardDescriptionForEmptySubject();
    return;
  }

  renderCard(!flashCard.classList.contains("is-revealed"));
}

flashCard.addEventListener("click", toggleCurrentCard);

flashCard.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    toggleCurrentCard();
  }
});

function renderCardDescriptionForEmptySubject() {
  const isRevealed = !flashCard.classList.contains("is-revealed");
  setRevealState(isRevealed);
  cardHint.textContent = isRevealed ? "Details" : "Empty";
}

revealButton.addEventListener("click", toggleCurrentCard);

markReviewButton.addEventListener("click", () => {
  if (state.currentCard === null) {
    return;
  }

  const cardId = state.currentCard.id;
  const wasMarked = state.reviewIds.has(cardId);

  if (wasMarked) {
    state.reviewIds.delete(cardId);
  } else {
    state.reviewIds.add(cardId);
  }

  saveReviewIds();

  if (state.reviewOnly && wasMarked) {
    state.seenIds.delete(cardId);
    pickRandomCard();
    scrollCardIntoView();
    return;
  }

  updateReviewControls();
});

reviewOnlyButton.addEventListener("click", () => {
  state.reviewOnly = !state.reviewOnly;
  state.seenIds.clear();
  pickRandomCard();
  scrollCardIntoView();
});

nextButton.addEventListener("click", () => {
  pickRandomCard();
  scrollCardIntoView();
});

shuffleButton.addEventListener("click", () => {
  state.seenIds.clear();
  pickRandomCard();
  scrollCardIntoView();
});

subjectTabs.forEach((tab) => {
  tab.addEventListener("click", () => setSubject(tab.dataset.subject));
});

pickRandomCard();
