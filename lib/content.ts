import type { Chapter } from "./types";

/**
 * Study Pilot starter notes — original, exam-focused, concise.
 * Authored for the CSE Semester 3 pack (MAKAUT-style syllabus).
 */
export const CHAPTERS: Chapter[] = [
  // ---------------- DSA ----------------
  {
    id: "stacks-queues",
    subjectId: "dsa",
    title: "Stacks & Queues",
    minutes: 14,
    sections: [
      {
        heading: "Stack — LIFO ধারণা",
        body: [
          "Stack হলো এমন একটা linear data structure যেখানে insertion (push) আর deletion (pop) দুটোই হয় একই প্রান্ত থেকে — যাকে বলে top। শেষে ঢোকানো element-টাই সবার আগে বের হয়, এই নীতির নাম LIFO (Last In, First Out)।",
          "Array দিয়ে implement করলে top = -1 মানে empty stack। Push করার আগে overflow (top == MAX-1) আর pop করার আগে underflow (top == -1) check করা বাধ্যতামূলক — exam-এ এই দুটো condition-ই সবচেয়ে বেশি জিজ্ঞেস করা হয়।",
        ],
        points: [
          "Push: top++; stack[top] = x — O(1)",
          "Pop: x = stack[top]; top-- — O(1)",
          "Peek/Top: শুধু stack[top] দেখা, বের করা নয়",
          "isEmpty: top == -1 · isFull: top == MAX - 1",
        ],
        easy: "থালা-বাসনের স্তূপ ভাবো। সবার উপরে যেই থালাটা রেখেছ, নেওয়ার সময় সেটাই আগে উঠবে। মাঝখান থেকে থালা টানতে গেলে সব ভেঙে পড়বে — stack-ও ঠিক তাই, শুধু উপর থেকেই কাজ।",
      },
      {
        heading: "Stack-এর Applications",
        hot: true,
        body: [
          "Expression evaluation stack-এর সবচেয়ে পরীক্ষিত application। Infix (A+B) কে postfix (AB+)-এ বদলাতে Shunting-yard পদ্ধতি ব্যবহার হয়, তারপর postfix evaluate করতে একটা stack-ই যথেষ্ট: operand পেলে push, operator পেলে দুটো pop করে হিসাব করে ফল push।",
          "এছাড়া function call-এর call stack, undo/redo, parenthesis matching, আর recursion-এর ভিতরের কাজ — সবই stack দিয়ে হয়। Recursion আসলে system stack-এ প্রতিটা call-এর local variable জমিয়ে রাখে।",
        ],
        points: [
          "Infix → Postfix: operator precedence + stack",
          "Postfix evaluation: এক pass-এ O(n)",
          "Balanced parentheses check: opening পেলে push, closing পেলে match করে pop",
          "Tower of Hanoi ও backtracking-এ stack ব্যবহার হয়",
        ],
        easy: "হিসাবের খাতায় যেমন তুমি মাঝের ফলাফলটা পাশে লিখে রাখো পরে কাজে লাগাবে বলে — postfix evaluation-এ stack ঠিক সেই 'পাশে লিখে রাখা' জায়গা।",
      },
      {
        heading: "Queue — FIFO ধারণা",
        hot: true,
        body: [
          "Queue-তে insertion হয় rear প্রান্তে (enqueue) আর deletion হয় front প্রান্ত থেকে (dequeue) — FIFO (First In, First Out)। সাধারণ array queue-তে dequeue-এর পর সামনের জায়গা ফাঁকা পড়ে থাকে, এই অপচয় দূর করতেই circular queue আসে, যেখানে rear আর front গোল হয়ে ঘোরে: rear = (rear + 1) % MAX।",
          "Priority queue-তে element তার priority অনুযায়ী বের হয়, arrival order অনুযায়ী নয়। Deque (double-ended queue)-তে দুই প্রান্তেই insertion/deletion করা যায়।",
        ],
        points: [
          "Enqueue: rear = (rear+1) % MAX; queue[rear] = x",
          "Circular queue full: (rear + 1) % MAX == front",
          "Queue-এর ব্যবহার: CPU scheduling, BFS, printer spooling, buffer",
          "BFS (graph traversal) queue ছাড়া হয় না — viva-তে নিশ্চিত প্রশ্ন",
        ],
        easy: "সিনেমা হলের টিকিটের লাইন। যে আগে এসেছে সে আগে টিকিট পাবে। Circular queue হলো সেই লাইনটাকে গোল করে ঘুরিয়ে দেওয়া, যাতে সামনের ফাঁকা জায়গাটাও আবার ব্যবহার হয়।",
      },
    ],
  },
  {
    id: "trees-bst",
    subjectId: "dsa",
    title: "Trees & Binary Search Tree",
    minutes: 16,
    sections: [
      {
        heading: "Tree-এর মৌলিক ধারণা",
        body: [
          "Tree হলো non-linear, hierarchical data structure — একটা root node থেকে শাখা-প্রশাখার মতো ছড়ায়। nটা node থাকলে edge থাকবে ঠিক n−1টা। Leaf node-এর কোনো child নেই; node-এর height হলো leaf পর্যন্ত দীর্ঘতম path-এর edge সংখ্যা।",
          "Binary tree-তে প্রতিটা node-এর সর্বোচ্চ 2টা child (left ও right)। Full binary tree-তে প্রতিটা node-এর 0 বা 2টা child; complete binary tree-তে শেষ level ছাড়া সব level পূর্ণ, আর শেষ level বাম দিক থেকে ভরে। Heap বানাতে complete binary tree-ই লাগে।",
        ],
        points: [
          "Height h-এর binary tree-তে সর্বোচ্চ node = 2^(h+1) − 1",
          "Traversal: Inorder (LNR), Preorder (NLR), Postorder (LRN)",
          "Inorder traversal BST-তে সবসময় sorted order দেয়",
          "Binary tree array দিয়ে রাখা যায়: node i-এর child = 2i, 2i+1 (1-indexed)",
        ],
        easy: "পরিবারের বংশতালিকা ভাবো — দাদু root, তার ছেলেমেয়ে, তারপর নাতি-নাতনি। কেউ কারো 'উপরে' না থাকলে সেটা আর গাছ নয়। Inorder মানে বাম দিকের সবাই, তারপর কর্তা, তারপর ডান দিকের সবাই।",
      },
      {
        heading: "Binary Search Tree (BST)",
        hot: true,
        body: [
          "BST-তে প্রতিটা node-এর জন্য: left subtree-র সব value < node-এর value < right subtree-র সব value। এই একটা নিয়মের জন্যই search, insert, delete গড়ে O(log n) হয় — প্রতিটা তুলনায় অর্ধেক অংশ বাদ পড়ে যায়।",
          "কিন্তু element যদি sorted order-এ insert করা হয় (যেমন 1,2,3,4,5), tree একদিকে হেলে গিয়ে linked list হয়ে যায় — তখন complexity O(n)। এই সমস্যার সমাধান balanced tree (AVL, Red-Black), যেখানে rotation দিয়ে height নিয়ন্ত্রণে রাখা হয়।",
        ],
        points: [
          "Search/Insert/Delete: গড়ে O(log n), worst case O(n)",
          "Delete-এর 3 case: leaf (সরাসরি), 1 child (child উপরে ওঠে), 2 child (inorder successor দিয়ে বদল)",
          "Inorder successor = right subtree-র সবচেয়ে ছোট node",
          "AVL tree: প্রতিটা node-এ balance factor ∈ {−1, 0, 1}",
        ],
        easy: "অভিধানে শব্দ খোঁজার মতো। মাঝখান থেকে শুরু করে ছোট হলে বামে, বড় হলে ডানে — প্রতিবার অর্ধেক বই বাদ। কিন্তু বইটা যদি আগে থেকেই পরপর সাজানো পাতায় ছাপা হয় (sorted insert), তাহলে পাতা উল্টানো ছাড়া উপায় নেই — সেটাই skewed tree।",
      },
      {
        heading: "Tree Traversal গভীরে",
        body: [
          "Recursive traversal সহজ, কিন্তু iterative করতে গেলে stack লাগে — inorder iterative-তে বামে যেতে যেতে push, তারপর pop করে print, তারপর ডানে যাওয়া। Level order traversal (BFS) হয় queue দিয়ে।",
          "একটা গুরুত্বপূর্ণ exam point: শুধু preorder বা শুধু postorder দিয়ে unique tree বানানো যায় না; inorder-এর সঙ্গে preorder বা postorder যেকোনো একটা থাকলে tree reconstruct করা যায়।",
        ],
        points: [
          "Preorder + Inorder → unique tree সম্ভব",
          "Postorder + Inorder → unique tree সম্ভব",
          "Preorder + Postorder → সাধারণ ক্ষেত্রে সম্ভব নয়",
          "Level order = BFS = queue ব্যবহার করে",
        ],
        easy: "গাছটা ঘুরে দেখার তিন রকম স্টাইল: কর্তাকে আগে দেখা (preorder), মাঝে দেখা (inorder), সবার শেষে দেখা (postorder)। ছবি (inorder) ছাড়া শুধু এক রকম ঘোরার তালিকা দিয়ে আসল গাছটা আবার আঁকা যায় না।",
      },
    ],
  },
  {
    id: "sorting-searching",
    subjectId: "dsa",
    title: "Sorting & Searching",
    minutes: 15,
    sections: [
      {
        heading: "Sorting Algorithms তুলনা",
        hot: true,
        body: [
          "Bubble sort পাশাপাশি দুটো element তুলনা করে ভুল ক্রমে থাকলে swap করে — প্রতি pass-এ সবচেয়ে বড়টা শেষে চলে যায়। Selection sort প্রতি pass-এ সবচেয়ে ছোটটা খুঁজে সামনে বসায়। Insertion sort card সাজানোর মতো — প্রতিটা element তার সঠিক জায়গায় ঢুকিয়ে দেয়, প্রায়-sorted data-তে এটা সবচেয়ে দ্রুত।",
          "Merge sort divide & conquer: array অর্ধেক করে sort করে merge করা, সবসময় O(n log n) কিন্তু অতিরিক্ত O(n) জায়গা লাগে। Quick sort pivot-কে কেন্দ্র করে partition করে; গড়ে O(n log n) হলেও pivot খারাপ হলে O(n²)।",
        ],
        points: [
          "Bubble / Selection / Insertion: worst O(n²); Insertion best case O(n)",
          "Merge Sort: সবসময় O(n log n), stable, space O(n)",
          "Quick Sort: average O(n log n), worst O(n²), in-place, unstable",
          "Stable মানে: সমান value-দের আগের ক্রম বজায় থাকে",
          "Heap Sort: O(n log n), in-place, unstable",
        ],
        easy: "তাস সাজানোই insertion sort — হাতে একটা করে কার্ড তুলে ঠিক জায়গায় গুঁজে দাও। Merge sort হলো দুই বন্ধু অর্ধেক করে খাতা সাজিয়ে তারপর মিলিয়ে ফেলা — কাজ ভাগ হলে দ্রুত হয়, কিন্তু মেলানোর জন্য বাড়তি টেবিল (জায়গা) লাগে।",
      },
      {
        heading: "Binary Search",
        body: [
          "Binary search শুধুমাত্র sorted array-তে চলে। মাঝের element-এর সঙ্গে তুলনা করে প্রতি ধাপে খোঁজার এলাকা অর্ধেক হয়, তাই complexity O(log n)। Recurrence: T(n) = T(n/2) + O(1)।",
          "Linear search যেকোনো array-তে চলে, complexity O(n)। n বড় হলে পার্থক্য বিশাল: 10 লক্ষ element-এ linear search-এ গড়ে 5 লক্ষ তুলনা, binary search-এ মাত্র ~20টা।",
        ],
        points: [
          "শর্ত: array অবশ্যই sorted হতে হবে",
          "mid = lo + (hi − lo)/2 — overflow এড়াতে এই form-টাই লিখবে",
          "পাওয়া গেলে index, না পেলে −1 (বা insertion point)",
          "Binary search-এর ধারণা BST, B-tree, এমনকি answer-space search-এও কাজ করে",
        ],
        easy: "শব্দকোষে শব্দ খোঁজা — প্রথম পাতা থেকে একটা করে পড়ো না, মাঝখান খুলে দেখো কোন অর্ধেকে আছে। প্রতিবার অর্ধেক বই বাদ পড়ে যাওয়া মানেই log n।",
      },
      {
        heading: "Hashing পরিচিতি",
        body: [
          "Hashing-এ key কে একটা hash function দিয়ে সরাসরি index-এ বদলে দেওয়া হয়, ফলে search গড়ে O(1)। দুটো আলাদা key একই index দিলে collision হয়।",
          "Collision সামলানোর দুই পদ্ধতি: chaining (একই index-এ linked list) আর open addressing (linear probing — পরের ফাঁকা জায়গা খোঁজা)। Load factor বাড়লে performance কমে, তাই table সাধারণত 70% ভরলেই rehash করা হয়।",
        ],
        points: [
          "ভালো hash function = key গুলোকে সমানভাবে ছড়িয়ে দেয়",
          "Chaining: worst case O(n), কিন্তু সহজ",
          "Linear probing-তে clustering সমস্যা হয়",
          "Hash table-এর গড় search/insert/delete: O(1)",
        ],
        easy: "লাইব্রেরিতে বইয়ের নম্বর দেখে সরাসরি তাক নম্বর পেয়ে যাওয়া। দুটো বইয়ের একই তাক নম্বর হলে (collision) পাশাপাশি রেখে দাও (chaining) অথবা পরের ফাঁকা তাকে রাখো (probing)।",
      },
    ],
  },
  // ---------------- COA ----------------
  {
    id: "number-systems",
    subjectId: "coa",
    title: "Number Systems & Boolean Algebra",
    minutes: 13,
    sections: [
      {
        heading: "সংখ্যা পদ্ধতি ও রূপান্তর",
        hot: true,
        body: [
          "Computer-এর ভিতরের ভাষা binary (base 2)। Decimal থেকে binary করতে বারবার 2 দিয়ে ভাগ করে ভাগশেষগুলো উল্টো ক্রমে সাজাতে হয়; ভগ্নাংশের জন্য বারবার 2 দিয়ে গুণ। Octal (base 8) আর hexadecimal (base 16) হলো binary-র সংক্ষিপ্ত রূপ — প্রতি 3 bit = 1 octal digit, প্রতি 4 bit = 1 hex digit।",
          "Signed সংখ্যা রাখার তিন পদ্ধতি: sign-magnitude, 1's complement (bit উল্টে দেওয়া), আর 2's complement (1's complement + 1)। আধুনিক সব computer 2's complement ব্যবহার করে, কারণ এতে শূন্যের একটাই রূপ আর subtraction-ও addition দিয়ে হয়ে যায়।",
        ],
        points: [
          "n-bit 2's complement range: −2^(n−1) থেকে 2^(n−1) − 1",
          "8-bit-এ range: −128 থেকে +127",
          "Hex-এ A=10, B=11, ..., F=15",
          "BCD: প্রতি decimal digit-এর জন্য 4 bit (8421 code)",
        ],
        easy: "গাড়ির odometer উল্টো ঘোরানোর মতো — 2's complement-এ বিয়োগ মানে ঘড়ির কাঁটা উল্টো দিকে ঘুরিয়ে যোগ করা। একটাই শূন্য থাকে বলে হিসাব পরিষ্কার থাকে।",
      },
      {
        heading: "Boolean Algebra-র নিয়ম",
        body: [
          "Boolean algebra-ই digital circuit সরল করার গণিত। মূল নিয়ম: A+0=A, A·1=A, A+A'=1, A·A'=0, আর সবচেয়ে কাজের De Morgan: (A+B)' = A'·B' এবং (A·B)' = A'+B'।",
          "Karnaugh Map (K-map) দিয়ে 2, 3, 4 variable-এর function চোখে দেখে সরল করা যায় — পাশাপাশি 1 গুলোকে 2-এর ঘাতের (1, 2, 4, 8) group-এ ভাগ করাই নিয়ম, বড় group মানেই কম term।",
        ],
        points: [
          "Consensus theorem: AB + A'C + BC = AB + A'C",
          "K-map-এ group সংখ্যা যত কম, circuit তত সস্তা",
          "Don't care (X) শর্ত group বড় করতে ব্যবহার করা যায়",
          "SOP = Sum of Products, POS = Product of Sums",
        ],
        easy: "De Morgan মানে 'না' টাকে ভেতরে ঢোকালে যোগ বিয়োগে বদলে যায়, বিয়োগ যোগে — যেমন 'আমি চা-ও খাব না, কফিও না' = 'চা নয় এবং কফি নয়'। K-map হলো ছবি এঁকে হিসাব ছোট করা।",
      },
    ],
  },
  {
    id: "cpu-pipelining",
    subjectId: "coa",
    title: "CPU Organisation & Pipelining",
    minutes: 15,
    sections: [
      {
        heading: "CPU কীভাবে instruction চালায়",
        body: [
          "প্রতিটা instruction-এর জীবনচক্র: Fetch (memory থেকে instruction আনা) → Decode (কী করতে হবে বোঝা) → Execute (ALU/register দিয়ে কাজ) → Memory access → Write back (ফল register-এ লেখা)। Control unit এই ধাপগুলোকে hardwired (দ্রুত, অনমনীয়) বা microprogrammed (নমনীয়, ধীর) পদ্ধতিতে চালায়।",
          "Performance-এর মূল মাপ: CPU Time = Instruction Count × CPI × Clock Cycle Time। এই তিনটের যেকোনো একটা কমালেই processor দ্রুত হয় — exam-এ এই সূত্র দিয়ে numerical প্রায়ই আসে।",
        ],
        points: [
          "CPI = Cycles Per Instruction (গড়)",
          "MIPS = Instruction Count / (Execution Time × 10^6)",
          "Register সবচেয়ে দ্রুত, তারপর cache, RAM, disk — memory hierarchy",
          "Addressing modes: immediate, direct, indirect, register, indexed",
        ],
        easy: "রান্নাঘরে রাঁধুনির কাজের ধাপের মতো — উপকরণ আনা (fetch), রেসিপি বোঝা (decode), রান্না করা (execute), প্লেটে সাজানো (write back)। একটাই রাঁধুনি একটার পর একটা করলে সময় বেশি; সেটাই pipeline বদলে দেয়।",
      },
      {
        heading: "Pipelining",
        hot: true,
        body: [
          "Pipelining-এ একাধিক instruction-এর আলাদা আলাদা ধাপ একই সঙ্গে চলতে থাকে — একটা execute হচ্ছে, পরেরটা decode, তার পরেরটা fetch। kটা stage আর nটা instruction হলে মোট সময় ≈ (k + n − 1) cycle, যেখানে pipeline ছাড়া লাগত k×n cycle। আদর্শ speedup = k।",
          "Hazard তিন রকম: structural (একই hardware দুটো ধাপে চাই), data (আগের ফল না এলে পরেরটা আটকে), control (branch-এ কোন instruction আসবে অনিশ্চিত)। Data hazard কমাতে forwarding/bypassing ব্যবহার হয় — ফল register-এ লেখার আগেই পরের stage-এ পাঠিয়ে দেওয়া।",
        ],
        points: [
          "Speedup = (k × n) / (k + n − 1), n বড় হলে → k",
          "Pipeline-এর শত্রু: hazard → stall/bubble ঢোকে",
          "Branch hazard-এর ওষুধ: branch prediction, delayed branch",
          "Superscalar: এক cycle-এ একাধিক instruction issue হয়",
        ],
        easy: "কাপড় ধোয়ার লন্ড্রি: একজনের কাপড় শুকোচ্ছে, আরেকজনের ধোয়া হচ্ছে, তৃতীয়জনের ভাঁজ হচ্ছে — একই সময়ে তিন ধাপে তিনজনের কাজ। কেউ আগের ধাপের জন্য আটকে গেলেই (hazard) পুরো লাইনে ঢিলে পড়ে।",
      },
    ],
  },
  // ---------------- ADE ----------------
  {
    id: "logic-gates",
    subjectId: "ade",
    title: "Logic Gates & Combinational Circuits",
    minutes: 13,
    sections: [
      {
        heading: "মৌলিক ও Universal Gates",
        hot: true,
        body: [
          "AND, OR, NOT হলো মৌলিক gate। NAND আর NOR-কে universal gate বলা হয়, কারণ শুধু NAND দিয়েই (বা শুধু NOR দিয়ে) যেকোনো Boolean function বানানো যায় — NOT, AND, OR সবই NAND-এর জোড়া-জোড়া সাজালে পাওয়া যায়। XOR দেয় A⊕B = A'B + AB' — দুটো input আলাদা হলেই output 1।",
          "Exam-এ প্রিয় প্রশ্ন: 'শুধু NAND দিয়ে X gate বানাও' আর truth table থেকে SOP বের করা। NAND = AND-এর উল্টো, NOR = OR-এর উল্টো — এই এক লাইন মনে রাখলেই অর্ধেক কাজ শেষ।",
        ],
        points: [
          "NAND: Y = (A·B)' · NOR: Y = (A+B)'",
          "XOR অসমতা ধরে, XNOR সমতা ধরে",
          "শুধু NAND দিয়ে NOT: দুই input জোড়া দিলেই হয়",
          "Positive logic-তে HIGH = 1, LOW = 0",
        ],
        easy: "NAND হলো 'দুজনেই রাজি না হলে দরজা বন্ধ হবে না'-এর উল্টো হিসাব। একটা gate দিয়েই সব বানানো যায় বলে কারখানায় এক ধরনের chip বানালেই চলে — তাই ওরা 'universal'।",
      },
      {
        heading: "Combinational Circuits: Adder, MUX",
        body: [
          "Combinational circuit-এর output শুধু বর্তমান input-এর উপর নির্ভর করে, আগের অবস্থা মনে রাখে না। Half adder দুটো bit যোগ করে (Sum = A⊕B, Carry = AB); full adder তিনটে bit (আগের carry সহ) যোগ করে — দুটো half adder দিয়েই full adder বানানো যায়।",
          "Multiplexer (MUX) অনেক input থেকে একটা বেছে দেয় — 2^nটা input-এর জন্য nটা select line লাগে। Decoder তার উল্টো: nটা input থেকে 2^nটা output-এর একটা সক্রিয় করে। Encoder ঠিক তার বিপরীত কাজ করে।",
        ],
        points: [
          "Full adder: Sum = A⊕B⊕Cin, Cout = AB + Cin(A⊕B)",
          "4:1 MUX-এ select line = 2টা",
          "MUX দিয়ে যেকোনো Boolean function implement করা যায়",
          "BCD to 7-segment-এ decoder/driver লাগে",
        ],
        easy: "MUX হলো রেলের পয়েন্টসম্যান — অনেক লাইন থেকে একটা লাইনকে মূল লাইনে জুড়ে দেয়, select line হলো তার হাতের লিভার। Adder হলো দুটো সংখ্যা যোগ করে 'হাতে রইল' (carry) পরের ঘরে পাঠানো — ছোটবেলার যোগের মতোই।",
      },
    ],
  },
  {
    id: "flip-flops",
    subjectId: "ade",
    title: "Flip-Flops & Sequential Circuits",
    minutes: 14,
    sections: [
      {
        heading: "Latch থেকে Flip-Flop",
        hot: true,
        body: [
          "Sequential circuit-এর output বর্তমান input + আগের অবস্থা (memory) দুটোর উপর নির্ভর করে। 1 bit মনে রাখার একক হলো flip-flop। SR latch-এ S=R=1 অবস্থাটা নিষিদ্ধ (দুটো output-ই একই হয়ে যায়)। Clock-এর edge-এ অবস্থা বদলালে সেটা flip-flop, level-এ বদলালে latch।",
          "D flip-flop clock edge-এ input D-কেই ধরে রাখে (Q(next) = D) — তাই data storage-এ এটাই রাজা। JK flip-flop SR-এর নিষিদ্ধ অবস্থাটাকে toggle-এ বদলে দিয়েছে: J=K=1 হলে output উল্টে যায়। T flip-flop প্রতি clock-এ toggle করে — counter-এর প্রাণ।",
        ],
        points: [
          "SR: S=R=1 invalid · JK: J=K=1 toggle",
          "D: Q(next) = D · T: Q(next) = Q ⊕ T",
          "JK characteristic: Q(next) = JQ' + K'Q",
          "Master-slave JK race-around সমস্যা দূর করে",
        ],
        easy: "Latch হলো দরজা খোলা থাকলে যে ঢুকবে সেই থাকবে; flip-flop হলো ঘণ্টা বাজলেই (clock edge) শুধু তখনই লোক বদলাবে। D flip-flop = ঘণ্টার মুহূর্তে দরজায় যে দাঁড়িয়ে ছিল, তাকেই ভেতরে নেওয়া।",
      },
      {
        heading: "Counters ও Registers",
        hot: true,
        body: [
          "Counter হলো flip-flop-এর সারি যা clock pulse গুনে। Asynchronous (ripple) counter-এ একটার output পরেরটার clock — সহজ কিন্তু ধীর, কারণ delay জমতে থাকে। Synchronous counter-এ সবাই একই clock পায় — দ্রুত, কিন্তু circuit জটিল। nটা flip-flop দিয়ে সর্বোচ্চ 2^n পর্যন্ত (mod-2^n) গোনা যায়।",
          "Register হলো bit-এর দল জমিয়ে রাখা; shift register প্রতি clock-এ bit গুলোকে এক ঘর সরায় — serial-to-parallel রূপান্তরে কাজে লাগে।",
        ],
        points: [
          "Mod-N counter-এ flip-flop লাগে ⌈log2 N⌉ টা",
          "Decade counter = mod-10 (4টা flip-flop)",
          "Ripple counter-এর মোট delay = n × tpd",
          "Ring counter: প্রতি state-এ একটাই 1 ঘোরে",
        ],
        easy: "Ripple counter হলো ডমিনো — প্রথমটা পড়লে দ্বিতীয়টা, তারপর তৃতীয়টা; শেষ পর্যন্ত পৌঁছাতে সময় জমে। Synchronous মানে সবাই একই ঘণ্টায় একসঙ্গে নড়ে।",
      },
    ],
  },
  // ---------------- MATH III ----------------
  {
    id: "probability-basics",
    subjectId: "math3",
    title: "Probability Basics & Bayes' Theorem",
    minutes: 14,
    sections: [
      {
        heading: "সম্ভাবনার ভিত্তি",
        body: [
          "কোনো event E-এর probability P(E) = (অনুকূল ফলাফল) / (মোট সমান-সম্ভাব্য ফলাফল), আর সবসময় 0 ≤ P(E) ≤ 1। দুটো event একসঙ্গে ঘটতে না পারলে mutually exclusive: P(A∪B) = P(A) + P(B)। স্বাধীন (independent) হলে P(A∩B) = P(A)·P(B) — এই দুটো ধারণা গুলিয়ে ফেলাই exam-এর সবচেয়ে বড় ফাঁদ।",
          "Conditional probability: B ঘটেছে জানা গেলে A-এর সম্ভাবনা P(A|B) = P(A∩B) / P(B)। নমুনা-ক্ষেত্রটা B-তে সীমিত হয়ে যায় বলেই ভাগে P(B) আসে।",
        ],
        points: [
          "P(A') = 1 − P(A) — 'কমপক্ষে একটা' জাতীয় প্রশ্নে এটাই shortcut",
          "সাধারণ যোগসূত্র: P(A∪B) = P(A) + P(B) − P(A∩B)",
          "Mutually exclusive ≠ Independent — গুলিয়ো না",
          "P(A|B) ≠ P(B|A) সাধারণত",
        ],
        easy: "'কমপক্ষে একটা ছক্কা' শুনলেই উল্টো দিক থেকে ভাবো — একটাও ছক্কা না পড়ার সম্ভাবনা বের করে 1 থেকে বিয়োগ। সরাসরি গুনতে যাওয়া মানেই কেসের জঙ্গলে হারানো।",
      },
      {
        heading: "Bayes' Theorem",
        hot: true,
        body: [
          "Bayes' theorem ফলাফল দেখে কারণের সম্ভাবনা বের করে: P(Ai|E) = P(E|Ai)·P(Ai) / Σ P(E|Aj)·P(Aj)। ভাগের নিচের অংশটা total probability — E সবগুলো পথে ঘটার মোট সম্ভাবনা।",
          "ক্লাসিক exam pattern: দুটো/তিনটে ব্যাগ বা মেশিন থেকে একটা ত্রুটিপূর্ণ জিনিস বের হলো — সেটা কোন ব্যাগ/মেশিন থেকে এসেছে তার সম্ভাবনা। ধাপ: (1) prior P(Ai) লেখো, (2) likelihood P(E|Ai) লেখো, (3) total probability বের করো, (4) Bayes লাগাও।",
        ],
        points: [
          "Prior → Likelihood → Posterior — এই ক্রমেই সাজাবে",
          "Total probability: P(E) = Σ P(Aj)·P(E|Aj)",
          "Tree diagram আঁকলে ভুল প্রায় হয় না",
          "Medical test-এর 'false positive' প্রশ্ন Bayes দিয়েই হয়",
        ],
        easy: "গোয়েন্দার কাজের মতো — ঘটনা ঘটে গেছে (E), এখন কোন সন্দেহভাজন (Ai) ঘটিয়েছে তার হিসাব। আগে থেকে কে কতটা সম্ভাব্য (prior) আর কার হাতে এই ঘটনা কতটা স্বাভাবিক (likelihood) — দুটো মিলিয়েই রায়।",
      },
    ],
  },
  {
    id: "distributions",
    subjectId: "math3",
    title: "Random Variables & Distributions",
    minutes: 16,
    sections: [
      {
        heading: "Random Variable, Expectation, Variance",
        body: [
          "Random variable X প্রতিটা ফলাফলকে একটা সংখ্যা দেয়। প্রত্যাশা (expectation) E(X) = Σ x·P(x) হলো দীর্ঘমেয়াদি গড়। Variance Var(X) = E(X²) − [E(X)]² মাপে ছড়িয়ে-ছিটিয়ে থাকা; standard deviation σ = √Var(X)।",
          "দরকারি ধর্ম: E(aX + b) = aE(X) + b, কিন্তু Var(aX + b) = a²Var(X) — b হারিয়ে যায়, a বর্গ হয়। স্বাধীন X, Y-এর জন্য Var(X + Y) = Var(X) + Var(Y)।",
        ],
        points: [
          "E(X) = Σ x·P(x) · E(X²) = Σ x²·P(x)",
          "Var(X) = E(X²) − [E(X)]² ≥ 0 সবসময়",
          "Var(aX + b) = a² Var(X) — exam-এর প্রিয় ফাঁদ",
          "Σ P(x) = 1 — অজানা ধ্রুবক বের করতে এটাই প্রথম অস্ত্র",
        ],
        easy: "Expectation হলো ক্লাসের গড় নম্বর, variance হলো নম্বরগুলো গড় থেকে কতটা ছড়ানো — সবাই 50-এর কাছাকাছি, নাকি কেউ 5 কেউ 95। গড় এক হলেও ছড়ানো আলাদা হতে পারে।",
      },
      {
        heading: "Binomial ও Poisson Distribution",
        hot: true,
        body: [
          "Binomial: nটা স্বাধীন চেষ্টা, প্রতিবার সাফল্যের সম্ভাবনা p। P(X = k) = C(n,k) p^k (1−p)^(n−k); mean = np, variance = npq। শর্ত: চেষ্টার সংখ্যা নির্দিষ্ট, প্রতিবার p একই, চেষ্টাগুলো স্বাধীন।",
          "Poisson: নির্দিষ্ট সময়/এলাকায় ঘটনার সংখ্যা গোনা হয়, গড় হার λ জানা থাকে। P(X = k) = e^(−λ) λ^k / k!; এখানে mean = variance = λ। n বড় আর p খুব ছোট হলে binomial-এর সীমা হিসেবে Poisson আসে (λ = np)।",
        ],
        points: [
          "Binomial: mean np, variance npq (q = 1 − p)",
          "Poisson: mean = variance = λ",
          "Poisson-এর শর্ত: ঘটনা স্বাধীন, হার ধ্রুবক",
          "'ত্রুটিপূর্ণ বাল্ব', 'টাইপোর সংখ্যা' — Poisson-এর চেনা মুখ",
        ],
        easy: "Binomial হলো নির্দিষ্ট 10টা বলে কটা ছক্কা মারবে; Poisson হলো এক ঘণ্টায় কল সেন্টারে কটা ফোন আসবে — সংখ্যা ঠিক করা নেই, শুধু গড় হার জানা।",
      },
      {
        heading: "Normal Distribution",
        hot: true,
        body: [
          "Normal distribution ঘণ্টা-আকৃতির (bell curve), mean μ আর standard deviation σ দিয়ে পুরোপুরি নির্ধারিত, আর বক্ররেখার নিচের মোট ক্ষেত্রফল = 1। যেকোনো normal-কে standard normal-এ (μ=0, σ=1) বদলানো যায়: Z = (X − μ)/σ, তারপর Z-table থেকে ক্ষেত্রফল পড়া হয়।",
          "Empirical rule: μ±σ-এর মধ্যে ~68%, μ±2σ-তে ~95%, μ±3σ-তে ~99.7% মান থাকে। Exam-এ 'কত শতাংশ ছাত্র ...' জাতীয় প্রশ্ন এই নিয়ম আর Z-table দিয়েই হয়।",
        ],
        points: [
          "Z = (X − μ)/σ — একক বদলে সবাই এক মাপকাঠিতে",
          "P(Z < −a) = P(Z > a) — symmetry ব্যবহার করো",
          "বক্ররেখা কখনো x-axis ছোঁয় না, মোট area = 1",
          "উচ্চতা, নম্বর, মাপের ভুল — বাস্তবের বেশিরভাগই প্রায় normal",
        ],
        easy: "সবাইকে একই মাপের জুতোয় মাপা — Z-score বলে দেয় তুমি গড়ের থেকে কত 'ধাপ' (σ) দূরে। ধাপ জানলেই table থেকে শতাংশ বেরিয়ে আসে।",
      },
    ],
  },
];

export function chapterById(id: string): Chapter | undefined {
  return CHAPTERS.find((c) => c.id === id);
}

export const ALL_CHAPTER_IDS = CHAPTERS.map((c) => c.id);
