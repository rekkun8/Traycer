#!/usr/bin/env node

import inquirer from "inquirer";
import { makePlan } from "./planner";
import { scaffold } from "./generator";

async function main() {
  const userInput = process.argv.slice(2).join(" ");
  if (!userInput) {
    console.log("Please provide a project description.");
    console.log("Example: npx planr \"Build a REST API for todos\"");
    process.exit(1);
  }

  console.log("Planning your project...\n");
  const plan = makePlan(userInput);

  plan.forEach((step, i) => console.log(`${i + 1}. ${step}`));

  const { scaffoldChoice } = await inquirer.prompt([
    {
      type: "confirm",
      name: "scaffoldChoice",
      message: "Do you want to scaffold boilerplate code?"
    }
  ]);

  if (scaffoldChoice) {
    await scaffold(plan, userInput);
    console.log("\nProject scaffolded successfully!");
  }
}

main();
