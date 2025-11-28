import * as readline from 'readline';
import { StructuredReasoningAgent } from './agent';

const agent = new StructuredReasoningAgent();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Structured Reasoning Agent Initialized.");
console.log("Type your message (or 'exit' to quit):");

const askQuestion = () => {
  rl.question('\n> ', async (answer) => {
    if (answer.toLowerCase() === 'exit') {
      rl.close();
      return;
    }

    try {
      const result = await agent.processInput(answer);

      // Display the structured thoughts
      console.log('\n--- INTERNAL REASONING ---');
      result.thoughts.forEach(block => {
        // Pretty print the JSON
        const key = Object.keys(block)[0];
        console.log(`\n// ${key}`);
        console.log('typescript');
        console.log(JSON.stringify(block, null, 2));
      });
      console.log('--------------------------\n');

      // Display the final response
      console.log('AGENT:', result.response);

    } catch (error) {
      console.error("Error processing input:", error);
    }

    askQuestion();
  });
};

askQuestion();
