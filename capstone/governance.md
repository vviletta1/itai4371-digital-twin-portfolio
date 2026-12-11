# Responsible AI and security note

1. Data subjects and human exposure
Drivers, receiving staff and nearby pedestrians share this space. A truck ID linked to a shift can identify
a worker indirectly. The proposed dashboard uses counts by shift. Keep driver names, video and
individual productivity rankings out of it. Explain the pilot to staff and offer a way to report errors without
a supervisor present.
2. Telemetry ingestion profile
The current simulation creates its own arrivals. A proposed physical pilot would record one scanner
event per pallet crossing and one equipment-availability update per state change, plus a heartbeat
every 30 seconds. Send equipment ID, event ID and timestamp through an authenticated, encrypted
connection to a read-only gateway.
3. Information leakage and retention
Repeated routes can reveal break patterns, and shipment counts can expose busy periods. Restrict
raw events to operations staff investigating discrepancies. For the pilot, propose deleting raw records
after seven days and keeping only shift totals for 90 days. The district or site owner would review those
periods with workers before deployment.
4. Threat and detection
A duplicated arrival could make the system report a backlog and prompt an unnecessary dispatch.
Check unique event IDs, sequence and time. Flag missing heartbeats after two intervals. Compare
arrivals minus completions with current inventory and put unexplained differences into review.
5. Safeguards and accountability
On stale or inconsistent data, display the last verified time and suspend staffing recommendations. The
shift lead checks the dock manually. The model has no authority to move a vehicle. Log who corrected
the count and why, and allow workers to challenge a misleading report. The controls here are proposed
for a pilot. The screenshots demonstrate simulated pallet traffic only.
