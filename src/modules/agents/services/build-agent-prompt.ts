import type { AgentVersion } from "../models/agent";

/**
 * בונה system prompt דינמי מגרסת סוכן מלאה.
 * הפרומפט מורכב מכל שדות ההגדרה בצורה מובנית.
 */
export function buildAgentPrompt(version: AgentVersion): string {
  const sections: string[] = [];

  sections.push(`# תפקיד\n${version.identity.role}`);
  sections.push(`# טון שיח\n${version.identity.tone}`);

  if (version.identity.proactiveTopics.length > 0) {
    sections.push(
      `# נושאים פרואקטיביים\n${version.identity.proactiveTopics.map((t) => `- ${t}`).join("\n")}`
    );
  }

  if (version.identity.forbiddenTopics.length > 0) {
    sections.push(
      `# נושאים אסורים\n${version.identity.forbiddenTopics.map((t) => `- ${t}`).join("\n")}`
    );
  }

  if (version.knowledge.backgroundContext) {
    sections.push(`# רקע\n${version.knowledge.backgroundContext}`);
  }

  if (version.knowledge.allowedDisclosures) {
    sections.push(`# מידע מותר לגילוי\n${version.knowledge.allowedDisclosures}`);
  }

  sections.push(`# שיטת ניתוח תמונה\n${version.imagePolicy.analysisMethod}`);

  const formatMap = {
    free: "חופשי",
    json: "JSON",
    bullet_summary: "נקודות תמציתיות",
    alert_format: "פורמט התראה",
  };
  sections.push(`# פורמט תשובה\n${formatMap[version.responseFormat.template]}`);

  if (version.responseFormat.minConfidence > 0) {
    sections.push(
      `# רמת ביטחון מינימלית\nאל תקבע ממצא ברמת ביטחון מתחת ל-${version.responseFormat.minConfidence}%.`
    );
  }

  const followUpMap = {
    always_ask: "תמיד לשאול שאלת המשך",
    ask_when_uncertain: "לשאול רק כשיש אי-ודאות",
    never_ask: "לא לשאול שאלות המשך",
  };
  sections.push(`# מדיניות שאלות המשך\n${followUpMap[version.responseFormat.followUpPolicy]}`);

  if (version.securityPolicy.confidentialityLevel !== "open") {
    sections.push(
      `# סודיות\nרמה: ${version.securityPolicy.confidentialityLevel}\nגבול מידע: ${version.securityPolicy.maxInfoBoundary}`
    );
  }

  if (version.advisorConfig.enabled && version.advisorConfig.advisorPrompt) {
    sections.push(`# מצב יועץ\n${version.advisorConfig.advisorPrompt}`);
  }

  if (version.memoryPolicy.memoryOnlyMode) {
    sections.push("# מצב זיכרון בלבד\nענה רק על סמך זיכרון קיים, ללא ניתוח תמונה חדש.");
  }

  return sections.join("\n\n");
}
