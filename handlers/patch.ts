import type { Command } from "commander";
import * as path from "@std/path";
import { $ } from "zx";

export function addPatchCommand(program: Command) {
  program
    .command("patch")
    .description("patch command")
    .option("<apk>", "path to apk")
    .option("-d, --docker", "patching apk inside docker container (recommeded)")
    .option("-i, --interactive", "interactive CLI with beautiful UI")
    .action((apk, { docker = false, interactive = false }) => {
      console.log({ apk, docker, interactive });
    });
}

interface PatchArguments {
  /**
   * File URL, Absolute/Relative path
   */
  apk: string;
  docker?: boolean;
}

function resolvePath(myPath: string) {
  if (myPath.startsWith("file:/")) {
    return path.fromFileUrl(myPath);
  } else {
    return path.resolve(myPath);
  }
}

function isFileExist() {}

export function patch({ apk, docker = false }: PatchArguments) {
  const apkPath = resolvePath(apk);
}
