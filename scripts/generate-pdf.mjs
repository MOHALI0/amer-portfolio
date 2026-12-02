/**
 * Export the Next.js `/print` route to a high-resolution A4 Landscape PDF (`Amer_Saleh_Al_Sedran_Portfolio.pdf`)
 * at both the workspace root and `public/Amer_Saleh_Al_Sedran_Portfolio.pdf`, using installed Chrome via puppeteer-core.
 */

import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import puppeteer from "puppeteer-core";

const ROOT = process.cwd();
const OUT_ROOT_PDF = path.join(ROOT, "Amer_Saleh_Al_Sedran_Portfolio.pdf");
const OUT_PUBLIC_PDF = path.join(ROOT, "public", "Amer_Saleh_Al_Sedran_Portfolio.pdf");
const PORT = 3199;

function findChromeExecutable() {
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error("No Chrome or Edge executable found for headless PDF rendering.");
}

async function waitForServer(url, timeoutMs = 45000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for server at ${url}`);
}

async function main() {
  const executablePath = findChromeExecutable();
  console.log(`Using browser: ${executablePath}`);

  // Start production Next.js server (`next start`) on dedicated port
  const server = spawn("cmd.exe", ["/c", "npx", "next", "start", "-p", String(PORT)], {
    cwd: ROOT,
    stdio: "pipe",
  });

  let serverLogs = "";
  server.stdout.on("data", (d) => {
    serverLogs += d.toString();
  });
  server.stderr.on("data", (d) => {
    serverLogs += d.toString();
  });

  try {
    const targetUrl = `http://127.0.0.1:${PORT}/print`;
    console.log(`Waiting for Next.js server at ${targetUrl}...`);
    await waitForServer(targetUrl);

    const browser = await puppeteer.launch({
      executablePath,
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    try {
      const page = await browser.newPage();
      await page.setViewport({ width: 1400, height: 1000, deviceScaleFactor: 2 });
      await page.goto(targetUrl, { waitUntil: "networkidle0", timeout: 60000 });

      // Ensure fonts and all images have fully decoded
      await page.evaluate(async () => {
        await document.fonts.ready;
        const imgs = Array.from(document.querySelectorAll("img"));
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((res) => {
                  img.addEventListener("load", res, { once: true });
                  img.addEventListener("error", res, { once: true });
                })
          )
        );
      });

      await page.pdf({
        path: OUT_ROOT_PDF,
        width: "297mm",
        height: "210mm",
        printBackground: true,
        preferCSSPageSize: true,
        margin: { top: "0mm", right: "0mm", bottom: "0mm", left: "0mm" },
      });

      fs.copyFileSync(OUT_ROOT_PDF, OUT_PUBLIC_PDF);
      const stats = fs.statSync(OUT_ROOT_PDF);
      console.log(
        `PDF generated successfully: ${OUT_ROOT_PDF} (${(stats.size / (1024 * 1024)).toFixed(2)} MB)`
      );
      console.log(`Mirrored for web download: ${OUT_PUBLIC_PDF}`);
    } finally {
      await browser.close();
    }
  } catch (err) {
    console.error("Server logs:\n", serverLogs);
    throw err;
  } finally {
    // Kill process tree cleanly on Windows
    spawn("taskkill", ["/pid", String(server.pid), "/f", "/t"]);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
