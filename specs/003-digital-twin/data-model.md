# Data Model: Module 2 – The Digital Twin (Gazebo & Unity)

## Entity: Digital Twin Concept

**Description**: The theoretical framework for virtual representations of physical systems in robotics

**Fields/Props**:
- `definition`: string - Definition of digital twin in the context of Physical AI
- `principles`: array - Core principles of digital twin implementation
- `applications`: array - Use cases for digital twins in robotics
- `benefits`: array - Advantages of digital twin approach over physical-only development
- `simulationMapping`: object - How physical properties map to virtual properties

**Validation Rules**:
- Definition must be clear and distinguish from simple simulation (from FR-001)
- Principles must support simulation-first approach (from FR-008)
- Applications must be relevant to Physical AI (from FR-001)

## Entity: Gazebo Simulation Environment

**Description**: Physics-based simulation platform for realistic robot testing

**Fields/Props**:
- `worldConfig`: object - Configuration for physics world parameters
- `robotModels`: array - Supported robot models for simulation
- `physicsProperties`: object - Gravity, friction, collision parameters
- `sensors`: array - Supported sensor types in Gazebo
- `plugins`: array - Available Gazebo plugins for simulation

**Validation Rules**:
- World configuration must enable realistic physics simulation (from FR-002)
- Physics properties must match real-world parameters (from FR-002)
- Sensors must include LiDAR, depth cameras, and IMUs (from FR-004)

## Entity: Unity Visual Environment

**Description**: High-fidelity graphics environment for photorealistic simulation

**Fields/Props**:
- `lightingConfig`: object - Lighting parameters for realistic rendering
- `materials`: array - Material properties for visual fidelity
- `textures`: array - Texture definitions for realistic surfaces
- `cameraSettings`: object - Camera parameters for photorealistic capture
- `renderingPipeline`: string - Rendering pipeline used (e.g., URP, HDRP)

**Validation Rules**:
- Lighting must support photorealistic rendering (from FR-003)
- Textures must enable computer vision training (from FR-003)
- Camera settings must match real-world camera characteristics (from FR-004)

## Entity: Sensor Simulation Models

**Description**: Virtual representations of LiDAR, depth cameras, and IMUs for perception testing

**Fields/Props**:
- `lidarSpec`: object - LiDAR sensor specifications and noise models
- `depthCameraSpec`: object - Depth camera specifications and noise models
- `imuSpec`: object - IMU sensor specifications and noise models
- `sensorData`: object - Format and structure of simulated sensor data
- `calibration`: object - Calibration parameters for simulated sensors

**Validation Rules**:
- LiDAR simulation must match real sensor characteristics (from FR-004)
- Depth camera simulation must be suitable for computer vision (from FR-004)
- IMU simulation must include realistic noise patterns (from FR-004)

## Entity: Simulation Scenarios

**Description**: Practical examples and exercises that demonstrate digital twin applications

**Fields/Props**:
- `scenarioName`: string - Name of the simulation scenario
- `objectives`: array - Learning objectives for the scenario
- `environment`: string - Description of the simulation environment
- `robotConfig`: object - Robot configuration for the scenario
- `sensorSetup`: object - Sensor configuration for the scenario
- `expectedOutcomes`: array - Expected results from the scenario

**Validation Rules**:
- Scenarios must be simulation-first with no hardware requirements (from FR-008)
- Objectives must align with chapter learning objectives (from FR-005)
- Exercises must be reproducible (from FR-006)

## Relationships

- Digital Twin Concept provides theoretical foundation for Gazebo Simulation Environment
- Digital Twin Concept provides theoretical foundation for Unity Visual Environment
- Gazebo Simulation Environment implements Sensor Simulation Models for physics-based simulation
- Unity Visual Environment implements Sensor Simulation Models for visual simulation
- Simulation Scenarios utilize both Gazebo and Unity environments with Sensor Simulation Models