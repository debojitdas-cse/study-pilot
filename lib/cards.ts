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

export function pyqBySubject(subjectId: string) {
  return PYQS.filter((q) => q.subjectId === subjectId);
}
