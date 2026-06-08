import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { randomInt } from "crypto";

// Constants
const CARD_COUNT = 3000;
const DIGIT_LENGTH = 10;
const JSON_INDENT = 2;
const ENCODING = "utf-8";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Generates a random 10-digit numeric string.
 */
function generateRandomCard() {
  return Array.from({ length: DIGIT_LENGTH }, () => randomInt(0, 10)).join("");
}

/**
 * Generates an array of numeric strings, each exactly DIGIT_LENGTH digits long.
 */
function generateCardArray() {
  return Array.from({ length: CARD_COUNT }, generateRandomCard);
}

/**
 * Main function to generate cards and save to JSON file.
 */
async function main() {
  const outputFilename = "numeric_array.json";
  const outputPath = path.join(__dirname, outputFilename);

  try {
    console.log("Generating card data...");
    const cards = generateCardArray();

    console.log(`Writing ${cards.length} cards to ${outputFilename}...`);
    const jsonString = JSON.stringify(cards, null, JSON_INDENT);
    fs.writeFileSync(outputPath, jsonString, ENCODING);

    console.log(`✓ Success! File saved at: ${outputPath}`);
  } catch (error) {
    console.error("✗ Error generating cards:", error);
    process.exit(1);
  }
}

main();
