function formatLatency(ms) {
  return `${Math.max(0, ms)}ms`;
}

module.exports = { formatLatency };