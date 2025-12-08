// structured-reasoning-agent/src/vector_vm/types.ts

/**
 * The standard set of Vector Opcodes (V-OPs) supported by the system.
 */
export enum VectorOpCodeType {
    QUERY = 'V.QUERY',          // Semantic search
    TRANSFORM = 'V.TRANSFORM',  // Semantic modification (e.g. "Fix this bug")
    CLUSTER = 'V.CLUSTER',      // Grouping/Pattern finding
    GENERATE = 'V.GENERATE',    // LLM Generation (Text/Code)
    EXEC_CODE = 'V.EXEC_CODE',  // External Runtime Execution
    PLAN = 'V.PLAN'             // High-level planning
}

/**
 * Represents a generic vector in the system.
 * Analogous to a register value or memory content in a hardware CPU.
 */
export interface Vector {
    id: string;
    values: number[]; // The high-dimensional embedding
    metadata: Record<string, any>;
    type: 'intent' | 'skill' | 'context' | 'memory' | 'opcode' | 'data';
}

/**
 * Represents a "Vector Opcode" - a vector that implies an executable action.
 * When the VCU encounters a vector of this type (or sufficiently close to it),
 * it triggers a specific software routine.
 */
export interface VectorOpcode extends Vector {
    type: 'opcode';
    metadata: {
        operation_name: VectorOpCodeType;
        inputs: string[]; // IDs of input vectors
        params: Record<string, any>; // Scalar parameters
        execution_priority: number;
        status?: 'pending' | 'running' | 'done' | 'error';
    };
}

/**
 * A sequence of V-OPs forming a "Vector Program".
 */
export interface VectorProgram {
    id: string;
    instructions: VectorOpcode[];
}

/**
 * Represents the "Vector Control Register" (VCR) state.
 * This holds the pointers to the current semantic state of the system.
 */
export interface VectorControlRegisters {
    // The vector representing the current goal or intent
    instruction_pointer: Vector | null;

    // The vector representing the result of the last operation
    accumulator: Vector | null;

    // The vector representing the current context/environment
    context_register: Vector | null;
}

/**
 * The interface for the Vector Virtual Machine.
 * Acts as the hypervisor orchestrating vector operations.
 */
export interface IVectorVM {
    // The "Fetch" step: Get the next relevant vector based on current state
    fetchNextInstruction(context: Vector): Promise<VectorOpcode>;

    // The "Decode & Execute" step: Turn the vector into action
    execute(opcode: VectorOpcode): Promise<Vector>;

    // Memory management
    storeVector(vector: Vector): Promise<void>;
    retrieveVector(query: number[], topK: number): Promise<Vector[]>;
}
