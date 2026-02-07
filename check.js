const version = process.version;

console.log("Running Node version:", version);

if (!version.startsWith("v20")) {
  throw new Error("❌ Wrong Node version! Expected v18.x");
}

console.log("✅ Correct Node version. App works!");
