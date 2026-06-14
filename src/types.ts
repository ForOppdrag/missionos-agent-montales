// ─── Montales — Mission Success Lead ──────────────────────────────────────────
// Part of the MissionOS AI Agent Platform by Oppdrag

export interface MontalesInput {
  missionTitle: string;
  weekNumber?: number;
  /** Mission completion percentage: 0–100 */
  progressPct?: number;
  clientFeedback?: string;
  freelanceFeedback?: string;
  blockers?: string[];
  decisions?: string[];
  nextActions?: string[];
}

export type MissionHealth = "green" | "amber" | "red";

export interface MontalesOutput {
  missionHealth: MissionHealth;
  progressSummary: string;
  clientSatisfactionSignal: string;
  blockers: string[];
  /** Alerts requiring attention before next week */
  alerts: string[];
  nextActions: string[];
  continuityRecommendations: string[];
  /** Ready-to-send weekly report draft */
  weeklyReportDraft: string;
  confidenceScore: number;
}

export interface AgentContext {
  missionId?: string;
  expertId?: string;
  companyId?: string;
  freeTextContext?: string;
  source?: "manual_chat" | "form" | "admin" | "cockpit";
}

export interface AgentResult<T = Record<string, unknown>> {
  success: boolean;
  agentRunId: string;
  output: T;
  requiresHumanReview: boolean;
  error?: string;
}

export const MONTALES_TASK_TYPES = [
  "generate_weekly_followup",
  "analyze_mission_health",
  "identify_blockers",
  "prepare_client_update",
  "suggest_continuity_actions",
] as const;

export type MontalesTaskType = (typeof MONTALES_TASK_TYPES)[number];
