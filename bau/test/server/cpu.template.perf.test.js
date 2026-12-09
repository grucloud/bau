import { describe } from "vitest";
import templateFactory from "../../template.js";
import { runCpuTests } from "./cpu.perf-suite.js";

describe("Template rows", () => runCpuTests(templateFactory));
