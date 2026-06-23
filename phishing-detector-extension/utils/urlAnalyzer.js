import {
  hasHttps,
  urlLength,
  countSubdomains,
  containsKeyword,
  isIpAddress,
  hasSpecialCharacters
} from "./securityChecks.js";

export function analyzeUrl(url) {
  if (!url) {
    return {
      url: "",
      hostname: "unknown",
      https: false,
      length: 0,
      subdomains: 0,
      isIp: false,
      specialChars: false,
      matchedKeywords: [],
      error: true
    };
  }

  try {
    const parsed = new URL(url);
    
    // Ignore internal pages like chrome://, about:blank, etc.
    if (parsed.protocol === "chrome:" || parsed.protocol === "chrome-extension:" || parsed.protocol === "about:") {
      return {
        url,
        hostname: parsed.hostname || parsed.protocol,
        https: true, // Mark browser internal pages as secure/exempted
        length: urlLength(url),
        subdomains: 0,
        isIp: false,
        specialChars: false,
        matchedKeywords: [],
        isInternal: true
      };
    }

    return {
      url,
      hostname: parsed.hostname,
      protocol: parsed.protocol,
      port: parsed.port,
      https: hasHttps(url),
      length: urlLength(url),
      subdomains: countSubdomains(parsed.hostname),
      isIp: isIpAddress(parsed.hostname),
      specialChars: hasSpecialCharacters(parsed.hostname),
      matchedKeywords: containsKeyword(url),
      isInternal: false
    };
  } catch (err) {
    console.error("URL Parsing failed:", err);
    return {
      url,
      hostname: "invalid-url",
      https: false,
      length: urlLength(url),
      subdomains: 0,
      isIp: false,
      specialChars: false,
      matchedKeywords: [],
      error: true
    };
  }
}
