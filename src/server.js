import { createServer } from "node:http";

const port = Number(process.env.PORT ?? 5173);

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>JavaScript npm fixture - Enhance Smoke</title>
    <style>
      :root {
        color: #1f2937;
        background: #f7f8fb;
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
        border: 1px solid #dfe5ee;
        border-radius: 8px;
        background: white;
        box-shadow: 0 20px 60px rgba(36, 50, 78, 0.14);
        padding: 32px;
      }
      .eyebrow {
        color: #2563eb;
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
        border-top: 1px solid #e6ebf2;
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
      <h1>JavaScript npm fixture</h1>
      <p>This private disposable branch verifies the JavaScript preset with npm start.</p>
      <dl>
        <dt>Provider</dt>
        <dd>GitHub</dd>
        <dt>Branch</dt>
        <dd>smoke-javascript-npm-start</dd>
      </dl>
    </main>
  </body>
</html>`;

createServer((_request, response) => {
  response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  response.end(html);
}).listen(port, "0.0.0.0", () => {
  process.stdout.write(`JavaScript smoke fixture ready on http://0.0.0.0:${port}\n`);
});
