import { Command } from "commander";
import { addPatchCommand } from "./handlers/patch.ts";

export function add(a: number, b: number): number {
  return a + b;
}

if (import.meta.main) {
  const program = new Command();

  program
    .name("apk-debug-patcher")
    .description(
      "CLI tool to patch Android APK manifests: enables debuggable and allowBackup flags for security research and testing."
    )
    .version("0.0.0");

  addPatchCommand(program);

  program.parse();
}
