# Data Model: The Robotic Nervous System (ROS 2)

## Overview
This document describes the conceptual data models and structures relevant to the ROS 2 module for AI engineers transitioning to robotics. Since this is a documentation module, we focus on the conceptual models rather than database schemas.

## ROS 2 Architecture Models

### Node Model
```
ROS 2 Node
├── Name: String
├── Namespace: String (optional)
├── Parameters: Map<String, Value>
├── Publishers: List<Publisher>
├── Subscribers: List<Subscriber>
├── Services: List<Service>
└── Actions: List<Action>
```

### Topic Model
```
Topic
├── Name: String
├── Type: String (e.g., std_msgs/String, sensor_msgs/Image)
├── Publishers: List<Node>
├── Subscribers: List<Node>
└── QoS (Quality of Service) Profile: QoSProfile
    ├── Reliability: Enum (RELIABLE, BEST_EFFORT)
    ├── Durability: Enum (VOLATILE, TRANSIENT_LOCAL)
    ├── History: Enum (KEEP_LAST, KEEP_ALL)
    └── Depth: Integer
```

### Service Model
```
Service
├── Name: String
├── Type: String (e.g., std_srvs/SetBool, example_interfaces/AddTwoInts)
├── Server: Node
├── Clients: List<Node>
└── Request/Response Interface
    ├── Request: Message
    └── Response: Message
```

### Message Model
```
Message
├── Type: String (e.g., std_msgs/String, geometry_msgs/Twist)
├── Fields: List<Field>
│   ├── Name: String
│   ├── Type: String
│   └── Default Value: Value (optional)
└── Serialization Format: String (typically ROS IDL)
```

## URDF Models

### Robot Model
```
Robot
├── Name: String
├── Links: List<Link>
├── Joints: List<Joint>
├── Materials: List<Material>
├── Transmissions: List<Transmission> (optional)
└── Gazebo Plugins: List<Plugin> (optional)
```

### Link Model
```
Link
├── Name: String
├── Visual: VisualElement (optional)
├── Collision: CollisionElement (optional)
├── Inertial: InertialElement (optional)
└── Properties: Map<String, Value>
```

### Joint Model
```
Joint
├── Name: String
├── Type: Enum (revolute, continuous, prismatic, fixed, floating, planar)
├── Parent: Link
├── Child: Link
├── Origin: Pose (optional)
├── Axis: Vector3 (optional)
├── Limits: JointLimits (optional, for revolute/prismatic)
│   ├── Lower: Float
│   ├── Upper: Float
│   ├── Effort: Float
│   └── Velocity: Float
└── Dynamics: JointDynamics (optional)
    ├── Damping: Float
    └── Friction: Float
```

### Visual/Collision Element Model
```
VisualElement | CollisionElement
├── Origin: Pose (optional)
├── Geometry: Geometry
│   ├── Type: Enum (box, cylinder, sphere, mesh)
│   └── Dimensions: Map<String, Value>
├── Material: Material (for visual only)
└── Properties: Map<String, Value>
```

## Code Example Structure

### Python Node Structure
```
Python ROS 2 Node
├── Class Definition: Node
├── Initialization: __init__(self, node_name)
├── Publishers: List<rclpy.publisher.Publisher>
├── Subscribers: List<rclpy.subscription.Subscription>
├── Services: List<rclpy.service.Service>
├── Callbacks: List<Function>
├── Main Loop: rclpy.spin()
└── Cleanup: destroy_node()
```

### Message Definition Structure
```
.msg File Structure
├── Field Definitions
│   ├── Basic Types (bool, int32, float64, string)
│   ├── Array Types (bool[], int32[], string[])
│   ├── Constant Definitions
│   └── Nested Message Types
└── Package Reference
    ├── Package Name
    └── Message Name
```

## Docusaurus Documentation Structure

### Markdown Document Structure
```
Markdown Document
├── Frontmatter
│   ├── Title: String
│   ├── Description: String
│   └── Learning Objectives: List<String>
├── Content
│   ├── Headers (H1-H6)
│   ├── Code Blocks
│   ├── Diagrams
│   ├── Admonitions
│   └── Lists
└── Exercises/Examples
    ├── Code Examples
    ├── Practice Tasks
    └── Solutions (optional)
```

### Navigation Structure
```
Navigation
├── Sidebar
│   ├── Chapter 1: Introduction to ROS 2
│   │   ├── Overview
│   │   ├── Architecture
│   │   ├── DDS Communication
│   │   └── Embodied Intelligence
│   ├── Chapter 2: Node Integration
│   │   ├── Creating Nodes
│   │   ├── Publishers/Subscribers
│   │   ├── Services
│   │   └── AI Integration
│   └── Chapter 3: URDF Modeling
│       ├── URDF Purpose
│       ├── Links and Joints
│       ├── Kinematic Chains
│       └── Validation
└── Top Navigation
    ├── Home
    ├── ROS 2 Module
    ├── Other Modules
    └── Resources
```

## Key Relationships

### ROS 2 Communication Patterns
- **Publisher-Subscriber**: Asynchronous one-way communication via topics
- **Service-Client**: Synchronous request-response communication
- **Action-Client**: Asynchronous goal-based communication with feedback

### URDF Relationships
- **Robot contains Links**: A robot is composed of multiple links
- **Links connected by Joints**: Joints define how links move relative to each other
- **Links have Visual/Collision**: Defines how links appear and interact physically

### Docusaurus Integration
- **Documentation connects to Code**: Examples link to runnable code
- **Concepts build sequentially**: Each chapter builds on previous concepts
- **Theory connects to Practice**: Concepts are reinforced with examples