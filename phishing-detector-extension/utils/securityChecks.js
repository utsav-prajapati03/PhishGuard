export const suspiciousKeywords = [
  "login",
  "verify",
  "secure",
  "update",
  "account",
  "signin",
  "wallet",
  "otp",
  "banking",
  "credential",
  "password",
  "phish",
  "simulate",
  "warning",
  "fake"
];

export function hasHttps(url) {
  return url.startsWith("https://");
}

export function urlLength(url) {
  return url.length;
}

export function countSubdomains(hostname) {
  // e.g. "localhost" has 1 part -> subdomain count = 0
  // e.g. "example.com" has 2 parts -> subdomain count = 0
  // e.g. "sub.example.com" has 3 parts -> subdomain count = 1
  // e.g. "very.suspicious.sub.example.com" has 5 parts -> subdomain count = 3
  const parts = hostname.split(".");
  if (parts.length <= 2) return 0;
  
  // Check if it looks like an IP address, in which case parts don't mean subdomains
  if (isIpAddress(hostname)) return 0;
  
  return parts.length - 2;
}

export function containsKeyword(url) {
  const urlLower = url.toLowerCase();
  return suspiciousKeywords.filter(keyword => urlLower.includes(keyword));
}

export function isIpAddress(hostname) {
  // Simple regex for IPv4
  const ipv4Pattern = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
  return ipv4Pattern.test(hostname);
}

export function hasSpecialCharacters(hostname) {
  // Check for suspicious characters in hostname, e.g., '-' (typosquatting) or '@'
  // Ignore dots and ports (ports are in URL, but parsed hostname usually doesn't have it)
  return hostname.includes("-") || hostname.includes("@");
}
