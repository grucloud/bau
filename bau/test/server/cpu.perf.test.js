import { describe } from "vitest";
import { runCpuTests } from "./cpu.perf-suite.js";

describe("Ordinary rows", () => runCpuTests());
