import tracer from "dd-trace";

tracer.init({
  service: "orders-api",
  propagationStyle: ["datadog", "b3"],
  sampleRate: 0.5,
  rateLimit: 100,
  experimental: {
    b3: true
  },
  appsec: {
    enabled: true,
    rules: "appsec-rules.json"
  },
  apmTracingEnabled: false,
  iast: {
    enabled: true,
    requestSampling: 50
  },
  env: {
    DD_PROFILING_CPU_ENABLED: "true",
    DD_RUNTIME_METRICS_RUNTIME_ID_ENABLED: "true",
    DD_TRACE_PROPAGATION_STYLE: "b3"
  }
});

tracer.use("http", {
  allowlist: ["/health"],
  blocklist: [/admin/]
});

tracer.use("redis", {
  allowlist: ["cache"],
  blocklist: ["internal"]
});

const span = tracer.scope().active();
const otherSpan = tracer.scope().active();

span?.addLink({ context: otherSpan!.context(), attributes: { feature: "checkout" } });

process.env.DD_PROFILING_TIMELINE_ENABLED = "true";
process.env["DD_PROFILING_ENDPOINT_COLLECTION_ENABLED"] = "false";
process.env.DD_RUNTIME_METRICS_RUNTIME_ID_ENABLED = "true";
process.env.DD_TRACE_PROPAGATION_STYLE = "b3";
