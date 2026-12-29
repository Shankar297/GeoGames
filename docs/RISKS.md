# Project Risk Management Register

| ID | Risk Description | Severity | Likelihood | Mitigation Strategy |
|---|---|---|---|---|
| **R-001** | Geospatial dataset licensing ambiguities | High | Low | Exclusively rely on verified Public Domain (Natural Earth), CC0, and ODbL sources with automated license audit checks. |
| **R-002** | Large GeoJSON payload size degrading mobile performance | High | Medium | Convert raw GeoJSON to simplified TopoJSON, split datasets regionally, and lazy-load geometry per game. |
| **R-003** | Touch target precision on small mobile viewports (e.g. micro-states) | Medium | High | Implement automatic zoom-in boxes, callout pins, and tap tolerance buffers for tiny islands and micro-states. |
| **R-004** | Discrepancies in country/territory sovereignty naming across languages | Medium | Medium | Follow UN Geospatial / ISO 3166 standards with localized alias support for multilingual accuracy. |
| **R-005** | Rate-limiting or anti-crawling blocks during reconnaissance | Low | Low | Respect `robots.txt`, implement exponential backoff, reasonable concurrency, and polite request headers. |
