# Intelligent Driver-Aware Automotive Companion

**Engineering baseline: initial feasibility and MVP definition**

**Assessment date:** 2026-11-29

**Status:** Provisional. No prototype, measured performance, certification, or supplier qualification has been completed.

## 1. One-page executive product definition

The product is a compact, aftermarket automotive device that continuously interprets only the observable state of the driver's face and head and provides proportionate, understandable warnings when indicators of reduced attention are sustained. It optionally provides a constrained, safety-aware voice assistant. Core monitoring and warning behavior must operate locally and must not require a phone or network connection.

The MVP exists to answer four questions:

1. Can a low-cost edge platform acquire and process a usable image across representative vehicle lighting?
2. Can an indicator set provide useful temporal evidence without presenting isolated blinks or head movements as diagnoses?
3. Can the alert policy remain rare, clear, and safe under parked and instrumented tests?
4. Can the system fail to a visibly degraded state instead of falsely appearing ready?

The MVP is not an autonomous or emergency-response system, is not a medical device, and does not determine that a person is asleep or diagnose a medical condition. It cannot steer, accelerate, brake, or control the vehicle. It must never encourage continued driving or substitute conversation for rest.

**Initial users:** Regular commuters and drivers of vehicles that lack a supported built-in monitoring system. **Excluded initial use cases:** Commercial fleets, professional drivers, minors, and regulated vehicle categories until separate legal and deployment analysis is complete.

**Success criterion for PoC entry:** With controlled, representative laboratory and parked-vehicle test fixtures, the device records every camera/model health state, preserves a minimum local monitoring pipeline, and demonstrates repeatable warning-state transitions without unsafe audio or movement of the device. Detection accuracy is not claimed until a preregistered evaluation has completed.

## 2. Recommended MVP scope

| Classification | Item | Rationale |
|---|---|---|
| MVP essential | Local camera acquisition | Required to observe eye and head indicators |
| MVP essential | Face/eye/head-pose inference | Provides the minimum indicator set |
| MVP essential | Temporal evidence fusion | Avoids reacting to isolated blinks or pose changes |
| MVP essential | Monitoring-ready/degraded state | Prevents false confidence when sensing or inference fails |
| MVP essential | Audible warning and acknowledgement | Supplies the core safety feedback loop |
| MVP essential | Camera obstruction/lighting/thermal diagnostics | Detects important failure modes |
| MVP essential | Privacy-default local processing | Raw cabin video is not uploaded or continuously retained |
| MVP optional | Short local voice commands for silence/restart/enable-conversation | Useful, but must not displace safety audio |
| MVP optional | Phone-assisted logs and settings | Retains core operation when phone is absent |
| Later generation | Cloud conversational assistant | Requires mature safety and latency controls |
| Later generation | OBD/CAN or app/vehicle integration | Unsupported interfaces create security and liability risks |
| Research-only | Gaze-based distraction score | Environment and calibration are highly uncertain |
| Research-only | PERCLOS calibration | Requires human-factors data and broad validation |
| Not recommended | Continuous cabin-video upload | Violates privacy-default and creates high security/data burden |
| Not recommended | Medical or sleep diagnosis | Outside scope and likely to create false assurance |

**MVP image:** daytime and nighttime operation with a clear, unobstructed view of the driver; no profile-only promise, no guaranteed use with every helmet, face covering, or optical configuration.

## 3. Requirements baseline

The following baseline is proposed and not approved for production.

| ID | Requirement | Priority | Rationale | Verification | Acceptance |
|---|---|---|---:|---|---|
| SYS-001 | The system shall operate monitoring locally without Internet or phone connectivity. | Essential | Core safety promise | Offline startup test | All local-monitoring states work with both external connections disabled |
| SYS-002 | The system shall expose Powered Off, Starting/Self-test, Monitoring Ready, Monitoring Degraded, Attention Concern, High-priority Warning, Thermal Protection, Fault, Privacy Disabled, and Update states. | Essential | Prevent false-ready presentation | State-transition test | Each state is reachable and all state-specific indicators are logged |
| SYS-003 | The device shall not control steering, throttle, brakes, or vehicle safety systems. | Essential | Product boundary | Interface review and inspection | No actuator or control bus interface exists |
| SAF-001 | The system shall suppress nonessential speech during a high-priority monitoring warning. | Essential | Preserve priority | Audio injection test | Monitoring warning is the highest active output category |
| SAF-002 | The system shall enter Monitoring Degraded when face tracking is unavailable or camera self-test fails. | Essential | Avoid false assurance | Fault-injection test | Ready indication extinguishes within the planned self-test deadline |
| SAF-003 | The system shall never present a concern as certainty of sleep or medical impairment. | Essential | Honesty and human factors | UI/audit review | No sleep/medical assertion appears in UI or speech |
| DMS-001 | The system shall process eye-state, head-pose, and time persistence on a bounded temporal window. | Essential | Core observable indicators | Unit and integration test | Feature timestamps and window bounds are recorded |
| DMS-002 | The system shall not issue a warning for an isolated feature outside a validated temporal policy. | Essential | Reduce nuisance alerts | Replay tests | No warning from isolated synthetic blink/pose events |
| DMS-003 | The device shall indicate when image quality, obstruction, or lighting is not sufficient for monitoring. | Essential | Failure communication | Fixture tests | A degradation message appears for contrast/occlusion faults |
| PWR-001 | The external supply shall be protected against reversed polarity, transients, overcurrent, and thermal fault. | Essential | Automotive robustness | Electrical bench review | Qualified protection circuit passes agreed load-dump and transient tests |
| PWR-002 | Restart shall clear all ready/active states until camera, timing, and model health pass startup checks. | Essential | Avoid stale monitoring | Power-cycle test | No ready state occurs before self-test completion |
| PRI-001 | Raw video shall not be uploaded without affirmative, separately confirmed consent. | Essential | Cabin privacy | Network and privacy audit | Default configuration produces no outbound camera data |
| PRI-002 | The system shall provide a local delete/reset action that removes local images, derived profiles, logs, credentials, and pairing state. | Essential | Resale/privacy | Reset test | Post-reset storage scan finds no personal data or credentials |
| AUD-001 | A warning shall use a distinct, non-conversational audio pattern. | Essential | Immediate comprehension | Human-factors test | No warning is masked by navigation or assistant speech |
| THM-001 | The system shall enter thermal protection before its measured safe operating limit is reached. | Essential | Prevent self-heating hazard | Thermal chamber test | Temperature thresholds are measured and margin is documented |
| VER-001 | Every safety-state transition shall be timestamped, bounded, and replayable in a diagnostic build. | Essential | Verification and debugging | Replay test | All transitions reconstruct identically from recorded inputs |

Numeric timing, detection performance, false-alert bounds, and temperature limits are deliberately not finalized. They are targets to be established only after test-methods and uncertainty analysis exist.

## 4. System architecture

### Alternative A - proof-of-concept Linux edge board

```text
Night/day camera --> CSI/V4L2/MIPI acquisition
                         |
                         v
                preprocessing + face/eye/head
                         |
                         v
                temporal evidence + confidence
                         |
                         v
                alert-state machine --> audio priority
                         |
                         +--> local diagnostic UI/app
                         +--> optional phone/cloud AI boundary

NIR illumination, microphone, speaker, power protection, storage
```

Use: fastest software and model experimentation.

Trade-offs: board cost, automotive temperature, power, supply lifecycle, enclosure heat, and camera compatibility must be supplier-qualified. This is not a production architecture.

### Alternative B - embedded accelerator/SoC module

```text
Automotive-grade camera module
        |
        v
Vision ISP / accelerator module
        |
        v
local DMS service ----> alert state machine
        |                         |
        v                         v
Linux services              speaker/haptic/LED
        |
        v
optional encrypted cloud voice
```

Use: stronger potential for production integration and controlled peripheral validation.

Trade-offs: higher integration effort, BSP/firmware maintenance, module lifecycle, automotive qualification, and development cost. A BSP or hardware module is not evidence of an automotive-safe system.

### Provisional architecture recommendation

Use Alternative A for PoC 1 and PoC 2. The first prototype should use a documented camera and a small Linux compute platform with no cloud dependency. Then evaluate:

1. TI TDA4VM or another automotive vision SoC,
2. NXP i.MX 8M Plus,
3. NVIDIA Orin module,
4. and a purpose-designed NDA-level hardware platform

against production lifecycle, MIPI camera support, ISP, inferencing, power, thermal, and qualification. Do not migrate to a production platform solely for higher TOPS.

### Controlled interface design

The alert engine receives only typed evidence records:

```text
Evidence {
  timestamp_ns,
  track_id,
  sample_quality: unknown | degraded | usable,
  eye_openness: normalized_value | unavailable,
  head_pose: yaw_pitch_roll | unavailable,
  gaze_available: boolean,
  confidence: [0,1],
  feature_window_status
}
```

The voice subsystem may request audio priority or mute itself. It may not write directly to monitoring evidence or alert state. The alert engine owns all safety outputs.

## 5. Preliminary hazard analysis

| Hazard | Cause | Potential effect | Control | Residual work |
|---|---|---|---|---|
| False ready | Camera/ISP/model failure | Driver believes monitoring is active | Independent health monitor; explicit degraded state | Quantify and test health-check coverage |
| False warning | Poor lighting, blur, glasses, isolated blink | Startling or distractive alert | Temporal evidence and low-quality exclusion | Establish false-alert threshold in data study |
| Missed concern | Occlusion, pose, hardware fault | Unsafe reliance | Camera-quality diagnostics and degraded state | Measure sensitivity and coverage envelope |
| Audio conflict | Assistant/navigation masks warning | Warning not heard | Single alert-priority arbiter | Human-factors and audio masking tests |
| Mount detachment/projectile | Weak adhesive/holder/thermal aging | Injury or obstruction | Automotive temperature/vibration qualification | Mount test and failure analysis |
| Windshield obstruction | Incorrect placement | View obstruction | Guided installation and field-of-view check | Vehicle geometry and compliance review |
| Thermal shutdown | Enclosure or vehicle heating | Loss of warning | Conservative thermal derating and shutdown indication | Chamber testing and thermal model |
| Cabin privacy breach | Raw frames, cloud upload, weak storage | Identifiable data exposure | Local-only default, encryption, no continuous storage | Threat model and independent review |
| Update bricking | Failed/unauthorized update | Loss or unstable monitoring | Signed A/B update and rollback | Boot-recovery and rollback testing |
| Electrical damage | Load dump/reverse polarity/transient | Fire, shock, or system fault | Fused and protected input stage | ISO/truck/vehicle OEM transient testing |
| Misuse | Driver relies on warning instead of resting | Continued unsafe driving | Explicit messaging and attention warning sequence | Human-factors review |

The final safety analysis requires HARA/FMEA/FTA by a qualified team and may require ISO 26262 or other work based on intended distribution and claim set. The MVP shall not claim a safety integrity level.

## 6. Verified shortlist of candidate platforms and cameras

### Compute platforms

| Candidate | Verified evidence | Strength | MVP limitation | Status |
|---|---|---|---|---|
| NVIDIA Jetson Orin Nano Super Developer Kit | NVIDIA lists 67 TOPS, 102 GB/s memory bandwidth, and JetPack support. The kit is a development platform, not a production qualification. [NVIDIA platform](https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-orin/nano-super-developer-kit/) [JetPack](https://developer.nvidia.com/embedded/jetpack) | Strong acceleration and software ecosystem | Higher power/thermal area and dev-kit lifecycle | Candidate for PoC 2 |
| Raspberry Pi 5 8 GB | Official Raspberry Pi platform documentation is available. Board and HAT/NPU availability must be supplier-confirmed. [Official Raspberry Pi documentation](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html) | Low-cost, fast software iteration | No automotive qualification and limited production telemetry | Candidate for PoC 1 |
| TI TDA4VM | TI publishes TDA4VM as an automotive vision processor family with product documentation. Use the exact OPN and temperature grade for a quote. [TI product page](https://www.ti.com/product/TDA4VM) | Vision acceleration and automotive-oriented ecosystem | Software, BSP, camera, and package qualification unknown | Candidate for production evaluation |
| NXP i.MX 8M Plus | NXP documents i.MX 8M Plus with an integrated neural processing unit and vision-capable interfaces. [NXP product page](https://www.nxp.com/products/i.MX8MPLUS) | Broad industrial software ecosystem and lower compute | Exact module, ISP, and temperature grade not selected | Candidate for production evaluation |

No platform is recommended as final production hardware. The NVIDIA and Raspberry boards are not evidence of automotive qualification.

### Cameras

| Candidate sensor/module approach | Evidence source | Strength | Unknown/limitation |
|---|---|---|---|
| Raspberry Pi Camera Module 3 | Official accessory page. [Raspberry Pi camera documentation](https://www.raspberrypi.com/documentation/accessories/camera.html) | Fast integration and known Linux support | Rolling shutter and visible-light module suitability require test; use as visible-light MVP only |
| Global-shutter monochrome module based on onsemi AR0144 | Sensor data sheet and module supplier quote required. [onsemi AR0144 family](https://www.onsemi.com/products/sensors/image-sensors/AR0144) | Low rolling-shutter distortion, suitable for synchronized NIR | Exact module, lens, wavelength, ISP support, and AEC behavior unverified |
| Global-shutter 1 MP-class module based on Sony IMX series or equivalent | Module datasheet and carrier-board qualification required | Potential better optical quality and fixed exposure | Exact sensor/module part number is unresolved |

The first PoC should use the Raspberry Pi visible-light camera for software work and a monochrome/global-shutter module for the IR/NIR feasibility fixture only after a supplier confirms lens, sensor, interface, ISP, and spectral response. No IR wavelength or eye-safety result is claimed.

## 7. First-pass BOM

Prices and high-volume yields are intentionally not estimated.

| Part | Provisional selection | Qty | Source/evidence | Cost/lifecycle unknown |
|---|---|---:|---|---|
| PoC compute | Raspberry Pi 5 8 GB | 1 | Official Raspberry Pi availability and documentation | Quote and lifecycle required |
| PoC accelerator if needed | Hailo-8L/M.2 configuration or equivalent | 1 | NPU benchmark and BSP quote required | Power, latency, and support unknown |
| PoC camera | Official Camera Module 3 family | 1 | [Official Raspberry Pi documentation](https://www.raspberrypi.com/documentation/accessories/camera.html) | Exact cable/lens/sensor availability and warranty unknown |
| Driver-camera lens | 60-90 degree FOV, focal length TBD | 1 | Supplier measurement required | FOV, distortion, and cabin geometry unknown |
| NIR sensor module | AR0144 or equivalent monochrome global shutter | 1 | Candidate sensor [onsemi page](https://www.onsemi.com/products/sensors/image-sensors/AR0144); complete module TBD | Sensor, module, ISP, MIPI, and license required |
| NIR illumination | 850/940 nm LED package(s), selected by qualified supplier | 1 set | Eye-safety and IEC/vehicle standards review required | Wavelength, irradiance, and EMI unknown |
| Compute storage | MLC/industrial microSD or SSD/eMMC | 1 | Endurance supplier specification required | Temperature, write endurance, and retention unknown |
| Microphone | Dual-array or matched MEMS pair | 1-2 | Supplier acoustic sample required | SNR, tolerances, porting, and EMI unknown |
| Speaker | Small full-range or transducer | 1 | Supplier SPL/THD data required | Mounting, masking, and cabin SPL unknown |
| Power input | 12 V nominal automotive source | 1 | Vehicle fuse/approved 12 V accessory interface | Load dump, quiescent current, and fuse unknown |
| Protection | Fuse, reverse-polarity protection, TVS, eFuse/DC-DC | 1 set | Qualified automotive parts | Exact OPNs and AEC-Q grades unknown |
| Enclosure | FR/UL-rated polymer or qualified alternative | 1 | Supplier and flammability review required | Material, flame rating, and aging unknown |
| Mount | Removable high-temperature mount | 1 | Vehicle geometry and adhesive qualification | Adhesive, retention, and projectile risk unknown |
| Mechanical fasteners | Vibration-compatible hardware | 1 set | Prototype supplier | Thread, stiffness, and corrosion unknown |

## 8. Staged proof-of-concept plan

### Stage 0 - design lock and measurement plan

- Create camera, enclosure, model, audio, privacy, and thermal test plans.
- Fix sensor frame dimensions, target frame rate, and timestamps.
- Establish a safe rule set for parked tests.
- No public-road testing.

**Exit evidence:** approved test protocols and data schemas.

### Stage 1 - bench sensor feasibility

- Acquire visible and monochrome/NIR camera samples on test fixtures.
- Measure exposure, blur, face tracking, eye-region stability, sunlight, sunglasses, glasses, and low-light states.
- Compare two capture modes only: rolling visible and candidate global/NIR.
- Never estimate accuracy from convenience samples.

**Exit evidence:** record representative failure envelope, measured frame timing, and supplier questions.

### Stage 2 - local monitoring pipeline

- Run face, eye-state, head-pose, and tracking models on Raspberry Pi 5 or equivalent.
- Implement temporal evidence fusion and no-confidence output.
- Benchmark end-to-end acquisition-to-evidence latency and CPU/memory.
- Add camera, model, and watchdog health.

**Exit evidence:** replayable benchmark dataset and complete latency budget.

### Stage 3 - alert and acoustic validation

- Implement only low, medium, and high warning categories.
- Test silent/voice/menu/music/navigation priorities.
- Conduct parked human-factors sessions with the warning team.
- Use short, unambiguous warning language.

**Exit evidence:** warning audit, nuisance-action review, and operator acknowledge behavior.

### Stage 4 - parked vehicle integration

- Mount the fixture in multiple representative vehicles, parked and supervised.
- Test hot cabin, cold startup, dashboard reflection, vibration, sunlight, and nighttime.
- No active driving or use of public roads.
- Verify that the enclosure and mount do not obstruct the windshield or controls.

**Exit evidence:** thermal log, vibration observation, optical field study, and revised mounting rule.

### Stage 5 - closed-course or independent validation

- Only after Stage 4 is stable.
- Conduct under qualified supervision, with a safety vehicle and prerecorded scenarios.
- No unsafe induced drowsiness or public-road testing.
- Use a preregistered protocol and independent review.

**Exit evidence:** measured performance with confidence intervals, false-alert analysis, and documented excluded populations.

## 9. Prioritized unresolved engineering questions

1. **Camera geometry and optical sensor:** Which focal length, field of view, shutter type, wavelength, and mounting position maintain face/eye coverage across representative seating positions?
2. **Lighting and eye capture:** Can the selected camera and NIR illumination produce stable eye-region data under sunlight, night, reflection, glasses, sunglasses, and occlusion?
3. **Eye-safety:** What wavelength and irradiance are required, and what standards/measurements are needed to substantiate eye safety?
4. **Model validation:** Which eye/head indicators are useful in the target population, and what data volume, diversity, labeling, and independent evaluation are defensible?
5. **Alert thresholds:** What temporal evidence and confidence thresholds reduce nuisance alerts while preserving useful warnings, and how are they set with human-factors review?
6. **Production compute:** Which platform provides enough compute at acceptable power/thermal/cost while maintaining the required software and lifecycle support?
7. **Automotive electrical qualification:** What exact vehicle classes and transient standards apply to the removable device, and which protection, fuse, and thermal tests are required?
8. **Mount and cabin placement:** Which positions avoid the required field of view and create acceptable no-obstruction/no-projectile behavior across target vehicles?
9. **Privacy and legal scope:** What personal-data, recording, notification, consent, export, and update obligations apply in target jurisdictions?
10. **Certification and liability:** Which product claims and hardware integration trigger EMC, material, safety, product, or functional-safety obligations?

## Next deliverable sequence

The remaining work should proceed only after PoC 0 and a supplier-confirmed camera/compute shortlist:

1. Stakeholder requirements and detailed use cases.
2. System context, data-flow, and interface contracts.
3. Monitoring signal limitations and PERCLOS evidence review.
4. Alert decision policy and human-factors test plan.
5. Voice and acoustic policy.
6. Software, model, update, logging, and state-machine specifications.
7. Physical, power, thermal, and cybersecurity design.
8. Mobile UX, privacy UX, validation, manufacturing, regulatory, and commercial plan.

## Review-grade engineering controls

- [Requirements and verification traceability](./program/requirements_traceability.csv)
- [Verification and validation plan](./program/verification_validation_plan.csv)
- [Preliminary FMEA](./program/preliminary_fmea.csv)
- [Evidence record JSON Schema](./program/evidence_record.schema.json)
- [Alert state-machine JSON definition](./program/alert_state_machine.json)
- [Stage 0 measurement protocol](./program/stage0_measurement_protocol.md)
