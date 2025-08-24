import fs from "fs";
import path from "path";
import { execSync } from "child_process";

export async function scaffold(plan: string[], projectName: string) {
  const folder = projectName.replace(/\s+/g, "-").toLowerCase();
  fs.mkdirSync(folder, { recursive: true });

  // package.json
  const pkg = {
    name: folder,
    version: "1.0.0",
    main: "src/index.ts",
    scripts: { start: "ts-node src/index.ts" },
    dependencies: {
      express: "^4.18.2"
    },
    devDependencies: {
      typescript: "^5.0.0",
      "ts-node": "^10.9.0",
      "@types/express": "^4.17.21"
    }
  };
  fs.writeFileSync(path.join(folder, "package.json"), JSON.stringify(pkg, null, 2));

  // tsconfig.json
  const tsconfig = {
    compilerOptions: {
      target: "ES2020",
      module: "CommonJS",
      moduleResolution: "node",
      esModuleInterop: true,
      strict: true,
      skipLibCheck: true,
      forceConsistentCasingInFileNames: true,
      outDir: "dist"
    },
    include: ["src"],
    exclude: ["node_modules"]
  };
  fs.writeFileSync(path.join(folder, "tsconfig.json"), JSON.stringify(tsconfig, null, 2));

  // -----------------------------
  // src/index.ts
  // -----------------------------
  let indexTs = "";

  if (projectName.toLowerCase().includes("todo")) {
    indexTs = `
import express from "express";
const app = express();
app.use(express.json());

let todos: { id: number; title: string; completed: boolean }[] = [];
let nextId = 1;

app.get("/todos", (req, res) => res.json(todos));

app.post("/todos", (req, res) => {
  const todo = { id: nextId++, title: req.body.title, completed: false };
  todos.push(todo);
  res.status(201).json(todo);
});

app.put("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);
  if (!todo) return res.status(404).send("Todo not found");
  todo.title = req.body.title ?? todo.title;
  todo.completed = req.body.completed ?? todo.completed;
  res.json(todo);
});

app.delete("/todos/:id", (req, res) => {
  todos = todos.filter(t => t.id !== parseInt(req.params.id));
  res.status(204).send();
});

app.listen(3000, () => console.log("Todo API running on http://localhost:3000"));
    `;
  } else {
    indexTs = `
import express from "express";
const app = express();
app.use(express.json());

app.get("/", (req, res) => res.send("Hello from ${folder}!"));

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
    `;
  }

  fs.mkdirSync(path.join(folder, "src"), { recursive: true });
  fs.writeFileSync(path.join(folder, "src", "index.ts"), indexTs.trim());

  // Install dependencies
  console.log("\nInstalling dependencies... (this may take a moment)");
  execSync("npm install", { cwd: folder, stdio: "inherit" });

  console.log(`\nProject ready! Next steps:
  cd ${folder}
  npm start
  `);
}
