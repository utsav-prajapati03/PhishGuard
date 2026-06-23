export function generateReport(analysis) {
  let score = 0;
  const reasons = [];

  // Exclude internal pages or blank entries
  if (analysis.isInternal) {
    return {
      score: 0,
      status: "SYSTEM",
      className: "safe",
      reasons: ["Internal browser page / dashboard. Exempted from analysis."]
    };
  }

  if (analysis.error) {
    return {
      score: 0,
      status: "UNABLE TO ANALYZE",
      className: "warning",
      reasons: ["Invalid URL structure or scheme."]
    };
  }

  // 1. HTTPS Check (Weight: 25)
  // Note: Ignore localhost port development exceptions, but register it for demo simulation
  if (!analysis.https) {
    // If it is localhost, we flag it educationally
    if (analysis.hostname === "localhost" || analysis.hostname === "127.0.0.1") {
      score += 25;
      reasons.push("Insecure Connection: Page does not use HTTPS. (For local demos, this is typical, but dangerous in production).");
    } else {
      score += 25;
      reasons.push("Website does not use HTTPS encryption. Credentials transmitted here could be intercepted.");
    }
  }

  // 2. IP Address Check (Weight: 30)
  if (analysis.isIp) {
    score += 30;
    reasons.push("URL uses a raw IP address instead of a domain name. Legitimate organizations rarely do this.");
  }

  // 3. Long URL Check (Weight: 15)
  if (analysis.length > 75) {
    score += 15;
    reasons.push(`URL is unusually long (${analysis.length} characters). Phishers hide malicious subdomains in long URLs.`);
  }

  // 4. Subdomains Check (Weight: 20)
  if (analysis.subdomains > 2) {
    score += 20;
    reasons.push(`Too many subdomains detected (${analysis.subdomains}). Phishers use multi-level subdomains to mimic trusted sites.`);
  }

  // 5. Special Character Check (Weight: 15)
  if (analysis.specialChars) {
    score += 15;
    reasons.push("Hostname contains special characters (like hyphens '-' or '@'). Often used in typosquatting to mimic brands.");
  }

  // 6. Suspicious Keyword Check (Weight: 10 per keyword, max 20)
  if (analysis.matchedKeywords && analysis.matchedKeywords.length > 0) {
    const limitKeywords = analysis.matchedKeywords.slice(0, 3);
    const kwWeight = Math.min(analysis.matchedKeywords.length * 10, 20);
    score += kwWeight;
    reasons.push(`Suspicious keyword(s) detected: "${limitKeywords.join('", "')}". Threat actors load pages with banking phrases.`);
  }

  // 7. Demo Phishing Port Check (Weight: 30)
  if (analysis.port === "4000" || analysis.port === "4001" || analysis.port === "4002" || analysis.port === "4003") {
    score += 30;
    reasons.push("Demo Phishing Port: The page runs on Port 4000-4003, which is flagged as the educational phishing simulation environment.");
  }

  // Determine Verdict Status
  let status = "SAFE";
  let className = "safe";

  if (score >= 50) {
    status = "HIGH RISK";
    className = "danger";
  } else if (score >= 25) {
    status = "SUSPICIOUS";
    className = "warning";
  }

  return {
    score: Math.min(score, 100), // Cap at 100
    status,
    className,
    reasons: reasons.length > 0 ? reasons : ["No suspicious characteristics detected. Domain appears structurally sound."]
  };
}
