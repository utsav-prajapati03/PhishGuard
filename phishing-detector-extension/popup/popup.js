import { analyzeUrl } from "../utils/urlAnalyzer.js";
import { generateReport } from "../utils/reportGenerator.js";

// Animation utility for progress ring
function updateProgressRing(score, status) {
  const ring = document.getElementById("progressRing");
  if (!ring) return;

  const radius = ring.r.baseVal.value;
  const circumference = 2 * Math.PI * radius; // 251.2 approx

  // Calculate offset
  const offset = circumference - (score / 100) * circumference;
  ring.style.strokeDashoffset = offset;

  // Set colors dynamically based on safety status
  if (status === "SAFE" || status === "SYSTEM") {
    ring.style.stroke = "#22c55e"; // Vibrant Green
  } else if (status === "SUSPICIOUS") {
    ring.style.stroke = "#f59e0b"; // Vibrant Amber
  } else {
    ring.style.stroke = "#ef4444"; // Crimson Red
  }
}

// Map status to advice tips
function getAdvice(status) {
  switch (status) {
    case "SAFE":
      return "This URL appears structurally safe. However, always verify that the branding matches the official website before inputting credentials.";
    case "SUSPICIOUS":
      return "Caution: This webpage triggers warning rules. Double check the address bar spelling, look out for generic branding, and never share OTPs.";
    case "HIGH RISK":
      return "Action Needed: Highly suspicious domain characteristics found! We strongly recommend leaving this page. Do not enter any passwords or private data.";
    case "SYSTEM":
      return "This is a browser system page. Analysis is not required for official system configurations.";
    default:
      return "Always verify website authenticity, look for HTTPS icons, and check characters in the domain before submitting inputs.";
  }
}

// Fetch active tab
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  if (!tabs || tabs.length === 0) {
    document.getElementById("url").textContent = "Unable to read page.";
    return;
  }

  const currentTab = tabs[0];
  const url = currentTab.url;

  // Run heuristics
  const analysis = analyzeUrl(url);
  const report = generateReport(analysis);

  // 1. Set URL & SSL status text
  const urlElement = document.getElementById("url");
  urlElement.textContent = url || "about:blank";
  urlElement.title = url || "";

  const sslElement = document.getElementById("https");
  if (analysis.isInternal) {
    sslElement.textContent = "Exempt";
    sslElement.className = "yes";
  } else {
    sslElement.textContent = analysis.https ? "SECURE (HTTPS)" : "INSECURE (HTTP)";
    sslElement.className = analysis.https ? "yes" : "no";
  }

  // 2. Set Risk Score
  document.getElementById("score").textContent = report.score;
  updateProgressRing(report.score, report.status);

  // 3. Set Status Verdict Badge
  const statusElement = document.getElementById("status");
  statusElement.textContent = report.status;
  statusElement.className = `verdict-badge ${report.className}`;

  // 4. Glow the Entire Card based on verdict state
  const cardElement = document.getElementById("riskCard");
  if (cardElement) {
    cardElement.className = `risk-card state-${report.className}`;
  }

  // 5. Populate Diagnostics reasons log list
  const reasonsList = document.getElementById("reasons");
  reasonsList.innerHTML = ""; // Clear loader message

  report.reasons.forEach((reason) => {
    const li = document.createElement("li");
    li.textContent = reason;

    // Apply specific diagnostic color classes
    if (report.status === "SAFE") {
      li.className = "safe-item";
    } else if (report.status === "SUSPICIOUS") {
      // Differentiate HTTPS warnings vs keywords warnings inside suspicious state
      if (reason.toLowerCase().includes("insecure") || reason.toLowerCase().includes("https")) {
        li.className = "warn-item";
      } else {
        li.className = "warn-item";
      }
    } else {
      // Danger/High-risk state
      if (reason.toLowerCase().includes("ip address") || reason.toLowerCase().includes("subdomains") || reason.toLowerCase().includes("https")) {
        li.className = "danger-item";
      } else {
        li.className = "warn-item";
      }
    }

    reasonsList.appendChild(li);
  });

  // 6. Set Advice summary text
  document.getElementById("eduAdvice").textContent = getAdvice(report.status);
});
