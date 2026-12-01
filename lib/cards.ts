import type { Flashcard, PYQ } from "./types";

export const FLASHCARDS: Flashcard[] = [
  // DSA (8)
  { id: "c1", subjectId: "dsa", front: "Stack-এ push করার আগে কোন condition check করতে হয়?", back: "Overflow: top == MAX − 1 হলে আর push করা যাবে না। Pop-এর আগে underflow (top == −1) check হয়।" },
  { id: "c2", subjectId: "dsa", front: "Postfix 'AB+' evaluate করতে stack কীভাবে কাজ করে?", back: "Operand পেলে push, operator পেলে দুটো pop করে হিসাব করে ফল push। শেষে stack-এ একটাই মান থাকে — সেটাই উত্তর।" },
  { id: "c3", subjectId: "dsa", front: "Circular queue কখন full ধরা হয়?", back: "(rear + 1) % MAX == front হলে। এতে একটা ঘর সবসময় ফাঁকা রাখা হয় full আর empty আলাদা করতে।" },
  { id: "c4", subjectId: "dsa", front: "BST-এর মূল নিয়মটা কী?", back: "প্রতিটা node-এর left subtree-র সব মান < node-এর মান < right subtree-র সব মান। তাই inorder traversal sorted দেয়।" },
  { id: "c5", subjectId: "dsa", front: "BST worst case O(n) কখন হয়?", back: "Sorted order-এ insert করলে tree একদিকে হেলে linked list হয়ে যায় (skewed tree)। সমাধান: balanced tree (AVL)।" },
  { id: "c6", subjectId: "dsa", front: "BST থেকে 2 child-ওয়ালা node delete করার নিয়ম?", back: "Inorder successor (right subtree-র সবচেয়ে ছোট node) দিয়ে মান বদলে, তারপর successor node-টা delete করা হয়।" },
  { id: "c7", subjectId: "dsa", front: "Merge sort বনাম Quick sort — মূল পার্থক্য?", back: "Merge: সবসময় O(n log n), stable, কিন্তু O(n) অতিরিক্ত জায়গা। Quick: গড়ে O(n log n), in-place, কিন্তু worst case O(n²) আর unstable।" },
  { id: "c8", subjectId: "dsa", front: "Binary search-এ mid বের করার নিরাপদ সূত্র?", back: "mid = lo + (hi − lo)/2 — সরাসরি (lo+hi)/2 লিখলে বড় index-এ overflow হতে পারে।" },
  // COA (5)
  { id: "c9", subjectId: "coa", front: "8-bit 2's complement-এ range কত?", back: "−128 থেকে +127। সাধারণ সূত্র: −2^(n−1) থেকে 2^(n−1) − 1।" },
  { id: "c10", subjectId: "coa", front: "De Morgan-এর দুটো law লেখো।", back: "(A+B)′ = A′·B′ এবং (A·B)′ = A′+B′ — 'না' ভেতরে ঢুকলে যোগ↔গুণ বদলে যায়।" },
  { id: "c11", subjectId: "coa", front: "CPU Time-এর সূত্র?", back: "CPU Time = Instruction Count × CPI × Clock Cycle Time। যেকোনো একটা কমালেই processor দ্রুত হয়।" },
  { id: "c12", subjectId: "coa", front: "Pipeline hazard কয় প্রকার ও কী কী?", back: "তিন: Structural (hardware দ্বন্দ্ব), Data (আগের ফল দরকার), Control (branch অনিশ্চয়তা)। Data hazard কমায় forwarding।" },
  { id: "c13", subjectId: "coa", front: "k stage pipeline-এ n instruction-এর সময় কত cycle?", back: "k + n − 1 cycle (pipeline ছাড়া লাগত k×n)। Speedup = kn/(k+n−1) → n বড় হলে ≈ k।" },
  // ADE (5)
  { id: "c14", subjectId: "ade", front: "NAND-কে universal gate বলা হয় কেন?", back: "শুধু NAND দিয়েই NOT, AND, OR — অর্থাৎ যেকোনো Boolean function বানানো যায়। NOR-ও একই কারণে universal।" },
  { id: "c15", subjectId: "ade", front: "Full adder-এর Sum আর Carry সূত্র?", back: "Sum = A ⊕ B ⊕ Cin · Cout = AB + Cin(A ⊕ B)। দুটো half adder দিয়েই full adder হয়।" },
  { id: "c16", subjectId: "ade", front: "4:1 MUX-এ select line কটা লাগে?", back: "2টা — কারণ 2² = 4টা input থেকে বাছতে n select line-এ 2^n input সামলানো যায়।" },
  { id: "c17", subjectId: "ade", front: "JK flip-flop-এ J = K = 1 হলে কী হয়?", back: "Toggle — output আগের অবস্থার উল্টো হয়ে যায়। SR-এর নিষিদ্ধ অবস্থাটাই এখানে কাজের বৈশিষ্ট্য।" },
  { id: "c18", subjectId: "ade", front: "Mod-10 counter-এ কটা flip-flop লাগে?", back: "4টা — ⌈log₂10⌉ = 4। 4টা flip-flop সর্বোচ্চ mod-16 পারে, 9-এর পর reset করে 0-তে ফেরানো হয়।" },
  // Math (6)
  { id: "c19", subjectId: "math3", front: "Mutually exclusive আর independent — পার্থক্য?", back: "Mutually exclusive: দুটো একসঙ্গে ঘটতেই পারে না (P(A∩B)=0)। Independent: একটা ঘটলেও অন্যটার সম্ভাবনা বদলায় না (P(A∩B)=P(A)P(B))। দুটো সম্পূর্ণ আলাদা ধারণা।" },
  { id: "c20", subjectId: "math3", front: "'কমপক্ষে একটা' জাতীয় প্রশ্নের shortcut?", back: "Complement: P(কমপক্ষে একটা) = 1 − P(একটাও না)। সরাসরি গোনার বদলে উল্টোটা বের করো।" },
  { id: "c21", subjectId: "math3", front: "Var(aX + b) = ?", back: "a² · Var(X) — b হারিয়ে যায়, a বর্গ হয়। (E(aX+b) = aE(X)+b, কিন্তু variance-এ b-এর ভূমিকা নেই।)" },
  { id: "c22", subjectId: "math3", front: "Binomial বণ্টনের mean আর variance?", back: "Mean = np, Variance = npq যেখানে q = 1 − p। শর্ত: n নির্দিষ্ট, p ধ্রুবক, চেষ্টাগুলো স্বাধীন।" },
  { id: "c23", subjectId: "math3", front: "Poisson বণ্টন চিনবে কীভাবে?", back: "প্রশ্নে নির্দিষ্ট সময়ে/এলাকায় ঘটনার সংখ্যা আর গড় হার λ থাকবে। Mean = Variance = λ।" },
  { id: "c24", subjectId: "math3", front: "Normal বণ্টনে 68-95-99.7 নিয়মটা কী?", back: "μ±σ-তে ~68%, μ±2σ-তে ~95%, μ±3σ-তে ~99.7% মান থাকে। শতাংশের প্রশ্নে Z-table-এর আগের ধাপ এটাই।" },
];

/**
 * PYQ Vault — STARTER / SAMPLE pack.
 * Questions are written in the style of MAKAUT-style semester papers and
 * labelled as samples in the UI. They are NOT copies of real papers.
 */
export const PYQS: PYQ[] = [
  {
    id: "q1", subjectId: "dsa", year: 2024, timesIn5: 5, marks: 10,
    question: "Infix expression-কে postfix-এ রূপান্তর করার algorithm লেখো এবং (A+B)*(C−D)/E evaluate করে দেখাও।",
    outline: ["Stack দিয়ে Shunting-yard ধাপগুলো লেখো", "Precedence table: ^ > *,/ > +,-", "ধাপে ধাপে stack-এর অবস্থা table আকারে দেখাও", "শেষে postfix: AB+CD−*E/ আকারে যাচাই"],
  },
  {
    id: "q2", subjectId: "dsa", year: 2024, timesIn5: 4, marks: 10,
    question: "BST-তে insertion ও deletion (তিনটি case সহ) উদাহরণ দিয়ে ব্যাখ্যা করো।",
    outline: ["BST নিয়ম দিয়ে ছোট tree আঁকো", "Delete case 1: leaf · case 2: এক child · case 3: দুই child (inorder successor)", "প্রতিটা case-এর পর tree-এর ছবি", "Complexity: গড়ে O(log n), worst O(n) কেন তা লেখো"],
  },
  {
    id: "q3", subjectId: "dsa", year: 2023, timesIn5: 4, marks: 5,
    question: "Circular queue সাধারণ queue-এর চেয়ে ভালো কেন? Full/empty condition সহ ব্যাখ্যা করো।",
    outline: ["সাধারণ array queue-তে জায়গা নষ্টের ছবি", "Modulo দিয়ে front/rear ঘোরানো", "Full: (rear+1)%MAX == front · Empty: front == −1", "এক ঘর ফাঁকা রাখার কারণ"],
  },
  {
    id: "q4", subjectId: "dsa", year: 2023, timesIn5: 3, marks: 10,
    question: "Quick sort-এর worst case কখন হয়? Merge sort-এর সঙ্গে complexity তুলনা করো।",
    outline: ["Sorted data + প্রথম element pivot = worst case-এর উদাহরণ", "Recurrence দুটোর: T(n)=T(n−1)+O(n) বনাম 2T(n/2)+O(n)", "তুলনা table: time, space, stability", "Randomised pivot সমাধান হিসেবে উল্লেখ"],
  },
  {
    id: "q5", subjectId: "dsa", year: 2022, timesIn5: 3, marks: 5,
    question: "শুধু preorder traversal দিয়ে কি unique binary tree বানানো সম্ভব? যুক্তি দাও।",
    outline: ["উত্তর: সাধারণ ক্ষেত্রে না", "দুটো আলাদা tree এঁকে একই preorder দেখাও (counter-example)", "Inorder থাকলে কেন সম্ভব হয়", "Preorder+postorder ক্ষেত্রেও একই যুক্তি"],
  },
  {
    id: "q6", subjectId: "coa", year: 2024, timesIn5: 5, marks: 10,
    question: "Pipelining কী? Hazard কয় প্রকার? Data hazard দূর করার উপায় আলোচনা করো।",
    outline: ["5-stage pipeline-এর diagram ও সময়ের হিসাব (k+n−1)", "তিন hazard-এর সংজ্ঞা + উদাহরণ", "Forwarding/bypassing কীভাবে কাজ করে — diagram", "Stall ও branch prediction-এর উল্লেখ"],
  },
  {
    id: "q7", subjectId: "coa", year: 2024, timesIn5: 4, marks: 5,
    question: "−57 সংখ্যাটিকে 8-bit 2's complement-এ প্রকাশ করো এবং range উল্লেখ করো।",
    outline: ["57 = 00111001₂ লেখো", "1's complement: 11000110, +1 → 11000111", "Range: −128 থেকে +127 যাচাই", "যাচাই: 57 + (−57) = 0 দেখিয়ে"],
  },
  {
    id: "q8", subjectId: "coa", year: 2023, timesIn5: 3, marks: 10,
    question: "K-map ব্যবহার করে F(A,B,C) = Σm(1,3,5,6,7) সরল করো এবং NAND দিয়ে বাস্তবায়ন করো।",
    outline: ["3-variable K-map এঁকে 1 বসাও", "সবচেয়ে বড় group গুলো চিহ্নিত করো", "সরল SOP বের করো", "De Morgan ব্যবহার করে শুধু NAND রূপ দেখাও"],
  },
  {
    id: "q9", subjectId: "ade", year: 2024, timesIn5: 5, marks: 10,
    question: "JK flip-flop-এর truth table ও characteristic equation লেখো। Race-around সমস্যা কীভাবে দূর হয়?",
    outline: ["Excitation + truth table", "K-map থেকে Q(next) = JQ′ + K′Q", "Race-around: clock pulse চওড়া হলে বারবার toggle", "Master-slave JK বা edge triggering — সমাধান"],
  },
  {
    id: "q10", subjectId: "ade", year: 2023, timesIn5: 4, marks: 5,
    question: "শুধুমাত্র NAND gate ব্যবহার করে AND, OR ও NOT তৈরি করে দেখাও।",
    outline: ["NOT: NAND-এর দুই input জোড়া", "AND: NAND-এর পরে NOT", "OR: De Morgan — A′ ও B′-এর NAND", "প্রতিটির পাশে truth table যাচাই"],
  },
  {
    id: "q11", subjectId: "ade", year: 2024, timesIn5: 3, marks: 10,
    question: "Mod-10 (decade) counter design করো — কটা flip-flop লাগবে এবং reset logic কী হবে?",
    outline: ["⌈log₂10⌉ = 4টা JK flip-flop", "1001 (9) পর্যন্ত গুনে পরের pulse-এ reset", "1010 অবস্থা ধরে NAND দিয়ে CLR-এ signal", "Timing diagram আঁকো"],
  },
  {
    id: "q12", subjectId: "math3", year: 2024, timesIn5: 5, marks: 10,
    question: "Bayes' theorem বিবৃত করো। দুটি ব্যাগ থেকে ত্রুটিপূর্ণ বল পাওয়ার একটি সমস্যায় প্রয়োগ করো।",
    outline: ["Theorem-এর বিবৃতি + total probability", "Prior আর likelihood আলাদা করে লেখো", "Tree diagram এঁকে ধাপে ধাপে হিসাব", "শেষ উত্তরে posterior-এর অর্থ এক লাইনে"],
  },
  {
    id: "q13", subjectId: "math3", year: 2024, timesIn5: 4, marks: 5,
    question: "একটি বাক্সে 4টি লাল ও 6টি সাদা বল আছে। প্রতিস্থাপন ছাড়া দুটি বল তুললে দুটোই লাল হওয়ার সম্ভাবনা কত?",
    outline: ["প্রথম বল: 4/10", "দ্বিতীয় বল (প্রতিস্থাপন ছাড়া): 3/9", "গুণ করে: 12/90 = 2/15", "প্রতিস্থাপন থাকলে উত্তর বদলাত — পার্থক্য উল্লেখ করো"],
  },
  {
    id: "q14", subjectId: "math3", year: 2023, timesIn5: 4, marks: 10,
    question: "Binomial বণ্টনের mean ও variance নির্ণয় করো (উপপাদ্য)। n=10, p=0.3 হলে মান বের করো।",
    outline: ["P(X=k) সূত্র থেকে E(X) = Σk·C(n,k)pᵏqⁿ⁻ᵏ", "k·C(n,k) = n·C(n−1,k−1) identity ব্যবহার", "একইভাবে Var = npq", "সংখ্যা বসিয়ে: mean 3, variance 2.1"],
  },
  {
    id: "q15", subjectId: "math3", year: 2023, timesIn5: 3, marks: 5,
    question: "Normal বণ্টনে μ=50, σ=10 হলে P(40 < X < 68) বের করো।",
    outline: ["Z-এ বদলাও: Z₁ = −1, Z₂ = 1.8", "P = Φ(1.8) − Φ(−1) = Φ(1.8) + Φ(1) − 1", "Table থেকে: 0.9641 + 0.8413 − 1 ≈ 0.8054", "Bell curve-এ এলাকাটা ছায়া দিয়ে দেখাও"],
  },
];

/**
 * Full step-by-step model solutions for the sample PYQ pack — worked
 * answers, not just outlines. Shown on the PYQ dashboard subject pages.
 */
export const PYQ_SOLUTIONS: Record<string, string[]> = {
  q1: [
    "নিয়মটা আগে: operand এলে সরাসরি output-এ; operator এলে stack-এর top-এ তার চেয়ে বেশি বা সমান precedence-এর operator থাকলে pop করে output-এ দাও, তারপর push। '(' সবসময় push; ')' এলে '(' পর্যন্ত pop। Precedence: ^ > *,/ > +,−।",
    "'(' push → Stack: ( · A output → A · '+' push → Stack: (,+ · B output → AB · ')' এলে '+' pop → Output: AB+",
    "'*' push → Stack: * · '(' push → Stack: *,( · C output → AB+C · '−' push → Stack: *,(,− · D output → AB+CD",
    "')' এলে '−' pop → Output: AB+CD− · '/' এলো: stack-এর '*' precedence বেশি, তাই '*' pop → Output: AB+CD−* · তারপর '/' push · E output → AB+CD−*E",
    "শেষে '/' pop → Postfix: AB+CD−*E/ ✓",
    "Evaluation-এর ধাঁচ (A=2, B=3, C=8, D=5, E=5 ধরলে): AB+ = 5 · CD− = 3 · 5×3 = 15 · 15/5 = 3 — postfix evaluate-ও একই stack দিয়ে, operand পেলে push, operator পেলে দুটো pop করে হিসাব।",
  ],
  q2: [
    "BST নিয়ম: প্রতিটা node-এর left subtree-র সব মান < node-এর মান < right subtree-র সব মান। উদাহরণ: root 50-তে একে একে 30, 70, 20, 40, 60, 80 insert করো — প্রতিবার root থেকে তুলনা করে ছোট হলে বাঁয়ে, বড় হলে ডানে নেমে ফাঁকা জায়গায় বসে।",
    "Insertion: নতুন মান leaf হিসেবে বসে; পথের দৈর্ঘ্য = tree-এর height, তাই complexity height-এর ওপর নির্ভর করে।",
    "Delete Case 1 (leaf): node-টা সরিয়ে parent-এর link null করে দাও — যেমন 20 delete।",
    "Delete Case 2 (এক child): node সরিয়ে তার একমাত্র child-কে parent-এর সঙ্গে জুড়ে দাও — যেমন 30 delete হলে 40 তার জায়গায় ওঠে।",
    "Delete Case 3 (দুই child): inorder successor — right subtree-র সবচেয়ে ছোট মান (50 মুছলে 60) — কপি করে node-এ বসাও, তারপর successor node-টা delete করো (সেটা সবসময় Case 1 বা 2)।",
    "Complexity: balanced tree-তে insert/delete/search গড়ে O(log n); sorted order-এ insert করলে tree হেলে গিয়ে (skewed) worst case O(n) — তাই balance জরুরি।",
  ],
  q3: [
    "সমস্যাটা আগে: সাধারণ array queue-তে rear শেষ ঘরে পৌঁছে গেলে সামনের ঘরগুলো ফাঁকা থাকলেও queue 'full' বলতে হয় — জায়গা নষ্ট হয়, এটাই মূল ত্রুটি।",
    "সমাধান: array-টাকে বৃত্ত ভাবো। rear = (rear + 1) % MAX করে rear শেষ ঘর থেকে আবার 0 নম্বর ঘরে ফিরে আসে; front-ও একই modulo নিয়মে ঘোরে।",
    "Empty condition: front == −1 (কিছুই ঢোকেনি)। সব element বেরিয়ে গেলে front/rear আবার reset হয়ে যায়।",
    "Full condition: (rear + 1) % MAX == front — মানে rear-এর ঠিক পরের ঘরটাই front, একটাও জায়গা বাকি নেই।",
    "এই কারণেই একটা ঘর সবসময় ফাঁকা রাখতে হয় — নাহলে full আর empty অবস্থা দুটো এক দেখাত, আলাদা করা যেত না। ফলে MAX আকারের array-তে সর্বোচ্চ MAX−1টা element থাকে।",
  ],
  q4: [
    "Worst case কখন: array আগে থেকেই sorted আর pivot সবসময় প্রথম (বা শেষ) element — তখন প্রতিটা partition একদিকে n−1টা, অন্যদিকে 0টা element পাঠায়, ভাগ হয়ই না বলা যায়।",
    "Recurrence: T(n) = T(n−1) + O(n) → খুললে O(n) + O(n−1) + … + O(1) = O(n²)।",
    "Merge sort সবসময় ঠিক মাঝখান থেকে ভাগ করে: T(n) = 2T(n/2) + O(n) → best, average, worst — সব case-এই O(n log n)।",
    "তুলনা table: Quick — গড় O(n log n), worst O(n²), in-place (শুধু O(log n) stack), unstable। Merge — সবসময় O(n log n), O(n) অতিরিক্ত জায়গা, stable।",
    "সমাধান: randomised pivot বা median-of-three pivot বাছলে worst case প্রায় অসম্ভব হয়ে যায় — real library গুলো (introsort) ঠিক এটাই করে।",
  ],
  q5: [
    "উত্তর: না — শুধু preorder traversal দিয়ে সাধারণ binary tree unique ভাবে বানানো যায় না।",
    "Counter-example: Tree A — root 1, তার শুধু left child 2। Tree B — root 1, তার শুধু right child 2। দুটোরই preorder = 1, 2 — অথচ tree দুটো আলাদা। সুতরাং preorder একা যথেষ্ট নয়।",
    "কারণ: preorder শুধু বলে দেয় কোনটা root; left subtree কোথায় শেষ আর right subtree কোথায় শুরু — সেই সীমানা সে দেয় না।",
    "Inorder থাকলে সম্ভব: preorder-এর root inorder-কে দুই ভাগে ভাগ করে — বাঁ অংশ = left subtree, ডান অংশ = right subtree; তারপর recursively পুরো tree unique ভাবে তৈরি হয়।",
    "ব্যতিক্রম: BST হলে শুধু preorder দিয়েই unique tree বানানো যায় (মান তুলনা করে সীমানা বোঝা যায়), আর full binary tree-র ক্ষেত্রে preorder + postorder যথেষ্ট।",
  ],
  q6: [
    "Pipelining: instruction-কে ধাপে ভাগ করে (IF → ID → EX → MEM → WB) একাধিক instruction overlap করে চালানো — কারখানার assembly line-এর মতো। k stage ও n instruction হলে মোট সময় = k + n − 1 cycle (pipeline ছাড়া লাগত k×n)।",
    "Structural hazard: একই hardware একসঙ্গে দুটো ধাপে দরকার — যেমন একটাই memory থাকলে IF আর MEM ধাপ আটকে যায়। সমাধান: আলাদা instruction ও data memory (Harvard architecture)।",
    "Data hazard: পরের instruction-এর আগের instruction-এর ফল দরকার, যেটা এখনো register-এ লেখা (WB) হয়নি — যেমন ADD R1, …-এর ঠিক পরেই SUB R2, R1, …।",
    "সমাধান — Forwarding/Bypassing: ফল register-এ লেখার অপেক্ষা না করে EX/MEM ধাপ থেকেই সরাসরি পরের instruction-এর ALU input-এ পাঠিয়ে দেওয়া হয়। শুধু load-use case-এ এক cycle stall (bubble) দরকার হয়।",
    "Control hazard: branch নেওয়া হবে কিনা জানার আগেই পরের instruction fetch হয়ে যায়। সমাধান: branch prediction; ভবিষ্যদ্বাণী ভুল হলে pipeline flush করে ঠিক পথে আবার শুরু।",
  ],
  q7: [
    "প্রথমে +57-এর 8-bit binary: 57 = 32 + 16 + 8 + 1 → 00111001₂।",
    "1's complement (সব bit উল্টে দাও): 11000110।",
    "2's complement = 1's complement + 1 → 11000110 + 1 = 11000111। এটাই −57-এর প্রকাশ।",
    "যাচাই: 00111001 + 11000111 = 1 00000000 — 8-bit-এর বাইরের carry বাদ দিলে 00000000 = 0 ✓ (57 + (−57) = 0, ঠিক যেমনটা হওয়া উচিত)।",
    "Range: n-bit 2's complement-এ range −2ⁿ⁻¹ থেকে 2ⁿ⁻¹ − 1; 8-bit-এ −128 থেকে +127। MSB = 1 দেখলেই বোঝা যায় সংখ্যাটা negative।",
  ],
  q8: [
    "3-variable K-map আঁকো (সারি A, কলাম BC — Gray order-এ 00, 01, 11, 10) আর minterm 1, 3, 5, 6, 7-এর ঘরে 1 বসাও।",
    "সবচেয়ে বড় group: 1, 3, 5, 7 — চারটে মিলে quad। এদের সবার C = 1, কিন্তু A ও B দুটোই বদলায় → এই group-এর term শুধু C।",
    "বাকি minterm 6 (110) পাশের 7 (111)-এর সঙ্গে pair হয়: A = 1, B = 1 স্থির, C বদলায় → term AB।",
    "সরল রূপ: F = AB + C। (আর ছোট করা যায় না — দুটো term-ই essential।)",
    "NAND বাস্তবায়ন: F = ((AB + C)′)′ = ((AB)′ · C′)′ — প্রথমে NAND(A, B) দিয়ে (AB)′, NAND দিয়ে C-এর NOT (C′), তারপর সেই দুটোর NAND নিলেই F। NOT-ও জোড়া-input NAND দিয়েই হয়, তাই পুরোটাই শুধু NAND gate-এ।",
  ],
  q9: [
    "Truth table: J=0, K=0 → Q অপরিবর্তিত (hold) · J=0, K=1 → Q = 0 (reset) · J=1, K=0 → Q = 1 (set) · J=1, K=1 → Q′ (toggle — আগের অবস্থার উল্টো)।",
    "Truth table থেকে K-map সাজিয়ে characteristic equation: Q(next) = JQ′ + K′Q।",
    "SR flip-flop-এর নিষিদ্ধ অবস্থা (S = R = 1) JK-তে নেই — সেই অবস্থাটাই এখানে toggle হয়ে গেছে; এটাই JK-এর সবচেয়ে বড় সুবিধা।",
    "Race-around সমস্যা: J = K = 1 অবস্থায় clock pulse চওড়া থাকলে output একই pulse-এর মধ্যে বারবার toggle হতে থাকে — pulse শেষে চূড়ান্ত অবস্থা অনিশ্চিত হয়ে যায়।",
    "সমাধান: Master-Slave JK — master clock-এর এক phase-এ, slave উল্টো phase-এ কাজ করে, তাই প্রতি clock-এ ঠিক একবারই output বদলায়। Edge-triggered JK দিয়েও একই ফল পাওয়া যায়।",
  ],
  q10: [
    "NOT: NAND gate-এর দুই input-এ একই signal A জুড়ে দাও → output = (A·A)′ = A′। (1টা NAND)",
    "AND: প্রথমে NAND দিয়ে (AB)′ বের করো, তারপর সেটাকে জোড়া-input NAND দিয়ে NOT করো → ((AB)′)′ = AB। (মোট 2টা NAND)",
    "OR: De Morgan-এর নিয়মে A + B = (A′·B′)′। তাই A আর B-কে আলাদা আলাদা NOT (জোড়া-input NAND) করে, সেই A′ ও B′-এর NAND নাও → output = A + B। (মোট 3টা NAND)",
    "যাচাই: প্রতিটার পাশে 4-সারির truth table (00, 01, 10, 11) মিলিয়ে দেখাও — examiner এই যাচাইটাই আশা করে।",
    "মূল কথা: NAND (এবং NOR) universal gate — যেকোনো Boolean function শুধু এদের দিয়েই বাস্তবায়ন করা যায়।",
  ],
  q11: [
    "Flip-flop সংখ্যা: 0–9 মোট 10টা অবস্থা ধরতে ⌈log₂10⌉ = 4টা JK flip-flop লাগবে (4টায় সর্বোচ্চ 2⁴ = 16 অবস্থা হয়)।",
    "সব JK-তে J = K = 1 (toggle mode) বসালে counter 0000 (0) থেকে 1001 (9) পর্যন্ত স্বাভাবিকভাবে গুনতে থাকে।",
    "Reset logic: 9-এর পরের pulse-এ counter 1010 (10) হতে যায় — এই অবৈধ অবস্থাটা ধরতে হবে। 1010 মানে Q3 = 1 ও Q1 = 1; এই দুটোকে NAND gate-এ দিয়ে তার output সব flip-flop-এর active-low CLR-এ লাগাও — সঙ্গে সঙ্গে counter 0000-তে reset।",
    "ফলে 1010 অবস্থাটা এক মুহূর্তের glitch হিসেবে এসে মিলিয়ে যায়; বাইরে থেকে counter শুধু 0–9-ই দেখায় — এটাই decade (mod-10) counter।",
    "Timing diagram-এ দেখাও: Q0 প্রতি pulse-এ বদলায়, Q1 প্রতি 2টায়, Q2 প্রতি 4টায়, Q3 প্রতি 8টায়; 10 নম্বর pulse-এ সরু reset spike।",
  ],
  q12: [
    "Theorem-এর বিবৃতি: P(Aᵢ|B) = P(B|Aᵢ)·P(Aᵢ) / P(B), যেখানে P(B) = Σ P(B|Aᵢ)·P(Aᵢ) — এটাই total probability।",
    "উদাহরণ সমস্যা: Bag I-তে 4টি লাল ও 6টি কালো বল, Bag II-তে 5টি লাল ও 5টি কালো বল। যেকোনো একটা ব্যাগ সমান সম্ভাবনায় বেছে একটি বল তোলা হলো — বলটি লাল এসেছে। বলটি Bag I থেকে আসার সম্ভাবনা কত?",
    "Prior ও likelihood: P(Bag I) = P(Bag II) = 1/2 · P(লাল|Bag I) = 4/10 · P(লাল|Bag II) = 5/10।",
    "Total probability: P(লাল) = (1/2)(4/10) + (1/2)(5/10) = 4/20 + 5/20 = 9/20।",
    "Bayes প্রয়োগ: P(Bag I|লাল) = (1/2 × 4/10) / (9/20) = (4/20) / (9/20) = 4/9 ≈ 0.444।",
    "উত্তরের অর্থ: লাল বল দেখার পর Bag I-এর সম্ভাবনা আগের 1/2 থেকে কমে 4/9 হলো — কারণ Bag II-তে লাল বলের অনুপাত বেশি। প্রমাণ দেখে আগের ধারণা update করাটাই Bayes' theorem-এর প্রাণ।",
  ],
  q13: [
    "মোট বল 4 + 6 = 10টা। প্রথম তোলায় লাল পাওয়ার সম্ভাবনা: 4/10।",
    "প্রতিস্থাপন ছাড়া — তোলা বলটা ফেরত দেওয়া হয়নি। তাই দ্বিতীয় তোলার সময় বাক্সে 9টা বল, তার মধ্যে লাল 3টা: সম্ভাবনা 3/9।",
    "দুটোই লাল হতে হলে দুটো ঘটনা একসঙ্গে ঘটতে হবে, তাই গুণ: (4/10) × (3/9) = 12/90 = 2/15 ≈ 0.133।",
    "ফাঁদটা চিনে রাখো: প্রতিস্থাপন থাকলে উত্তর হতো (4/10)² = 4/25। প্রশ্নে 'প্রতিস্থাপন ছাড়া' দেখলেই দ্বিতীয় ভগ্নাংশের হর ও লব দুটোই 1 করে কমবে।",
  ],
  q14: [
    "সংজ্ঞা: P(X = k) = C(n,k) pᵏ qⁿ⁻ᵏ, যেখানে q = 1 − p। Mean: E(X) = Σ k·C(n,k) pᵏ qⁿ⁻ᵏ (k = 0 থেকে n)।",
    "মূল identity: k·C(n,k) = n·C(n−1,k−1)। এটা বসালে E(X) = np · Σ C(n−1,k−1) pᵏ⁻¹ qⁿ⁻ᵏ = np(p + q)ⁿ⁻¹ = np · 1 = np।",
    "Variance-এর জন্য একই কায়দায় E(X(X−1)) = n(n−1)p²। তারপর Var(X) = E(X(X−1)) + E(X) − [E(X)]² = n(n−1)p² + np − n²p² = np(1 − p) = npq।",
    "সংখ্যা বসাও: n = 10, p = 0.3 → Mean = np = 3 · Variance = npq = 10 × 0.3 × 0.7 = 2.1 (σ = √2.1 ≈ 1.45)।",
  ],
  q15: [
    "প্রথমে Z-score-এ বদলাও: Z = (X − μ)/σ। Z₁ = (40 − 50)/10 = −1 · Z₂ = (68 − 50)/10 = 1.8।",
    "P(40 < X < 68) = Φ(1.8) − Φ(−1)। Symmetry ব্যবহার করে: = Φ(1.8) + Φ(1) − 1।",
    "Z-table থেকে মান: Φ(1.8) = 0.9641 · Φ(1) = 0.8413।",
    "উত্তর: 0.9641 + 0.8413 − 1 = 0.8054 — অর্থাৎ প্রায় 80.54% মান 40 থেকে 68-এর মধ্যে পড়ে। Bell curve-এ Z = −1 থেকে 1.8 পর্যন্ত এলাকাটা ছায়া দিয়ে দেখালে পূর্ণ নম্বর।",
  ],
};

for (const q of PYQS) {
  q.solution = PYQ_SOLUTIONS[q.id] ?? [];
}

export function pyqBySubject(subjectId: string) {
  return PYQS.filter((q) => q.subjectId === subjectId);
}
