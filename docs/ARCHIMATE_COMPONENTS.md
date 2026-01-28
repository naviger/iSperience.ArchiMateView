# ArchiMate Components
## Rendering Nodes
Node can be rendered in multiple ways: 

- **Icon** - The first is as an icon. Each node as a distince icon within its type. The icon can be reused within another type, For exampele, A business Service and am Application Service have the same icon, but just with a different color. Icons are rendered in a circle, with the background the appropriate background color for the node type. 
- **Node Box** - The Node Box which has a 2:3 (height to width) aspect ratio. The node box is scalable, but always maintains this aspect ratio. All contents within it scale as well. In the upper tight hand corner is the icon for that particular node. Ingeneral, square corners denote structural elements and rounded corners denote behavior elements. There are some nodes that when displayed as a Node Box have shapes that very different from their peers. They are noted individually below.
- **Node Container** - The third way is as a container box. A container box is resizable and allows nodes to be nested within it. It should have the same border shape and background color as the node type specifies, with truncated corners and border radii enlarged (doubled). The icons should also be doubled in size, appearing in the top-right corner.

## Archimate Node Types
Archimate Node groups represent the various the classification of nodes. These are:

**Motivation** - Represents a mapping of stakeholder, requirements, outcomes, principles and other objects that define the motivation for something. The background color is #CCCCFF.
**Strategy** - Represents all the strategy nodes such as Capability and Value Stream. It has a background color of #F5DEAA.
**Business** - Represents Business Architecture elements. It has a background color of #FFFEB8.
**Applications** - Represents Application Architecture nodes such as Applicat Event, Data Object Node and Application Component nodes. It has a background color of #AEFFFF.
**Technology** - Represents technology architecture (infrastucture) such as networks and equipment. The background color is #bee4be.
**Physical** - Represents Physical capital assets. The background color is #AFFFAF.
**Composite** - Represens groupings and locations. Thes are typically used to hold other nodes. Each one has a different background color.

## ArchiMate Nodes
- Motivation:Stakeholder - Represents the role of an individual, team, or organization (or classes thereof) that represents their interests in the effects of the architecture. 
- Motivation:Driver - Represents an external or internal condition that motivates an organization to define its goals and implement the changes necessary to achieve them. 
- Motivation:Assessment - Represents the result of an analysis of the state of affairs of the enterprise with respect to some driver. 
- Motivation:Goal - Represents a high-level statement of intent, direction, or desired end state for an organization and its stakeholders. 
- Motivation:Outcome - Represents an end result, effect, or consequence of a certain state of affairs. 
- Motivation:Principle - Represents a statement of intent defining a general property that applies to any system in a certain context in the architecture. 
- Motivation:Requirement - Represents a statement of need defining a property that applies to a specific system as described by the architecture. 
- Motivation:Constraint - Represents a limitation on aspects of the architecture, its implementation process, or its realization. 
- Motivation:Meaning - Represents the knowledge or expertise present in, or the interpretation given to, a concept in a particular context. This is an odditity in that the Node Box representation is represented as a cloud shape (the same shape as the icon), stretched to the 3:3 aspect ratio,
- Motivation:Value - Represents the relative worth, utility, or importance of a concept. Value is represented as an oval when in the node box rendering, again to the 2:3 ratio.
- Strategy:Resource - Represents an asset owned or controlled by an individual or organization. This is a structural (square corner) element.
- Strategy:Capability - Represents an ability that an active structure element, such as an organization, person, or system, possesses. This is a behavior (round corner) element.
- Strategy:Value Stream - Represents a sequence of activities that create an overall result for a customer, stakeholder, or end user.  This is a behavior (round corner) element.
- Strategy:Course of Action - Represents an approach or plan for configuring some capabilities and resources of the enterprise, undertaken to achieve a goal.  This is a behavior (round corner) element.
- Business:Actor - Represents a business entity that is capable of performing behavior.  This is a structural (square corner corner) element.
- Business:Role - Represents the responsibility for performing specific behavior, to which an actor can be assigned, or the part an actor plays in a particular action or event. This is a structural (square corner corner) element.
- Business:Collaboration - Represents an aggregate of two or more business internal active structure elements that work together to perform collective behavior. This is a structural (square corner corner) element.
- Business:Interface - Represents a point of access where a business service is made available to the environment.  This is a structural (square corner corner) element.
- Business:Process - Represents a sequence of business behaviors that achieves a specific result such as a defined set of products or business services. This is a behavior (round corner) element.
- Business:Function - Represents a collection of business behavior based on a chosen set of criteria (typically required business resources and/or competencies), closely aligned to an organization, but not necessarily explicitly governed by the organization. This is a behavior (round corner) element.
- Business:Interaction - Represents a unit of collective business behavior performed by (a collaboration of) two or more business actors, business roles, or business collaborations. This is a behavior (round corner) element.
- Business:Event - Represents a business-related state change. This is a behavior (round corner) element.
- Business:Service - Represents explicitly defined behavior that a business role, business actor, or business collaboration exposes to its environment. This is a behavior (round corner) element.
- Business:Object - Represents a concept used within a particular business domain. This does not display the icon when in node box form, rather the icon is expanded to be the node box, with the 2:3 aspect ratio.
- Business:Contract - Represents a formal or informal specification of an agreement between a provider and a consumer that specifies the rights and obligations associated with a product and establishes functional and non-functional parameters for interaction. This does not display the icon when in node box form, rather the icon is expanded to be the node box, with the 2:3 aspect ratio.
- Business:Representation - Represents a perceptible form of the information carried by a business object. This does not display the icon when in node box form, rather the icon is expanded to be the node box, with the 2:3 aspect ratio.
- Business:Product - Represents a coherent collection of services and/or passive structure elements, accompanied by a contract, which is offered as a whole to (internal or external) customers. This does not display the icon when in node box form, rather the icon is expanded to be the node box, with the 2:3 aspect ratio.
- Application:Component - Represents an encapsulation of application functionality aligned to implementation structure, which is modular and replaceable.  This is a structural (square corner corner) element.
- Application:Collaboration - Represents an aggregate of two or more application internal active structure elements that work together to perform collective application behavior.  This is a structural (square corner corner) element.
- Application:Interface - Represents a point of access where application services are made available to a user, another application component, or a node.  This is a structural (square corner corner) element.  This is a structural (square corner corner) element.
- Application:Function - Represents automated behavior that can be performed by an application component. This is a behavior (round corner) element.
- Application:Interaction - Represents a unit of collective application behavior performed by (a collaboration of) two or more application components. This is a behavior (round corner) element. 
- Application:Process - Represents a sequence of application behaviors that achieves a specific result. This is a behavior (round corner) element.
- Application:Event - Represents an application state change.  This is a behavior (round corner) element.
- Application:Service - Represents an explicitly defined exposed application behavior. This is a behavior (round corner) element.
- Application:Data Object - Represents data structured for automated processing.
- Technology:Node - Represents a computational or physical resource that hosts, manipulates, or interacts with other computational or physical resources. This is a structural (square corner corner) element.
- Technology:Device - Represents a physical IT resource upon which system software and artifacts may be stored or deployed for execution. When in node box form, this is rendered as a 3D box, with some of the top and right side showing. the 2:3 ration represents the entire dnode box display (top, right and front faces).
- Technology:System Software - Represents software that provides or contributes to an environment for storing, executing, and using software or data deployed within it. This is a structural (square corner corner) element.
- Technology:Collaboration - Represents an aggregate of two or more technology internal active structure elements that work together to perform collective technology behavior. This is a structural (square corner corner) element.
- Technology:Interface - Represents a point of access where technology services offered by a technology internal active structure element can be accessed. This is a structural (square corner corner) element.
- Technology:Path - Represents a link between two or more technology internal active structure elements, through which these elements can exchange data, energy, or material.This is a structural (square corner corner) element.
- Technology:Network - Represents a set of structures and behaviors that connects devices or system software for transmission, routing, and reception of data.
- Technology:Function - Represents a collection of technology behavior that can be performed by a technology internal active structure element. This is a behavior (round corner) element. 
- Technology:Process - Represents a sequence of technology behaviors that achieves a specific result. This is a behavior (round corner) element. This is a behavior (round corner) element. 
- Technology:Interaction - Represents a unit of collective technology behavior performed by (a collaboration of) two or more technology internal active structure elements. This is a behavior (round corner) element. 
- Technology:Event - Represents a technology state change. This is a behavior (round corner) element. 
- Technology:Service - Represents an explicitly defined exposed technology behavior. This is a behavior (round corner) element. 
- Technology:Artifact - Represents a piece of data that is used or produced in a software development process, or by deployment and operation of an IT system. This is a structural (square corner corner) element.
- Physical:Equipment - Represents one or more physical machines, tools, or instruments that can create, use, store, move, or transform materials. This is rendered as a 3D box when it is represented as a node box, with some of the top and right side showing. the 2:3 ration represents the entire node box display (top, right and front faces).
- Physical:Facility - Represents a physical structure or environment. This is rendered as a 3D box when a node box, with some of the top and right side showing. the 2:3 ration represents the entire dnode box display (top, right and front faces).
- Physical:Distribution Network - Represents a physical network used to transport materials or energy. This is a structural (square corner corner) element.
- Physical:Material - Represents tangible physical matter or energy. This is a structural (square corner corner) element.
- Composite:Grouping - Represents a group of elements. it is a flexible, bounding box with a tab across the top. It has no icon.
- Composite: Location - Represents physical locations, where structural elements are located or where a behavior can be performed. The background color is #ffbc90.

## ArchiMate Edges
- Structural:Composition - Represents that an element consists of one or more other concepts. The graphical representation of this is a solid line beginning with a black diamond (the diamond is 2x along the connector line start segment to 1x perpendicular to the line).
- Structural:Aggregation - Represents that an element combines one or more other concepts.  The graphical representation of this is a solid line beginning with a diamond with white fill (the diamond is 2x along the connector line start segment to 1x perpendicular to the line)
- Structural:Assignment - Represents the allocation of responsibility, performance of behavior, storage, or execution.  The graphical representation of this is a solid line beginning with a black circle and ending with a small black arrow tip pointing to the target.
- Structural:Realization - Represents that an element plays a critical role in the creation, achievement, sustenance, or operation of a more abstract element.  The graphical representation of this is a dotted line ending with a large arrow tip with a white background pointing to the target.
- Dependency:Serving - Represents that an element provides its functionality to another element.  The graphical representation of this is a solid line ending with an open arrow head pointing toward the target. Bu open, I mean it is made of two lines, raked packwards from the end point. The third line and fill do not exist in the arrowhead.
- Dependency:Access -  Represents the ability of behavior and active structure elements to observe or act upon passive structure elements. The graphical representation consists of a dotted line.
- Dependency:Influence - Represents that an element affects the implementation or achievement of some motivation element. Graphically, this is a dashed line withan open arrow head at the destination.
- Dependency:Association - Respesents an unspecified relationship, or one that is not represented by another ArchiMate relationship. This is graphically represented by a solid line.
- Dynamic:Triggering - Represents a temporal or causal relationship between elements. The graphical representation is a solid line with a black arrowhead.
- Dynamic:Flow - Represents transfer from one element to another. This is a dashed line with a black arrowhead.
- Other:Specialization - Represents that an element is a particular kind of another element. this is a solid line with a large , white arrowhead.
- Relationship:Junstion - Used to connect relationships of the same type. Can be defined as "And" or "Or" junction. These are not lines, but are used to join lines. AND is a filled (black) circle, and OR is a white circle with a black outline. All connectors cominhg into or leaving must be of the same type.
