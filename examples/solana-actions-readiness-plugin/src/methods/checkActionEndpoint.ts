import { type SolanaAgentKit } from "solana-agent-kit";

type ReadinessResult = {
  ok: boolean;
  endpointUrl: string;
  issues: string[];
  warnings: string[];
  metadata?: Record<string, unknown>;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function checkActionEndpoint(
  _agent: SolanaAgentKit,
  endpointUrl: string
): Promise<Record<string, any>> {
  const issues: string[] = [];
  const warnings: string[] = [];

  let parsed: URL;
  try {
    parsed = new URL(endpointUrl);
  } catch {
    return {
      ok: false,
      endpointUrl,
      issues: ["endpointUrl must be an absolute URL"],
      warnings
    };
  }

  if (!["http:", "https:"].includes(parsed.protocol)) {
    issues.push("endpointUrl must use http or https");
  }

  const response = await fetch(parsed.toString(), {
    method: "GET",
    headers: {
      accept: "application/json"
    }
  });

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    warnings.push("GET response does not advertise application/json");
  }

  let metadata: unknown;
  try {
    metadata = await response.json();
  } catch {
    return {
      ok: false,
      endpointUrl: parsed.toString(),
      issues: [...issues, "GET response is not valid JSON"],
      warnings
    };
  }

  if (!response.ok) {
    issues.push(`GET response returned HTTP ${response.status}`);
  }

  if (!isRecord(metadata)) {
    issues.push("metadata response must be a JSON object");
  } else {
    for (const field of ["title", "icon", "description", "label"]) {
      if (typeof metadata[field] !== "string" || metadata[field] === "") {
        warnings.push(`metadata.${field} is missing or empty`);
      }
    }

    if ("links" in metadata && !isRecord(metadata.links)) {
      warnings.push("metadata.links should be an object when present");
    }
  }

  const result: ReadinessResult = {
    ok: issues.length === 0,
    endpointUrl: parsed.toString(),
    issues,
    warnings,
    metadata: isRecord(metadata) ? metadata : undefined
  };
  return result;
}
