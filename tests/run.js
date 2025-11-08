#!/usr/bin/env node

import { exec } from "child_process";
import { writeFileSync, readFileSync, existsSync } from "fs";
import { promisify } from "util";

const execPromise = promisify(exec);

function getCurrentChallengeIndex() {
  try {
    if (existsSync("dsa.config.json")) {
      const config = JSON.parse(readFileSync("dsa.config.json", "utf-8"));
      return config.currentChallengeIndex || 0;
    }
  } catch (error) {
    console.error(
      "Warning: Could not read dsa.config.json, defaulting to index 0"
    );
  }
  return 0;
}

const ALL_TESTS = [
  { file: "01-create-class.test.js", slug: "create-class" },
  { file: "02-enqueue.test.js", slug: "enqueue" },
  { file: "03-dequeue.test.js", slug: "dequeue" },
  { file: "04-front.test.js", slug: "front" },
  { file: "05-size.test.js", slug: "size" },
];

async function runTests() {
  const currentChallengeIndex = getCurrentChallengeIndex();
  const testsToRun = ALL_TESTS.slice(0, currentChallengeIndex + 1);
  const lockedTests = ALL_TESTS.slice(currentChallengeIndex + 1);

  console.log("Running tests for: queue");
  console.log(
    `Current challenge: ${currentChallengeIndex + 1}/${ALL_TESTS.length}`
  );
  console.log("");

  const results = [];
  let passedCount = 0;

  for (const { file, slug } of testsToRun) {
    const extensions = ["", ".ts", ".js"];
    let testFile = null;

    for (const ext of extensions) {
      if (existsSync(`tests/${file}${ext}`)) {
        testFile = `tests/${file}${ext}`;
        break;
      }
    }

    if (!testFile) {
      console.error(`✗ ${slug} (test file not found)`);
      results.push({
        subchallengeId: slug,
        passed: false,
        message: "Test file not found",
      });
      continue;
    }

    try {
      await execPromise(`npx vitest run ${testFile} --run`);
      results.push({ subchallengeId: slug, passed: true });
      passedCount++;
      console.log(`✓ ${slug}`);
    } catch (error) {
      const message = error.stderr || error.stdout || "Test failed";
      results.push({
        subchallengeId: slug,
        passed: false,
        message: message.trim(),
      });
      console.log(`✗ ${slug}`);
    }
  }

  for (const { slug } of lockedTests) {
    results.push({
      subchallengeId: slug,
      passed: false,
      message: "Challenge locked",
    });
  }

  const report = {
    moduleId: "queue",
    summary: `${passedCount}/${testsToRun.length} tests passed (${lockedTests.length} locked)`,
    pass: passedCount === testsToRun.length,
    cases: results,
    currentChallengeIndex: currentChallengeIndex,
  };

  writeFileSync(".dsa-report.json", JSON.stringify(report, null, 2));

  console.log("");
  console.log(`Summary: ${report.summary}`);
  process.exit(report.pass ? 0 : 1);
}

runTests().catch((error) => {
  console.error("Test runner failed:", error);
  process.exit(1);
});
