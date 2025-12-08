# Vector Computational Medium (VCM): Architecture & Roadmap

## Executive Summary
This document defines the architecture for transforming the LLM OS from a text-processing agent into a **Vector-Native Computational Medium**. It leverages the paradigm of **"Vectors as Opcodes"**, inspired by the LanceDB Vector ISA, to treat the vector database not just as storage, but as a persistent, high-dimensional computer.

## 1. Core Concept: The Paradigm Shift

### From Retrieval to Compute
Traditionally, Vector DBs are used for **Retrieval** (finding similar items). We are shifting to **Compute** (executing intents).
*   **Data:** Embeddings represent static content (text, code).
*   **Instruction:** Embeddings represent *intents* or *operations* (e.g., "Refactor this", "Search for that").
*   **Execution:** A **Software Vector Control Unit (sVCU)** interprets these instruction vectors and modifies the system state (the Vector DB).

### The Hardware Analogy
*   **RAM:** The Vector Database (Qdrant/LanceDB).
*   **CPU:** The sVCU (Software Vector Control Unit).
*   **Opcodes:** Standardized Vector Operations (V-OPs).
*   **Hypervisor:** The Vector Runtime Environment (VRE) that manages isolation and execution.

---

## 2. The Question: Vibe Coder vs. Vector Native Apps

**Why not just generate Python/TS code ("Vibe Coding")?**
Generating code is useful (and supported via `V.EXEC_CODE`), but it has limitations:
1.  **Translation Loss:** Converting semantic intent to text code and back is lossy.
2.  **Rigidity:** Compiled/Interpreted code is hard for an AI to modify in real-time.
3.  **Opacity:** The AI cannot "see" the internal state of a running binary easily.

**The Solution: Vector-Native Applications (V-Apps)**
Instead of generating a script, the AI builds a **V-App**: a persistent graph of vectors in the DB.
*   **Semantic Coherence:** The logic *is* vectors. The AI can introspect and modify the running application by simply querying the DB.
*   **Self-Optimization:** The System Daemon can "refactor" a running V-App by optimizing its vector graph without recompiling.
*   **Portability:** V-Apps run on any system with an sVCU, regardless of underlying hardware.

---

## 3. The 5-Layer Stack

### LAYER-0: Raw Substrate (Existing)
*   **Storage:** Qdrant cluster.
*   **State:** Collections for `code_symbol`, `truth_claim`, `llm_interaction`.
*   **Services:** `CodeEmbeddingService`, `TruthEmbeddingService`.

### LAYER-1: Vector Instruction Set Architecture (V-ISA)
We define a formal schema for **Vector Operations (V-OPs)**.

| V-OP | Description | Input | Output |
| :--- | :--- | :--- | :--- |
| **`V.QUERY`** | Semantic search | Context Vector | List of Vectors |
| **`V.TRANSFORM`** | Semantic modification | Source Vector + Instruction | Transformed Vector |
| **`V.CLUSTER`** | Grouping/Pattern finding | List of Vectors | Cluster Centroids |
| **`V.GENERATE`** | LLM Generation | Prompt Vector | Text/Code Vector |
| **`V.EXEC_CODE`** | External Runtime Execution | Code Vector + Input Vector | Result Vector |
| **`V.PLAN`** | Planning | Goal Vector | Sequence of V-OPs |

### LAYER-2: Software Vector Control Unit (sVCU)
The "CPU" loop that drives the system:
1.  **Fetch:** Poll for `pending` instruction vectors.
2.  **Decode:** Identify the V-OP (`V.QUERY`, `V.TRANSFORM`, etc.).
3.  **Execute:** Dispatch to the appropriate service (LlmService, VectorDebuggingService).
4.  **Writeback:** Store the result vector and mark instruction as `done`.

### LAYER-3: Vector Runtime Environment (VRE)
The "Hypervisor" acting as an abstraction layer.
*   **Contexts:** Isolated namespaces (e.g., `ctx-{uuid}`) for safe execution.
*   **Snapshots:** Ability to save/restore vector state.
*   **Rollback:** Reverting state if a simulation fails.

### LAYER-4: Existing-Code Gateway
Orchestrating traditional code execution within the Vector paradigm.
*   **Concept:** We do not emulate x86. We orchestrate containers.
*   **Flow:** `V.EXEC_CODE` -> **HAL** -> Docker Container -> Result -> Vectorize -> DB.

### LAYER-5: AI Experiment Workbench
A "Mental Simulation" loop for the AI.
1.  **Hypothesis:** AI generates a "Idea Vector".
2.  **Simulation:** AI runs a V-Program in a sandboxed VRE Context.
3.  **Evaluation:** AI compares output vectors against success metrics.
4.  **Meta-Learning:** Simulation results are stored to train future reasoning.

---

## 4. Vector-Native Application (V-App) Structure

A **V-App** is a persistent collection within the Vector DB consisting of:
1.  **Manifest Vector:** Metadata (Name, Version, Permissions).
2.  **Instruction Graph:** A directed graph of V-OPs defining the logic.
3.  **State Vectors:** Persistent data specific to this app instance.
4.  **Interface Vectors:** Defined inputs and outputs.

**How to Build One:**
1.  **Define:** AI generates a `V-PDL` (Vector Program Definition Language) struct.
2.  **Install:** VRE ingests the V-PDL and creates the necessary vectors in Qdrant.
3.  **Run:** sVCU executes the root instruction of the V-App.

---

## 5. Implementation Roadmap

### Phase 1: Foundation (Current)
- [x] Vectorize Code & Truths.
- [x] Implement Basic Daemons (SelfImprovement).
- [x] Define Architecture & V-OP Types.

### Phase 2: The sVCU Loop
- [ ] Create `VectorControlUnit` class (Skeleton done).
- [ ] Implement the `Fetch-Decode-Execute` loop.
- [ ] Connect to Qdrant.

### Phase 3: The Runtime
- [ ] Implement `VectorRuntime` class for Context management.
- [ ] Define standard `VectorProgram` JSON format.

### Phase 4: The Bridge
- [ ] Implement `V.EXEC_CODE` handler using Docker/Sandboxes.
