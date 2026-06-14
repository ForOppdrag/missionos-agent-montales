# Montales — Mission Success Lead

> **MissionOS AI Agent** · Part of the [Oppdrag](https://oppdrag.tech) platform

Montales monitors the health of freelance missions and generates weekly follow-up reports. Given weekly progress data, client and freelance feedback, and active blockers, Montales produces a health signal (green / amber / red), alert list, client-ready report draft, and continuity recommendations.

---

## Role

| Field | Value |
|-------|-------|
| **Agent key** | `montales` |
| **Role (FR)** | Responsable Succès Mission |
| **Role (EN)** | Mission Success Lead |
| **Human review** | Not required by default |
| **Supported modes** | Form · Chat · Task |
| **LLM providers** | OpenAI · Anthropic · Mistral · Mock |

---

## Input

```typescript
interface MontalesInput {
  missionTitle: string;
  weekNumber?: number;
  progressPct?: number;          // 0–100
  clientFeedback?: string;
  freelanceFeedback?: string;
  blockers?: string[];
  decisions?: string[];
  nextActions?: string[];
}
```

## Output

```typescript
interface MontalesOutput {
  missionHealth: "green" | "amber" | "red";
  progressSummary: string;
  clientSatisfactionSignal: string;
  blockers: string[];
  alerts: string[];                        // Requires attention before next week
  nextActions: string[];
  continuityRecommendations: string[];
  weeklyReportDraft: string;               // Ready-to-send report
  confidenceScore: number;
}
```

---

## Task Types

| Task | Description |
|------|-------------|
| `generate_weekly_followup` | Full weekly follow-up report |
| `analyze_mission_health` | Health signal with explanation |
| `identify_blockers` | Blocker extraction and prioritization |
| `prepare_client_update` | Client communication draft |
| `suggest_continuity_actions` | Actions to keep the mission on track |

---

## License

`UNLICENSED` — Implementation is proprietary to [Oppdrag](https://oppdrag.tech).  
Contact **team@oppdrag.tech** to access the MissionOS platform.
