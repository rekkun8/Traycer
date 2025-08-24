export function makePlan(input: string): string[] {
  if (input.toLowerCase().includes("todo")) {
    return [
      "Initialize Node.js project with Express",
      "Create a Todo model (id, title, completed)",
      "Add route: GET /todos",
      "Add route: POST /todos",
      "Add route: PUT /todos/:id",
      "Add route: DELETE /todos/:id"
    ];
  }

  if (input.toLowerCase().includes("crud")) {
    return [
      "Set up Node.js + Express",
      "Define data model",
      "Implement CREATE route",
      "Implement READ route",
      "Implement UPDATE route",
      "Implement DELETE route"
    ];
  }

  // Fallback generic plan
  return [
    `Analyze request: "${input}"`,
    "Break into modules",
    "Create project skeleton",
    "Implement core logic",
    "Test & run"
  ];
}
