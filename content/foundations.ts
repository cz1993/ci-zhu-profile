import type { knowledge } from "./universe";

type Study = {
  sections: readonly (readonly [heading: string, explanation: string])[];
  reading: readonly (readonly [title: string, url: string])[];
};

// Each entry follows the definition in the map. A worked example illustrates
// the idea. Only the linked cases describe delivered projects and their results.
export const foundations = {
  optimization: {
    sections: [
      [
        "Local and global optima",
        "A local minimum competes only with nearby feasible points. For a convex objective on a convex feasible set, every local minimum is global. Discrete choices such as cloud instance sizes require a separate argument.",
      ],
      [
        "Sizing cloud resources",
        "For a fixed demand forecast, choose reserved capacity and on-demand usage to minimize total cost while meeting workload deadlines. A larger reservation can lower the unit price but raise total cost when capacity sits idle. That trade-off informed my review of cloud sizing and reservations.",
      ],
    ],
    reading: [
      [
        "Boyd and Vandenberghe, Convex Optimization · Chapter 1",
        "https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=15",
      ],
    ],
  },
  "graph-theory": {
    sections: [
      [
        "Algorithms and coding",
        "At university, I represented graphs with adjacency lists and matrices and coded breadth-first search (BFS) and depth-first search (DFS). BFS visits vertices one distance layer at a time, so it finds shortest paths by edge count. DFS follows a branch until it must backtrack. For nonnegative edge weights, Dijkstra’s algorithm minimizes total weight.",
      ],
      [
        "Proofs in discrete mathematics",
        "I studied trees, planarity, coloring and Eulerian and Hamiltonian paths and cycles. An Eulerian trail uses every edge exactly once. A Hamiltonian path visits every vertex exactly once. That difference changes the problem from covering streets to visiting stops.",
      ],
      [
        "Why a tree has n − 1 edges",
        "A tree is a connected, acyclic undirected graph. A single vertex has zero edges. Every larger finite tree has a leaf, for example an endpoint of a longest simple path. Removing it leaves a smaller tree. Restoring it adds one vertex and one edge, which proves the formula by induction.",
      ],
      [
        "Route and fleet optimization",
        "On a road network, edge weights can represent travel time. Shortest paths give travel costs between stops. Vehicle routing also decides how to assign and order stops across a fleet while respecting capacity and time windows.",
      ],
      [
        "Infrastructure layout",
        "In a connected, weighted undirected graph, a minimum spanning tree connects all sites at minimum total edge cost. A graph is planar if it admits a drawing in the plane where edges meet only at shared endpoints.",
      ],
      [
        "Scheduling",
        "Direct each prerequisite toward its dependent task. A topological order exists exactly when this directed graph has no cycle. For conflicts, join jobs that cannot run together. A proper vertex coloring assigns different time slots to adjacent jobs.",
      ],
      [
        "Knowledge graphs",
        "Entities are vertices and typed edges express relationships. A query can follow a chain from a report to the measure it uses, then to the source that defines it. The relationship types determine which paths answer the question.",
      ],
    ],
    reading: [
      [
        "Levin, Discrete Mathematics · Graph Theory",
        "https://discrete.openmathbooks.org/dmoi3/ch_graphtheory.html",
      ],
      ["Sedgewick and Wayne, Algorithms · Undirected Graphs", "https://algs4.cs.princeton.edu/41graph/"],
    ],
  },
  "relational-algebra": {
    sections: [
      [
        "Selection, projection and join",
        "Selection retains tuples satisfying a predicate. Projection retains named attributes and removes duplicate tuples under set semantics. A join combines matching tuples from two inputs. SQL usually retains duplicates unless the query removes them.",
      ],
      [
        "Reconciling a dashboard total",
        "An order with three payments produces three matching rows in an inner join on order ID. Summing the order total after that join counts it three times. Aggregating payments to one row per order first preserves the intended unit of analysis. I check that unit when designing shared measures.",
      ],
    ],
    reading: [
      [
        "Carnegie Mellon, Relational Model and Relational Algebra",
        "https://15445.courses.cs.cmu.edu/fall2021/notes/01-introduction.pdf#page=3",
      ],
    ],
  },
  probability: {
    sections: [
      [
        "Conditional probability",
        "For events A and B with P(B) > 0, the conditional probability P(A | B) equals P(A ∩ B) / P(B). The denominator restricts the comparison to outcomes in which B occurs.",
      ],
      [
        "Inventory risk",
        "Let D be demand during replenishment and s the available stock. The probability of a shortage is P(D > s). Two retailers can have the same expected demand and different shortage probabilities. That distinction matters when a planner uses a demand forecast to allocate stock.",
      ],
    ],
    reading: [["Penn State, Properties of Probability", "https://online.stat.psu.edu/stat414/Lesson02"]],
  },
  statistics: {
    sections: [
      [
        "Estimation and uncertainty",
        "An estimator is a rule that maps sample data to an estimate of a population quantity. Its sampling distribution describes how the estimate would vary across repeated samples under the same design.",
      ],
      [
        "Testing a forecast",
        "A model can fit past demand and still miss the next week. I compare forecasts with later observations by retailer and category. A time-ordered evaluation keeps future information out of training. Errors in adjacent weeks can be correlated, which limits how much independent evidence a short backtest provides.",
      ],
    ],
    reading: [["Penn State, Statistical Concepts and Reasoning", "https://online.stat.psu.edu/stat100/Lesson01"]],
  },
  "operations-research": {
    sections: [
      [
        "A decision under uncertainty",
        "In a single-period inventory model, the decision is how much to stock before demand is known. The objective can be to minimize expected shortage and surplus costs. A higher penalty for a shortage can justify stocking above the median forecast.",
      ],
      [
        "From prediction to allocation",
        "My forecasting system estimated demand by retailer and category. An allocation model could use those estimates, stock on hand and shipping limits to choose where to send the next unit. The forecast supplies an input to that decision.",
      ],
    ],
    reading: [
      [
        "Waterloo, Deterministic Operations Research Models",
        "https://www.math.uwaterloo.ca/~lpoirrie/co370/d/co370_outline.pdf",
      ],
    ],
  },
  "markov-chains": {
    sections: [
      [
        "Transition probabilities",
        "For a finite, time-homogeneous chain, entry Pᵢⱼ is the probability of moving from state i to state j in one step. Each row sums to one. The (i, j) entry of the matrix power Pⁿ gives the n-step transition probability.",
      ],
      [
        "Modelling a purchase journey",
        "Consider browsing, cart, checkout and purchase as states. A first-order model assumes that once the current state is known, earlier visits add no information about the next state. If first-time and returning customers at checkout behave differently, the model may need to include visit history in its state.",
      ],
    ],
    reading: [["QuantEcon, Finite Markov Chains", "https://python.quantecon.org/finite_markov.html"]],
  },
  "game-theory": {
    sections: [
      [
        "Best responses and equilibrium",
        "A best response maximizes a player’s expected payoff given the other players’ strategies. At a Nash equilibrium, no player can improve their expected payoff by changing strategy alone.",
      ],
      [
        "Coordinating KPI definitions",
        "Suppose two teams each benefit from a shared measure only if both adopt it. Switching alone costs time and creates reconciliation work. Keeping local measures can then be an equilibrium even when both teams would prefer joint adoption. Agreeing on a common rollout date addresses that coordination problem.",
      ],
    ],
    reading: [
      ["Stanford Encyclopedia of Philosophy, Game Theory", "https://plato.stanford.edu/entries/game-theory/"],
    ],
  },
  "information-retrieval": {
    sections: [
      [
        "Precision and recall",
        "Precision is the fraction of retrieved items that are relevant. Recall is the fraction of all relevant items that were retrieved. Precision at k evaluates only the first k results. Measuring recall requires a reference set of relevant items.",
      ],
      [
        "Checking a service answer",
        "In my assistant pilot, a representative could check the retrieved campaign terms. To diagnose a wrong answer, I would first check whether the relevant passage appeared among the results, then whether the answer accurately reflected it. These tests isolate retrieval and generation errors.",
      ],
    ],
    reading: [
      [
        "Stanford, Introduction to Information Retrieval",
        "https://web.stanford.edu/class/cs124/lec/ir-1.pdf#page=2",
      ],
    ],
  },
  "human-factors": {
    sections: [
      [
        "Attention and memory",
        "Cognitive ergonomics examines how perception, attention, memory and workload affect performance. Keeping evidence visible while someone makes a decision reduces the amount they must recall after switching tasks.",
      ],
      [
        "Review during a service call",
        "A representative has to follow the conversation while checking a suggested answer. My pilot made the source available for review. A usability study could vary its placement and measure whether people detect an expired condition, how long they take and how much effort they report.",
      ],
    ],
    reading: [
      [
        "International Ergonomics Association, Human Factors and Ergonomics",
        "https://iea.cc/about/what-is-ergonomics/",
      ],
    ],
  },
  logic: {
    sections: [
      [
        "Necessary and sufficient conditions",
        "The implication A ⇒ B makes A sufficient for B and B necessary for A. Its contrapositive, ¬B ⇒ ¬A, is equivalent. Its converse, B ⇒ A, need not hold.",
      ],
      [
        "Release checks",
        "Suppose a release requires both passing tests and independent approval. Then failing a required test rules out release. A passing test alone leaves approval undecided. I keep those conditions separate in engineering reviews.",
      ],
    ],
    reading: [
      [
        "Stanford Encyclopedia of Philosophy, Logical Consequence",
        "https://plato.stanford.edu/entries/logical-consequence/",
      ],
    ],
  },
  systems: {
    sections: [
      [
        "Stocks, flows and feedback",
        "A stock accumulates past inflows minus outflows. A feedback loop exists when a change propagates through a causal chain and affects the original variable. Reinforcing loops amplify change. Balancing loops counteract it, sometimes after a delay.",
      ],
      [
        "A queue of refresh jobs",
        "Pending jobs accumulate when arrivals exceed completions. If delays trigger retries, those retries can increase the backlog further. Breaking usage down by operation and time helped my team distinguish overlapping refreshes from a single expensive workload before changing capacity.",
      ],
    ],
    reading: [
      [
        "Government Office for Science, Systems Thinking Toolkit",
        "https://www.gov.uk/government/publications/systems-thinking-for-civil-servants/toolkit",
      ],
    ],
  },
} as const satisfies Record<keyof typeof knowledge, Study>;
