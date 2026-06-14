import type { MontalesInput, MontalesOutput, AgentContext, AgentResult, MontalesTaskType } from "./types";

export type { MontalesInput, MontalesOutput, AgentContext, AgentResult, MontalesTaskType };
export { MONTALES_TASK_TYPES } from "./types";

/**
 * Montales — Mission Success Lead
 *
 * Monitors freelance mission health and generates weekly follow-up reports.
 * Detects blockers, alerts, and continuity risks. Produces client-ready
 * weekly summaries and tracks mission health (green / amber / red).
 *
 * Supports form mode, chat mode, and manual task mode.
 * Does not require human review by default.
 *
 * Licensed implementation — available via the MissionOS platform.
 * Contact: team@oppdrag.tech | https://oppdrag.tech/missionos
 */
export async function runMontalesAgent(
  _input: MontalesInput,
  _context?: AgentContext,
  _userId?: string
): Promise<AgentResult<MontalesOutput>> {
  throw new Error(
    "Montales requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}

export async function runMontalesChat(params: {
  message: string;
  conversationId?: string;
  context?: AgentContext;
  userId?: string;
}): Promise<{ conversationId: string; reply: string; requiresHumanReview: boolean }> {
  void params;
  throw new Error(
    "Montales chat mode requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}

export async function runMontalesTask(params: {
  taskType: MontalesTaskType;
  instruction: string;
  input: MontalesInput;
  context?: AgentContext;
  userId?: string;
}): Promise<AgentResult<MontalesOutput>> {
  void params;
  throw new Error(
    "Montales task mode requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}
