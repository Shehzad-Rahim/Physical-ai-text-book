# API and Interface Contracts: The Robotic Nervous System (ROS 2)

## Overview
This document defines the interface contracts and agreements for the ROS 2 module. Since this is a documentation module, the "contracts" refer to the educational interfaces, content standards, and expected behaviors that learners will encounter when working with ROS 2 concepts.

## ROS 2 Client Library Contracts (rclpy)

### Node Interface Contract
```
class Node:
    def __init__(self, node_name: str, namespace: str = None):
        """Initialize a ROS 2 node with the given name and optional namespace."""

    def create_publisher(self, msg_type: Type, topic: str, qos_profile: QoSProfile) -> Publisher:
        """Create and return a publisher for the specified message type and topic."""

    def create_subscription(self, msg_type: Type, topic: str, callback: Callable, qos_profile: QoSProfile) -> Subscription:
        """Create and return a subscription that calls the callback when messages arrive."""

    def create_service(self, srv_type: Type, srv_name: str, callback: Callable) -> Service:
        """Create and return a service that calls the callback when requests arrive."""

    def create_client(self, srv_type: Type, srv_name: str) -> Client:
        """Create and return a client for the specified service."""
```

### Publisher Interface Contract
```
class Publisher:
    def publish(self, msg: Message) -> None:
        """Publish a message to the topic."""

    def get_topic_name(self) -> str:
        """Get the topic name of this publisher."""
```

### Subscription Interface Contract
```
class Subscription:
    def get_topic_name(self) -> str:
        """Get the topic name of this subscription."""
```

### Service Interface Contract
```
class Service:
    def get_service_name(self) -> str:
        """Get the service name."""
```

### Client Interface Contract
```
class Client:
    def call(self, request: ServiceRequest) -> ServiceResponse:
        """Synchronously call the service."""

    def call_async(self, request: ServiceRequest) -> Future:
        """Asynchronously call the service."""

    def wait_for_service(self, timeout_sec: float = None) -> bool:
        """Wait for the service to become available."""
```

## Message Type Contracts

### Standard Message Types

#### std_msgs/String
```
Fields:
- data: string

Purpose: Simple string message for general text communication
```

#### std_msgs/Int32, Float64, Bool
```
Fields:
- data: int32, float64, bool respectively

Purpose: Basic numeric and boolean communication
```

#### geometry_msgs/Twist
```
Fields:
- linear: Vector3 (x, y, z velocities)
- angular: Vector3 (x, y, z angular velocities)

Purpose: Robot motion commands (linear and angular velocities)
```

#### sensor_msgs/JointState
```
Fields:
- name: string[] (joint names)
- position: float64[] (joint positions)
- velocity: float64[] (joint velocities)
- effort: float64[] (joint efforts)

Purpose: Robot joint state information
```

## Quality of Service (QoS) Profiles

### Reliability Contract
```
Reliability Policy:
- RELIABLE: All messages are delivered (with retries)
- BEST_EFFORT: Messages may be dropped (no retries)
```

### Durability Contract
```
Durability Policy:
- VOLATILE: No message persistence across node restarts
- TRANSIENT_LOCAL: Messages persisted for late-joining subscribers
```

### History Contract
```
History Policy:
- KEEP_LAST: Store n most recent messages
- KEEP_ALL: Store all messages (limited by resource constraints)
```

## URDF Schema Contracts

### Robot Root Element
```
<robot name="robot_name" version="1.0">
    Required attributes:
    - name: Unique identifier for the robot

    Child elements (in any order):
    - <link> (at least one)
    - <joint> (if multiple links exist)
    - <material> (optional)
    - <transmission> (optional)
    - <gazebo> (optional)
</robot>
```

### Link Element Contract
```
<link name="link_name">
    Required attributes:
    - name: Unique identifier within the robot

    Child elements (all optional):
    - <visual> (for visualization)
    - <collision> (for collision detection)
    - <inertial> (for physics simulation)
</link>
```

### Joint Element Contract
```
<joint name="joint_name" type="joint_type">
    Required attributes:
    - name: Unique identifier within the robot
    - type: revolute, continuous, prismatic, fixed, floating, or planar

    Child elements:
    - <parent link="parent_link_name"> (required)
    - <child link="child_link_name"> (required)
    - <origin xyz="x y z" rpy="roll pitch yaw"> (optional)
    - <axis xyz="x y z"> (required for revolute/prismatic)
    - <limit lower="min" upper="max" effort="max_effort" velocity="max_vel"> (for revolute/prismatic)
</joint>
```

## Educational Content Contracts

### Learning Objective Contract
Each chapter must include:
```
Learning Objectives Section:
- 3-5 specific, measurable objectives
- Written in action-oriented language
- Aligned with success criteria from specification
- Clear connection to practical application
```

### Code Example Contract
Each code example must:
```
Code Example Standards:
- Complete, runnable code that produces expected output
- Clear comments explaining key concepts
- Proper error handling where appropriate
- Links to relevant ROS 2 documentation
- Explanation of expected behavior
```

### Diagram Contract
Each diagram must:
```
Diagram Standards:
- Clear, labeled visualization of concepts
- Consistent style and color scheme
- Appropriate level of detail for audience
- Alternative text for accessibility
- Connection to written content
```

## Docusaurus Documentation Contracts

### Markdown File Contract
Each documentation file must:
```
Markdown Standards:
- YAML frontmatter with title, description
- Clear heading hierarchy (H1 for main, H2-H4 for sections)
- Properly formatted code blocks with language specification
- Admonitions for important notes, warnings, tips
- Internal links to related content
- External links to official ROS 2 documentation
```

### Navigation Contract
```
Navigation Standards:
- Consistent sidebar organization
- Logical progression from basic to advanced concepts
- Cross-links between related topics
- Clear breadcrumbs for orientation
- Search functionality integration
```

## Content Validation Contracts

### Accuracy Contract
All content must:
```
Accuracy Requirements:
- Based on official ROS 2 documentation
- Verified against current ROS 2 version (Humble Hawksbill)
- Include version-specific information where relevant
- Reference authoritative sources
- Include practical examples that work in simulation
```

### Reproducibility Contract
All examples must:
```
Reproducibility Standards:
- Run without modification in appropriate environment
- Include expected output or behavior
- Specify required dependencies
- Provide troubleshooting guidance
- Include complete code listings
```

## Interface Compatibility Contracts

### Version Compatibility
```
ROS 2 Version: Humble Hawksbill (LTS)
- Python client library: rclpy
- Minimum supported Python version: 3.8
- Compatible with Ubuntu 22.04 (recommended)
```

### Integration Points
```
Integration Contracts:
- Python AI agents can connect to ROS 2 nodes
- Message types compatible with common AI frameworks
- Services callable from external applications
- Topics subscribable by multiple consumers
```

## Error Handling Contracts

### Node Error Handling
```
Node Error Behavior:
- Graceful degradation when services unavailable
- Proper cleanup on shutdown
- Informative error messages for debugging
- Default behaviors when parameters not specified
```

### Communication Error Handling
```
Communication Error Patterns:
- Publisher: Handle network interruptions
- Subscriber: Handle malformed messages
- Service: Handle request validation errors
- Client: Handle service unavailability
```