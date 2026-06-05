import { createServer } from "node:http";

const port = Number(process.env.PORT ?? 5173);

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>TypeScript npm fixture - Enhance Smoke</title>
    <style>
      :root {
        color: #1f2937;
        background: #f3fbf7;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      body {
        min-height: 100vh;
        margin: 0;
        display: grid;
        place-items: center;
      }
      main {
        width: min(680px, calc(100vw - 48px));
        border: 1px solid #dbe8df;
        border-radius: 8px;
        background: white;
        box-shadow: 0 20px 60px rgba(32, 58, 46, 0.14);
        padding: 32px;
      }
      .eyebrow {
        color: #047857;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0;
        text-transform: uppercase;
      }
      h1 {
        margin: 10px 0 14px;
        font-size: clamp(32px, 6vw, 56px);
        line-height: 1;
      }
      dl {
        display: grid;
        grid-template-columns: max-content 1fr;
        gap: 10px 16px;
        border-top: 1px solid #e5eee8;
        margin: 24px 0 0;
        padding: 20px 0 0;
      }
      dt {
        font-weight: 700;
      }
    </style>
  </head>
  <body>
    <main>
      <div class="eyebrow">Enhance provider smoke</div>
      <h1>TypeScript npm fixture</h1>
      <p>This private disposable branch verifies the TypeScript preset with npm start.</p>
      <dl>
        <dt>Provider</dt>
        <dd>GitHub</dd>
        <dt>Branch</dt>
        <dd>smoke-typescript-npm-start</dd>
      </dl>
    </main>
  </body>
</html>`;

createServer((_request, response) => {
  response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  response.end(html);
}).listen(port, "0.0.0.0", () => {
  process.stdout.write(`TypeScript smoke fixture ready on http://0.0.0.0:${port}\n`);
});
