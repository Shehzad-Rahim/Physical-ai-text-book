# Research: Module 2 – The Digital Twin (Gazebo & Unity)

## Decision: Docusaurus Documentation Structure for Multi-Chapter Module
**Rationale**: Following Docusaurus best practices, the module will be organized as a subdirectory under `docs/` with an index file and individual chapter files. This structure allows for proper navigation via sidebars while maintaining clear organization. The module will be added as `frontend-book/docs/digital-twin/` with individual chapter files following the naming pattern `chapter-{n}-{topic}.md`.

**Alternatives considered**:
- Single comprehensive document - rejected because it would be too long and difficult to navigate
- Separate top-level sections - rejected because grouping under a single module is more organized
- Different directory naming - rejected because `digital-twin` clearly indicates the module's purpose

## Decision: Gazebo Simulation Documentation Approach
**Rationale**: Documentation will focus on the open-source Gazebo Classic and Ignition Gazebo (now called Garden) simulation environments, emphasizing physics simulation concepts and practical examples. The approach will cover installation, basic world creation, robot spawning, and physics parameter configuration. This aligns with the simulation-first requirement and avoids hardware dependencies.

**Alternatives considered**:
- Focusing only on Gazebo Classic - rejected because Ignition Gazebo is the future direction
- Including hardware-specific examples - rejected because it violates the simulation-first constraint
- Advanced plugin development - rejected because basic simulation is sufficient for learning objectives

## Decision: Unity Simulation Documentation Approach
**Rationale**: Documentation will focus on Unity's open-source capabilities and the Unity Robotics package for creating high-fidelity simulation environments. The approach will emphasize visual fidelity, lighting, and sensor simulation within Unity, while avoiding proprietary or paid asset dependencies to maintain the simulation-first, no-hardware-required approach.

**Alternatives considered**:
- Focusing on Unity Pro features - rejected because it would require paid licenses
- Including NVIDIA Isaac Unity tools - rejected because the specification explicitly excludes Isaac content
- Advanced C# programming for Unity - rejected because focus is on environment creation, not complex scripting

## Decision: Sensor Simulation Documentation Focus
**Rationale**: Documentation will cover the simulation of LiDAR, depth cameras, and IMUs using both Gazebo and Unity approaches. For Gazebo, this includes the libgazebo_ros_laser plugin and depth camera plugins. For Unity, this includes the Perception package for generating synthetic data. The focus will be on creating realistic sensor outputs suitable for perception algorithm development.

**Alternatives considered**:
- Including other sensor types (GPS, magnetometers) - rejected because the specification specifically mentions only LiDAR, depth cameras, and IMUs
- Hardware-specific sensor models - rejected because of simulation-first constraint
- Advanced sensor fusion - rejected because basic sensor simulation meets the learning objectives

## Decision: Learning Objectives and Exercise Structure
**Rationale**: Each chapter will begin with clear learning objectives and include practical exercises that can be completed entirely in simulation. Exercises will focus on hands-on application of concepts rather than theoretical understanding, following the pedagogical principle that simulation-first learning allows for rapid iteration and experimentation without hardware constraints.

**Alternatives considered**:
- Theory-heavy approach - rejected because practical exercises better meet learning objectives
- Hardware-dependent exercises - rejected because it violates the simulation-first constraint
- Complex multi-step projects - rejected because simple, focused exercises are more effective for learning individual concepts