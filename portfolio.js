(() => {
  const autonomousRoverImages = [
    {
      src: "Images/Autonomy_01.png",
      alt: "Team NeuroXII Labs title graphic associated with the rover project.",
      caption: "Team NeuroXII Labs."
    },
    {
      src: "Images/Autonomy_02.png",
      alt: "Prototype construction rover on grass, showing its chassis, wheels, and front bucket.",
      caption: "Construction-rover prototype on grass."
    },
    {
      src: "Images/Autonomy_03.png",
      alt: "Construction rover with a front bucket positioned on uneven soil.",
      caption: "Rover positioned on uneven terrain."
    },
    {
      src: "Images/Autonomy_04.png",
      alt: "Team members posed at the Caterpillar Autonomy Challenge display with a rover in front.",
      caption: "Team and rover at the Caterpillar Autonomy Challenge."
    },
    {
      src: "Images/Autonomy_05.png",
      alt: "Construction rover using its front bucket on rough gravel terrain.",
      caption: "Rover working on rough terrain."
    },
    {
      src: "Images/Autonomy_06.png",
      alt: "Team members gathered around the rover during a project setup session.",
      caption: "Team members working around the rover."
    },
    {
      src: "Images/Autonomy_07.png",
      alt: "Caterpillar 100 Years and Shaastra 2026 event banner.",
      caption: "Caterpillar and Shaastra 2026 event banner."
    },
    {
      src: "Images/Autonomy_08.png",
      alt: "Microcontroller board and Jetson Orin Nano shown in a bench setup.",
      caption: "Microcontroller and Jetson Orin Nano bench setup."
    },
    {
      src: "Images/Autonomy_09.png",
      alt: "STM32 board and Jetson Orin Nano shown with a small wheeled test platform.",
      caption: "STM32 and Jetson Orin Nano test setup."
    },
    {
      src: "Images/Autonomy_10.png",
      alt: "Laser-cut bucket-arm and wheel-spoke components arranged for assembly.",
      caption: "Laser-cut bucket-arm and spoke components."
    },
    {
      src: "Images/Autonomy_11.png",
      alt: "Desktop 3D printer during a component fabrication run.",
      caption: "3D-printing setup."
    },
    {
      src: "Images/Autonomy_12.png",
      alt: "Slicer preview of a treaded circular component on a 3D-printer bed.",
      caption: "Slicer preview of a treaded component."
    },
    {
      src: "Images/Autonomy_13.png",
      alt: "Prototype wheel with a rim and spokes held for inspection.",
      caption: "Wheel and rim prototype."
    }
  ];

  const bodegaImages = [
    {
      src: "Images/Bodega_01.png",
      alt: "Bodega branded splash screen with grocery delivery and freshness highlights.",
      caption: "Bodega splash screen."
    },
    {
      src: "Images/Bodega_02.png",
      alt: "Bodega sign-in page with grocery artwork and a login form.",
      caption: "Bodega sign-in page."
    },
    {
      src: "Images/Bodega_03.png",
      alt: "Bodega storefront showing product search, navigation, and grocery categories.",
      caption: "Bodega storefront and product categories."
    },
    {
      src: "Images/Bodega_04.png",
      alt: "Bodega About page with its brand story and storefront image.",
      caption: "Bodega About page."
    },
    {
      src: "Images/Bodega_05.png",
      alt: "Bodega admin dashboard displaying a customer records table.",
      caption: "Bodega admin dashboard preview."
    }
  ];

  const monocularDepthImages = [
    {
      src: "Images/Monocular_01.png",
      alt: "Caterpillar Tech Challenge 2026 participation certificates, event notebook, and team lanyards.",
      caption: "Caterpillar Tech Challenge 2026 certificates and team badges."
    },
    {
      src: "Images/Monocular_02.png.jpeg",
      alt: "Object-detection output beside a colorized monocular depth map in a desktop application.",
      caption: "Object detection and colorized depth-estimation output."
    },
    {
      src: "Images/Monocular_03.png.jpeg",
      alt: "Four students wearing matching blue shirts and lanyards, posing outdoors.",
      caption: "Students pictured outdoors."
    },
    {
      src: "Images/Monocular_04.png.jpeg",
      alt: "Wheeled robotics platform with an upright display and connected electronics.",
      caption: "Wheeled platform with display and electronics."
    },
    {
      src: "Images/Monocular_05.png.jpeg",
      alt: "Indoor wheeled robotics platform with yellow wheels and exposed electronics.",
      caption: "Wheeled platform photographed indoors."
    },
    {
      src: "Images/Monocular_06.png.jpeg",
      alt: "Close-up of a wheeled robotics platform with a small display showing console output.",
      caption: "Close-up of the platform and display."
    },
    {
      src: "Images/Monocular_07.png.jpeg",
      alt: "Large group posing in front of a building with a Caterpillar event banner.",
      caption: "Group photo at a Caterpillar event."
    }
  ];

  const flyNovaImages = [
    {
      src: "Images/Flynova_01.jpeg",
      alt: "FlyNova branding with a drone-and-camera logo and AI-powered drone tagline.",
      caption: "FlyNova ResQ branding."
    },
    {
      src: "Images/Flynova_02.jpeg",
      alt: "Multirotor drone with a central mounted camera and sensor assembly on grass.",
      caption: "Multirotor drone platform."
    },
    {
      src: "Images/Flynova_03.jpeg",
      alt: "RescueEye dashboard concept showing a tactical map and RGB and thermal camera panels.",
      caption: "RescueEye command-center dashboard concept."
    }
  ];

  const spectralXImages = [
    {
      src: "Images/SpectralX_01.jpeg",
      alt: "Spectral X branding with a quadruped inspection robot.",
      caption: "Spectral X project branding."
    },
    {
      src: "Images/SpectralX_02.jpeg",
      alt: "Quadruped inspection robot photographed from the side on a tiled floor.",
      caption: "Quadruped robot prototype."
    },
    {
      src: "Images/SpectralX_03.jpeg",
      alt: "Overhead view of the quadruped robot chassis and onboard electronics.",
      caption: "Robot chassis and electronics."
    },
    {
      src: "Images/SpectralX_04.jpeg",
      alt: "Illustrative railway-platform scene showing a quadruped robot and a security officer.",
      caption: "Concept visualization of railway-platform screening."
    }
  ];

  const pesticideSprinklingImages = [
    {
      src: "Images/Pesticide_01.png",
      alt: "3D model of the pesticide-sprinkling drone platform.",
      caption: "Pesticide-sprinkling drone model."
    },
    {
      src: "Images/Pesticide_02.png",
      alt: "System concept diagram showing a pesticide tank, NVIDIA Jetson Orin Nano, camera, and adjustable nozzle on a drone.",
      caption: "Proposed drone hardware and spraying-system concept."
    },
    {
      src: "Images/Pesticide_03.png",
      alt: "Illustration of drone navigation levels over an agricultural field.",
      caption: "Navigation-level concept for agricultural spraying."
    }
  ];

  const projects = [
    {
      id: "spectral-x",
      title: "Spectral X — Multimodal AI for Narcotics and Explosives Screening",
      category: "Edge AI · Computer Vision · NIR Spectroscopy · Robotics",
      shortDescription: "A mobile railway security screening system combining a quadruped robot, a handheld inspection device, multimodal perception, and targeted near-infrared spectroscopy to support rapid, non-invasive preliminary screening of suspicious objects.",
      status: "Design concept — implementation and validation unverified",
      overviewImages: spectralXImages,
      details: {
        abstract: "",
        role: "Not yet supplied",
        teamSize: null,
        problem: "",
        methodology: "",
        technologyStack: {
          "Hardware and sensing": [
            "NVIDIA Jetson Orin Nano",
            "Hamamatsu C14486GA NIR spectrometer",
            "RGB-depth vision",
            "RGB-thermal vision",
            "2D LiDAR",
            "GPS"
          ],
          "Processing": [
            "Edge AI",
            "Spectral preprocessing",
            "AI/chemometric models"
          ]
        },
        technologyStackHeading: "Technology Summary",
        architecture: "",
        outcomes: [],
        narrativeSections: [
          {
            heading: "Project Overview",
            paragraphs: [
              "Spectral X is a mobile security system designed for rapid, non-invasive preliminary screening of suspected illicit drugs and explosives. It combines a quadruped robot with a handheld inspection device to assist the Railway Protection Force (RPF) in inspecting railway platforms, yards, coaches, luggage, undercarriages, tunnels, and other locations of interest.",
              "These are intended system capabilities. The supplied materials do not demonstrate completed integration, validated detection performance, or field deployment."
            ]
          },
          {
            heading: "System Architecture and Hardware",
            paragraphs: [
              "The quadruped robot is designed to integrate near-infrared (NIR) spectroscopy, 2D LiDAR, RGB-depth vision, RGB-thermal vision, GPS, and an NVIDIA Jetson Orin Nano for edge AI and local processing. These components are intended to support environmental perception, obstacle avoidance, navigation, identifying objects of interest, and targeted inspection.",
              "The handheld inspection device is intended as a portable alternative for rapid, close-range inspection of suspicious objects and areas. Its implementation and performance have not been demonstrated in the supplied materials."
            ]
          },
          {
            heading: "Vision-Guided Spot NIR Spectroscopy",
            paragraphs: [
              "Stage 1 — Multimodal perception: RGB, depth, thermal, and LiDAR sensing are designed to identify suspicious objects and regions of interest.",
              "Stage 2 — Targeted spectral acquisition: rather than collecting an extended quantity of spectral data, the design captures a single NIR reflectance spectrum from a selected target using the Hamamatsu C14486GA spectrometer, operating at approximately 950–1700 nm.",
              "Stage 3 — Edge processing and assessment: the intended local pipeline applies spectral preprocessing and AI/chemometric models to extract screening information and assess the likelihood of a potential match. No specific model names or validation results were supplied; model validation and detection performance are unverified."
            ]
          },
          {
            heading: "Confidence and Inconclusive Results",
            paragraphs: [
              "A positive screening result is intended to include a classification with a confidence assessment and scan-quality assurance; it should not be treated as a confirmed identification.",
              "When a sample falls outside a model's validated domain, or scan quality is insufficient, the system is designed to report an inconclusive result rather than force an unreliable classification."
            ]
          },
          {
            heading: "Event Logging and Data Synchronization",
            paragraphs: [
              "A detection event may include visual and thermal information, spectral data, timestamps, and location metadata when available.",
              "The system is designed to store information securely on the device for later transmission to an RPF dashboard. Local processing is intended to support operation without continuous connectivity, with synchronization when a connection becomes available."
            ]
          },
          {
            heading: "Expected Benefits",
            paragraphs: [
              "By combining mobility, multimodal perception, targeted NIR spectroscopy, portable inspection, and edge processing, Spectral X aims to support faster preliminary screening and improve situational awareness in railway security environments. These are intended benefits, not validated field outcomes."
            ]
          }
        ],
        competitionTimeline: [],
        achievements: [],
        evidenceHeading: "Project Images",
        evidence: spectralXImages,
        links: {}
      }
    },
    {
      id: "depth-ai",
      title: "Real-Time Monocular Depth Estimation Using Edge AI",
      category: "AI & computer vision",
      shortDescription: "A single-camera perception pipeline combining object detection and monocular depth estimation for driver-awareness research.",
      status: "Implementation details incomplete",
      overviewImages: monocularDepthImages,
      details: {
        abstract: "The public MonocularDepth repository combines Ultralytics YOLO object detection with MiDaS depth estimation.",
        role: "Individual contribution not yet supplied",
        teamSize: null,
        problem: "Monocular perception can provide depth cues from a lower-cost single-camera setup, but estimates can be scale-ambiguous and scene-dependent.",
        methodology: "Python implementation using YOLO object detection and MiDaS depth estimation, with CUDA selection and CPU fallback.",
        technologyStack: {
          "Programming languages": ["Python"],
          "AI and computer vision": ["MiDaS", "YOLOv8"],
          "Frameworks and libraries": ["PyTorch", "OpenCV", "Ultralytics", "Supervision"]
        },
        architecture: "Image/video input → object detection → monocular depth estimation → qualitative output.",
        outcomes: [],
        limitations: ["No test dataset or validation protocol is documented.", "No latency or accuracy measurements are available.", "No edge-device deployment is verified."],
        narrativeSections: [
          {
            heading: "Engineering decisions and evaluation",
            paragraphs: [
              "A monocular setup targets a lower sensor-cost path, but depth estimates can be scale-ambiguous and vary with scene conditions. The repository includes an output video and sample input clips, but no test dataset, latency or accuracy measurements, or documented validation protocol; no performance claim is made.",
              "The public scripts include DPT MiDaS variants and select CUDA when available or fall back to CPU. No specific edge board is documented, so this is not presented as a verified embedded-device deployment."
            ]
          },
          {
            heading: "Role and next steps",
            paragraphs: [
              "The repository is associated with your public profile, but its files do not describe individual contributions or team responsibilities. Add your exact modules, hardware used, alert logic, and evaluation method to make the implementation auditable."
            ]
          }
        ],
        competitionTimeline: [],
        achievements: [],
        evidence: monocularDepthImages,
        links: {
          github: "https://github.com/Dhanushya5642/MonocularDepth",
          video: "https://github.com/Dhanushya5642/MonocularDepth/blob/master/output.mp4",
          notes: "depth.html"
        }
      }
    },
    {
      id: "autonomous-rover",
      title: "Caterpillar Autonomy Challenge 2026 — Autonomous Construction Rover",
      category: "Robotics & autonomy",
      shortDescription: "Team construction-rover project for lunar-style excavation and berm building, targeting GPS-independent navigation and depth perception.",
      status: "Team post describes a working rover; proposed system details and finalist status are not independently verified",
      overviewImages: autonomousRoverImages,
      details: {
        abstract: "A team construction-rover project for the Caterpillar Autonomy Challenge 2026 at IIT Madras. The public team post describes a working rover and team-level perception, navigation, and control. The supplied project brief outlines a lunar-style construction mission involving GPS-independent navigation, depth-based terrain perception, excavation, material transport, and berm construction; the detailed system architecture and technology stack below are proposed rather than confirmed integrations.",
        role: "Named as a member of Team NeuroXII Labs; the public team post does not specify individual responsibilities.",
        teamSize: 11,
        problem: "",
        methodology: "",
        technologyStack: {
          "Proposed embedded computing": ["NVIDIA Jetson"],
          "Proposed depth perception": ["Luxonis OAK-D Lite depth camera"],
          "Proposed sensors": ["IMU", "Wheel encoders"],
          "Proposed programming and robotics software": ["C++", "Python", "ROS 2", "OpenCV", "RViz2", "TF2"],
          "Proposed communication": ["DDS over Wi-Fi"]
        },
        technologyStackHeading: "Hardware and Technology Stack",
        evidenceHeading: "Project Images and Evidence",
        architecture: "",
        outcomes: [],
        contributions: [],
        limitations: [
          "The public team post does not identify which hardware or software components were integrated into the challenge rover.",
          "Individual responsibilities, project dates, test conditions, navigation performance, task results, and energy measurements were not supplied.",
          "The proposed mission workflow and technology stack are not verified test results; finalist status remains self-reported without an official result link."
        ],
        developmentStages: [
          "The earlier project description documents simulation work for GPS-free navigation.",
          "A public team post describes a working autonomous rover developed for the Caterpillar Autonomy Challenge 2026."
        ],
        competitionTimeline: [
          "A public LinkedIn team post says the rover was developed for the Caterpillar Autonomy Challenge 2026 at IIT Madras.",
          "The LinkedIn profile headline lists Autonomy Challenge 2026 finalist status; this is self-reported, and no official result link was found."
        ],
        achievements: [
          "Profile-reported Autonomy Challenge 2026 finalist status; official competition results have not been independently verified."
        ],
        narrativeSections: [
          {
            heading: "Project Overview",
            paragraphs: [
              "Core objective: demonstrate autonomous, energy-efficient robotic construction for lunar-style environments by combining embedded AI, computer vision, robotics, and intelligent navigation.",
              "A public LinkedIn team post by Navinbabu M M names Dhanushya T in the Team NeuroXII Labs roster and describes a working rover for the Caterpillar Autonomy Challenge 2026 at IIT Madras. It reports team-level perception, navigation, and control, but does not assign individual responsibilities."
            ]
          },
          {
            heading: "Problem Statement",
            paragraphs: [
              "Autonomous construction for simulated lunar missions must handle unfamiliar terrain, boulders and craters, sand excavation, material transport, and berm construction without continuous human intervention. The rover is intended to operate without GPS, use energy efficiently, and meet competition safety and operating constraints."
            ]
          },
          {
            heading: "Proposed Solution",
            paragraphs: [
              "The proposed rover combines depth-based environmental perception, localization, obstacle avoidance, path planning, motor control, and automated excavation and dumping mechanisms. The intended mission is to collect sand in an excavation zone, transport it, and deposit it in a construction zone to form a berm.",
              "ROS 2 communication and telemetry are proposed for robot monitoring and coordination, with the goal of reducing reliance on manual control. These are design intentions; the available evidence does not establish that every listed module or component has been integrated or validated."
            ]
          },
          {
            heading: "System Architecture",
            paragraphs: [
              "Proposed modules:",
              "1. Rover movement and motor-feedback control.",
              "2. Depth-based perception and obstacle detection.",
              "3. GPS-independent localization and navigation.",
              "4. Autonomous decision-making and path planning.",
              "5. Excavation, material transport, and deposition for berm construction.",
              "6. Control-room monitoring, telemetry, and visualization."
            ]
          },
          {
            heading: "Autonomous Mission Workflow",
            paragraphs: [
              "Proposed autonomous mission workflow: Start Zone → Terrain Perception → GPS-Independent Localization → Path Planning → Excavation Zone → Sand Collection → Transport → Deposition Zone → Berm Construction.",
              "This sequence describes the intended mission, not a verified execution trace."
            ]
          },
          {
            heading: "Expected Outcome",
            paragraphs: [
              "The intended outcome is a robust rover that can navigate challenging terrain, excavate and place sand, and construct a berm with minimal human intervention. The project aims to improve construction productivity and autonomy while reducing energy use within the challenge rules; no such improvements or performance results have been measured in the supplied evidence."
            ]
          },
          {
            heading: "Competition Participation",
            paragraphs: [
              "The public team post describes Team NeuroXII Labs developing a working rover for the Caterpillar Autonomy Challenge 2026 at IIT Madras. The profile headline's finalist claim remains self-reported; no official competition result or ranking was supplied."
            ]
          },
          {
            heading: "Current Status and Limitations",
            paragraphs: [
              "The team post describes a working rover and team-level perception, navigation, and control. The supplied hardware and fabrication images provide project context but do not by themselves establish that the proposed Jetson, OAK-D Lite, IMU, wheel encoders, ROS 2, or other components were integrated into the challenge rover.",
              "No individual contribution breakdown, dates, test protocol, quantitative results, energy measurements, or official finalist verification are available."
            ]
          },
        ],
        evidence: autonomousRoverImages,
        links: {
          notes: "rover.html",
          "LinkedIn team post": "https://www.linkedin.com/feed/update/urn:li:activity:7429721679129477120/",
          "LinkedIn profile": "https://www.linkedin.com/in/dhanushya-t-1586aa329"
        }
      }
    },
    {
      id: "bodega",
      title: "Bodega — A Place to Feel Fresh Groceries",
      category: "Full-stack e-commerce application",
      shortDescription: "A grocery e-commerce app developed during a MERN internship, covering responsive interfaces, REST APIs, authentication, and MongoDB.",
      status: "LinkedIn post describes deployment; current live URLs not verified",
      overviewImages: bodegaImages,
      details: {
        abstract: "BODEGA is a full-stack grocery e-commerce application developed as part of a Modern MERN Stack Internship. The LinkedIn post describes it as designed, built, secured, and deployed.",
        role: "Developed the application as part of a Modern MERN Stack Internship, guided by Surya Sekar.",
        teamSize: null,
        problem: "Build a complete grocery e-commerce application with responsive user interfaces and connected frontend, API, authentication, and database layers.",
        methodology: "Built responsive interfaces, developed RESTful APIs, implemented JWT-based user authentication, integrated MongoDB, and worked on deploying both frontend and backend.",
        technologyStack: {
          "Programming languages": ["JavaScript", "HTML5", "CSS3"],
          "Frameworks and libraries": ["React.js", "React Router", "Tailwind CSS", "Material UI", "Axios", "Node.js", "Express.js"],
          "Databases and APIs": ["MongoDB Atlas", "Mongoose", "REST APIs"],
          "Authentication and security": ["JWT", "Bcrypt", "CORS", "Dotenv"],
          "Tools and deployment": ["Git", "GitHub", "Postman", "Render", "Netlify"]
        },
        architecture: "React frontend → REST APIs / Express backend → MongoDB Atlas.",
        outcomes: [],
        contributions: [
          "Built responsive user interfaces.",
          "Developed RESTful APIs.",
          "Implemented secure user authentication.",
          "Integrated MongoDB.",
          "Worked on deployment of the frontend and backend."
        ],
        developmentStages: [],
        limitations: ["The LinkedIn post reports deployment, but does not provide current live frontend or backend URLs.", "No test results or quantitative outcomes were supplied."],
        narrativeSections: [
          {
            heading: "Product and architecture",
            paragraphs: [
              "The existing public frontend repository includes product, cart, wishlist, orders, and admin components. The Node.js/Express backend connects to MongoDB with Mongoose and currently exposes user routes.",
              "The supplied screenshots show the Bodega splash screen, sign-in page, storefront, About page, and admin dashboard."
            ]
          },
          {
            heading: "Internship work and development",
            paragraphs: [
              "The LinkedIn post attributes the work to a Modern MERN Stack Internship guided by Surya Sekar. It describes debugging API issues and deployment as learning challenges. Exact project dates, team size, test results, and current deployment URLs were not included."
            ]
          }
        ],
        competitionTimeline: [],
        achievements: [],
        evidence: bodegaImages,
        links: {
          "LinkedIn post": "https://www.linkedin.com/feed/update/urn:li:activity:7474871933839249408/",
          frontend: "https://github.com/Dhanushya5642/Bodega-frontend",
          backend: "https://github.com/Dhanushya5642/Bodega-backend"
        }
      }
    },
    {
      id: "flynova-resq",
      title: "FlyNova ResQ",
      category: "Artificial Intelligence · Robotics · Autonomous Systems",
      shortDescription: "An AI-powered autonomous drone-based disaster response system combining edge AI, multimodal perception, survivor detection, hazard assessment, and intelligent rescue planning to improve search-and-rescue operations.",
      status: "Project brief supplied — implementation and validation status unverified",
      overviewImages: flyNovaImages,
      details: {
        abstract: "",
        role: "Not supplied",
        teamSize: null,
        problem: "",
        methodology: "",
        technologyStackHeading: "Technology Summary",
        technologyStack: {
          "Edge computing and sensors": [
            "Qualcomm RB5 Robotics Development Kit",
            "RGB camera",
            "Thermal camera",
            "GPS/GNSS",
            "IMU",
            "LiDAR"
          ],
          "AI and multimodal perception": [
            "YOLO11",
            "YOLO11-Pose",
            "LSTM",
            "XGBoost",
            "RGB–thermal fusion"
          ],
          "Navigation and autonomy": ["Visual-inertial odometry (VIO)", "SLAM", "Obstacle avoidance"],
          "RescueEye dashboard": ["React", "TypeScript", "MapLibre"]
        },
        architecture: "",
        outcomes: [],
        narrativeSections: [
          {
            heading: "Project Overview",
            paragraphs: [
              "FlyNova ResQ is described as an AI-powered autonomous drone-based disaster response system intended to improve the speed, accuracy, and safety of search-and-rescue operations during floods, fires, landslides, and building collapses.",
              "The supplied brief outlines a design using a Qualcomm RB5 Robotics Development Kit with RGB and thermal cameras, GPS/GNSS, IMU, and LiDAR for navigation, environmental perception, and survivor detection. Hardware integration and field validation have not been independently documented."
            ]
          },
          {
            heading: "AI and Multimodal Perception",
            paragraphs: [
              "The brief assigns YOLO11 to survivor and hazard detection, YOLO11-Pose with LSTM to analysis of observed posture and movement, and XGBoost to hazard severity assessment and rescue prioritization.",
              "RGB–thermal fusion is intended to support survivor verification using complementary visual and thermal information."
            ]
          },
          {
            heading: "Autonomous Navigation and Rescue Planning",
            paragraphs: [
              "The design targets GPS-available and GPS-denied operation using visual-inertial odometry (VIO), SLAM, and obstacle-avoidance algorithms.",
              "Dynamic route planning is intended to help teams avoid hazardous areas, while prioritization is designed to support rescue decisions."
            ]
          },
          {
            heading: "RescueEye Command-Center Dashboard",
            paragraphs: [
              "RescueEye is described as a React, TypeScript, and MapLibre dashboard concept for monitoring drone telemetry, visualizing survivor locations and hazard zones, tracking mission progress, generating emergency alerts, and displaying recommended rescue routes."
            ]
          },
          {
            heading: "Offline Operation and Data Synchronization",
            paragraphs: [
              "The supplied description includes offline data logging and automatic synchronization when connectivity is restored, to support continuity during unreliable network access."
            ]
          },
          {
            heading: "Expected Impact",
            paragraphs: [
              "The proposed combination of autonomous navigation, edge AI inference, disaster mapping, and rescue prioritization aims to reduce survivor discovery time, improve situational awareness, and limit rescue personnel's exposure to dangerous environments. These are intended outcomes, not measured results."
            ]
          }
        ],
        evidenceHeading: "Project Images",
        evidence: flyNovaImages,
        links: {}
      }
    },
    {
      id: "intelligent-pesticide-sprinkling",
      title: "Intelligent Pesticide Sprinkling System",
      category: "Precision agriculture · Edge AI · Sensor fusion",
      shortDescription: "A proposed AI-powered precision-agriculture system for assessing plant conditions and selectively controlling pesticide application.",
      status: "Proposed system — implementation and field validation not claimed",
      overviewImages: pesticideSprinklingImages,
      details: {
        abstract: "The Intelligent Pesticide Sprinkling System is an AI-powered precision agriculture solution designed to identify plant infection levels and apply pesticides selectively. The system uses camera-based crop analysis powered by artificial intelligence on an edge-computing device, combined with infrared, temperature, and humidity sensor data. Bayesian sensor fusion is used to improve the reliability of plant-condition assessment. Based on the estimated infection severity, the system controls the spraying mechanism using pulse-width modulation (PWM), enabling no-spray, low, medium, or high pesticide application levels. By targeting plants according to their health conditions, the proposed system aims to reduce unnecessary pesticide consumption, minimize manual crop inspection, and support more sustainable farming practices.",
        role: "Not supplied",
        teamSize: null,
        problem: "Enable pesticide application that responds to estimated plant-condition severity rather than applying a uniform treatment across crops.",
        methodology: "Camera-based crop analysis and infrared, temperature, and humidity sensing are intended to inform Bayesian sensor fusion. The estimated infection severity is then intended to select no-spray, low, medium, or high PWM-controlled pesticide application.",
        technologyStackHeading: "Technical Highlights",
        technologyStack: {
          "Plant-condition assessment": [
            "AI-based plant-condition assessment",
            "Camera-based crop analysis",
            "Infrared, temperature, and humidity sensing",
            "Bayesian sensor fusion"
          ],
          "Edge control": [
            "NVIDIA Jetson Orin Nano",
            "Infection-severity-based spraying control",
            "Pulse-width modulation (PWM)"
          ]
        },
        architecture: "Camera and sensor inputs → AI-based plant-condition assessment with Bayesian sensor fusion → estimated infection severity → PWM-controlled no-spray, low, medium, or high pesticide application.",
        outcomes: [],
        limitations: [
          "The supplied submission describes a proposed system; it does not establish that all features have been implemented or field-validated.",
          "No performance metrics, pesticide-savings percentages, detection accuracy, or field-test results are presented."
        ],
        narrativeSections: [
          {
            heading: "Project Overview",
            paragraphs: [
              "This proposed precision-agriculture system combines camera-based crop analysis on an edge-computing device with infrared, temperature, and humidity sensing to estimate plant infection severity.",
              "The estimate is intended to guide selective pesticide application through PWM-controlled spraying levels, with the aim of reducing unnecessary pesticide use and manual crop inspection."
            ]
          }
        ],
        competitionTimeline: [],
        achievements: [],
        evidenceHeading: "Project Images",
        evidence: pesticideSprinklingImages,
        links: {}
      }
    },
    {
      id: "plant-disease",
      title: "Plant Disease Detection",
      category: "AI & infrared analysis",
      shortDescription: "An AI and infrared-assisted plant-disease project described around camera input and disease prediction.",
      status: "Details limited",
      overviewImages: [],
      details: {
        abstract: "The existing project page describes camera input and infrared analysis for plant-disease prediction.",
        role: "Individual contribution not yet supplied",
        teamSize: null,
        problem: "The crop and disease classes, sensing hardware, and intended detection workflow are not yet supplied.",
        methodology: "",
        technologyStack: {},
        architecture: "",
        outcomes: [],
        limitations: ["No dataset, model, sensor setup, evaluation, or repository is documented.", "No diagnosis performance or deployment claim is made."],
        narrativeSections: [
          {
            heading: "Current description",
            paragraphs: [
              "The existing project page says the system uses camera input and infrared analysis for plant-disease prediction. It does not specify the crop or disease classes, sensing hardware, data collection, model, evaluation, or whether the prototype was validated."
            ]
          },
          {
            heading: "Evidence and contribution to add",
            paragraphs: [
              "No source code, project repository, test results, images, or contribution breakdown are available in this workspace. Add these before describing diagnosis performance or deployment."
            ]
          }
        ],
        competitionTimeline: [],
        achievements: [],
        evidence: [],
        links: { notes: "plant.html" }
      }
    }
  ];

  const projectSlots = [
    { projectId: "depth-ai" },
    { projectId: "autonomous-rover" },
    { projectId: "flynova-resq" },
    { projectId: "spectral-x" },
    { projectId: "bodega" },
    { projectId: "intelligent-pesticide-sprinkling" }
  ];
  const projectsById = new Map(projects.map((project) => [project.id, project]));
  const orderedProjects = projectSlots.flatMap((slot, index) => {
    if (slot.reserved) return [];
    const project = projectsById.get(slot.projectId);
    if (!project) {
      console.error(`No project data is configured for slot "${slot.projectId}".`);
      return [];
    }
    return [{ project, position: index + 1 }];
  });
  const mediaByProject = new Map(orderedProjects.map(({ project }) => [project.id, project.overviewImages]));
  const projectList = document.getElementById("project-list");
  const researchExpandButton = document.querySelector("[data-research-toggle]");
  const researchExpandPanel = document.getElementById("research-expanded");
  const researchCertificateTrigger = document.querySelector("[data-research-certificate]");
  const researchCertificateDialog = document.getElementById("research-certificate-modal");
  const researchCertificateCloseButton = document.querySelector("[data-research-certificate-close]");
  const researchCertificatePreviewImage = researchCertificateDialog && researchCertificateDialog.querySelector(".research-certificate-modal-body img");
  const researchCertificatePreviewTitle = document.getElementById("research-certificate-modal-title");
  const achievementImageTriggers = document.querySelectorAll("[data-achievement-image]");
  const patentExpandButton = document.querySelector("[data-patent-toggle]");
  const patentExpandPanel = document.getElementById("patent-expanded");
  let previouslyFocusedElement = null;
  let activeImagePreviewTrigger = null;
  let previousBodyOverflow = "";

  if (researchExpandButton && researchExpandPanel) {
    researchExpandButton.addEventListener("click", () => {
      const expanded = researchExpandButton.getAttribute("aria-expanded") !== "true";
      researchExpandButton.setAttribute("aria-expanded", String(expanded));
      researchExpandPanel.setAttribute("aria-hidden", String(!expanded));
      researchExpandPanel.inert = !expanded;
      researchExpandPanel.classList.toggle("is-open", expanded);
    });
  }

  if (patentExpandButton && patentExpandPanel) {
    patentExpandButton.addEventListener("click", () => {
      const expanded = patentExpandButton.getAttribute("aria-expanded") !== "true";
      patentExpandButton.setAttribute("aria-expanded", String(expanded));
      patentExpandPanel.setAttribute("aria-hidden", String(!expanded));
      patentExpandPanel.inert = !expanded;
      patentExpandPanel.classList.toggle("is-open", expanded);
    });
  }

  if (researchCertificateDialog && researchCertificateCloseButton && researchCertificatePreviewImage && researchCertificatePreviewTitle) {
    const openImagePreview = (trigger, title) => {
      const sourceImage = trigger.querySelector("img");
      if (!sourceImage) return;
      activeImagePreviewTrigger = trigger;
      researchCertificatePreviewTitle.textContent = title;
      researchCertificatePreviewImage.src = sourceImage.currentSrc || sourceImage.src;
      researchCertificatePreviewImage.alt = sourceImage.alt;
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      researchCertificateDialog.showModal();
      researchCertificateCloseButton.focus();
    };

    if (researchCertificateTrigger) {
      researchCertificateTrigger.addEventListener("click", () => {
        openImagePreview(researchCertificateTrigger, "Research Presentation Certificate");
      });
    }

    achievementImageTriggers.forEach((trigger) => {
      const achievement = trigger.closest(".achievement");
      const heading = achievement && achievement.querySelector("h3");
      if (!heading) return;
      trigger.addEventListener("click", () => openImagePreview(trigger, heading.textContent.trim()));
    });

    researchCertificateCloseButton.addEventListener("click", () => researchCertificateDialog.close());
    researchCertificateDialog.addEventListener("click", (event) => {
      if (event.target === researchCertificateDialog) researchCertificateDialog.close();
    });
    researchCertificateDialog.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        researchCertificateDialog.close();
      }
    });
    researchCertificateDialog.addEventListener("close", () => {
      document.body.style.overflow = previousBodyOverflow;
      if (activeImagePreviewTrigger instanceof HTMLElement) activeImagePreviewTrigger.focus();
      activeImagePreviewTrigger = null;
    });
  }

  const makeTagList = (items) => {
    if (!Array.isArray(items) || items.length === 0) return null;
    const list = document.createElement("ul");
    list.className = "tag-list";
    items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    });
    return list;
  };

  const appendDetailSection = (container, title, content) => {
    if (!title || !content || (Array.isArray(content) && content.length === 0)) return;
    const section = document.createElement("section");
    section.className = "project-detail-section";
    const heading = document.createElement("h4");
    heading.textContent = title;
    section.append(heading);

    if (Array.isArray(content)) {
      const list = document.createElement("ul");
      content.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        list.append(li);
      });
      section.append(list);
    } else {
      const paragraph = document.createElement("p");
      paragraph.textContent = content;
      section.append(paragraph);
    }
    container.append(section);
  };

  const closeProjectModal = (dialog) => {
    if (dialog.open) dialog.close();
  };

  const openProjectModal = (project) => {
    const dialog = document.getElementById("project-modal");
    if (!dialog) return;

    previouslyFocusedElement = document.activeElement;
    dialog.replaceChildren();

    const header = document.createElement("header");
    header.className = "project-modal-header";
    const headingWrap = document.createElement("div");
    const status = document.createElement("span");
    status.className = "status-tag";
    status.textContent = project.status || "Status not supplied";
    const heading = document.createElement("h3");
    heading.id = "project-modal-title";
    heading.textContent = project.title;
    headingWrap.append(status, heading);

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "project-modal-close";
    closeButton.setAttribute("aria-label", `Close ${project.title} details`);
    closeButton.textContent = "×";
    closeButton.addEventListener("click", () => closeProjectModal(dialog));
    header.append(headingWrap, closeButton);

    const body = document.createElement("div");
    body.className = "project-modal-body";
    const meta = document.createElement("div");
    meta.className = "project-modal-meta";

    [
      ["Category", project.category],
      ["Role", project.details.role],
      ["Team size", project.details.teamSize == null ? "Not supplied" : String(project.details.teamSize)]
    ].forEach(([label, value]) => {
      const item = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = label;
      const span = document.createElement("span");
      span.textContent = value || "Not supplied";
      item.append(strong, span);
      meta.append(item);
    });
    body.append(meta);

    appendDetailSection(body, "Full abstract", project.details.abstract);
    appendDetailSection(body, "Problem", project.details.problem);
    appendDetailSection(body, "Methodology", project.details.methodology);
    appendDetailSection(body, "Architecture", project.details.architecture);
    appendDetailSection(body, "Limitations", project.details.limitations);
    appendDetailSection(body, "Outcomes", project.details.outcomes);
    appendDetailSection(body, "Contributions", project.details.contributions);
    appendDetailSection(body, "Achievements", project.details.achievements);

    (project.details.narrativeSections || []).forEach((detail) => {
      if (!detail || !detail.heading || !Array.isArray(detail.paragraphs) || detail.paragraphs.length === 0) return;
      const section = document.createElement("section");
      section.className = "project-detail-section";
      const sectionHeading = document.createElement("h4");
      sectionHeading.textContent = detail.heading;
      section.append(sectionHeading);
      detail.paragraphs.forEach((text) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        section.append(paragraph);
      });
      body.append(section);
    });

    appendDetailSection(body, "Development stages", project.details.developmentStages);
    appendDetailSection(body, "Competition timeline", project.details.competitionTimeline);

    const stackEntries = Object.entries(project.details.technologyStack || {})
      .filter(([, values]) => Array.isArray(values) && values.length > 0);
    if (stackEntries.length > 0) {
      const stackSection = document.createElement("section");
      stackSection.className = "project-detail-section";
      const stackHeading = document.createElement("h4");
      stackHeading.textContent = project.details.technologyStackHeading || "Technology stack";
      stackSection.append(stackHeading);
      stackEntries.forEach(([groupName, values]) => {
        const groupHeading = document.createElement("strong");
        groupHeading.textContent = groupName;
        stackSection.append(groupHeading, makeTagList(values));
      });
      body.append(stackSection);
    }

    const evidence = document.createElement("section");
    evidence.className = "project-detail-section";
    const evidenceHeading = document.createElement("h4");
    evidenceHeading.textContent = project.details.evidenceHeading || "Evidence gallery";
    evidence.append(evidenceHeading);
    const evidenceItems = Array.isArray(project.details.evidence) ? project.details.evidence : [];
    if (evidenceItems.length > 0) {
      const gallery = document.createElement("div");
      gallery.className = "project-evidence-grid";
      evidenceItems.forEach((item) => {
        if (!item || typeof item.src !== "string" || !item.src) return;
        const figure = document.createElement("figure");
        figure.className = "project-evidence-item";
        const image = document.createElement("img");
        image.src = item.src;
        image.alt = item.alt || `${project.title} project evidence`;
        image.loading = "lazy";
        image.decoding = "async";
        image.addEventListener("error", () => {
          image.hidden = true;
          console.error(`Unable to load project evidence image "${item.src}".`);
        }, { once: true });
        figure.append(image);
        if (item.caption) {
          const caption = document.createElement("figcaption");
          caption.textContent = item.caption;
          figure.append(caption);
        }
        gallery.append(figure);
      });
      evidence.append(gallery);
    } else {
      const evidenceEmpty = document.createElement("div");
      evidenceEmpty.className = "project-evidence-empty";
      evidenceEmpty.textContent = "Evidence has not been supplied yet.";
      evidence.append(evidenceEmpty);
    }
    body.append(evidence);

    const links = Object.entries(project.details.links || {})
      .filter(([, href]) => typeof href === "string" && href.length > 0);
    if (links.length > 0) {
      const linksSection = document.createElement("section");
      linksSection.className = "project-detail-section";
      const linksHeading = document.createElement("h4");
      linksHeading.textContent = "Project links";
      linksSection.append(linksHeading);
      links.forEach(([label, href]) => {
        const link = document.createElement("a");
        link.className = "text-link";
        link.href = href;
        if (/^https?:\/\//.test(href)) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        link.textContent = `${label.charAt(0).toUpperCase()}${label.slice(1)} →`;
        linksSection.append(link);
      });
      body.append(linksSection);
    }

    dialog.append(header, body);
    dialog.setAttribute("aria-labelledby", "project-modal-title");
    dialog.showModal();
    closeButton.focus();
  };

  if (projectList) {
    orderedProjects.forEach(({ project, position }, index) => {
      const article = document.createElement("article");
      article.className = `case-study${index === 0 ? " case-study-featured" : ""}`;
      article.id = project.id;

      const head = document.createElement("div");
      head.className = "case-head";
      const headingWrap = document.createElement("div");
      const heading = document.createElement("h3");
      heading.textContent = project.title;
      const summary = document.createElement("p");
      summary.className = "summary";
      summary.textContent = project.shortDescription;
      headingWrap.append(heading, summary);
      const caseIndex = document.createElement("span");
      caseIndex.className = "case-index";
      caseIndex.setAttribute("aria-hidden", "true");
      caseIndex.textContent = String(position).padStart(2, "0");
      head.append(headingWrap, caseIndex);

      const carousel = document.createElement("div");
      carousel.className = "project-carousel";
      carousel.dataset.projectCarousel = project.id;
      carousel.setAttribute("role", "region");
      carousel.setAttribute("aria-label", `${project.title} images`);
      if (project.overviewImages.length === 0) {
        const empty = document.createElement("div");
        empty.className = "project-carousel-empty";
        empty.setAttribute("role", "status");
        empty.textContent = "Project images coming soon.";
        carousel.append(empty);
      }

      const action = document.createElement("button");
      action.type = "button";
      action.className = "project-details-action";
      action.textContent = "View project details";
      action.setAttribute("aria-haspopup", "dialog");
      action.addEventListener("click", () => openProjectModal(project));

      article.append(head, carousel, action);
      projectList.append(article);
    });
  }

  const modal = document.createElement("dialog");
  modal.id = "project-modal";
  modal.className = "project-modal";
  modal.addEventListener("close", () => {
    if (previouslyFocusedElement instanceof HTMLElement) previouslyFocusedElement.focus();
  });
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeProjectModal(modal);
  });
  document.body.append(modal);

  const activeCarousels = new Map();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let decorationEntranceInitialized = false;

  const initializeProjectWireframes = () => {
    if (reducedMotion.matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    document.querySelectorAll(".case-study").forEach((card) => {
      let bounds = null;
      const reset = () => {
        card.classList.remove("is-wireframe-active");
        card.style.removeProperty("--card-pointer-x");
        card.style.removeProperty("--card-pointer-y");
        card.style.removeProperty("--card-rotate-x");
        card.style.removeProperty("--card-rotate-y");
        bounds = null;
      };

      card.addEventListener("pointerenter", (event) => {
        if (event.pointerType !== "mouse") return;
        bounds = card.getBoundingClientRect();
        card.classList.add("is-wireframe-active");
      });

      card.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;
        if (!bounds) bounds = card.getBoundingClientRect();
        const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
        const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
        card.style.setProperty("--card-pointer-x", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--card-pointer-y", `${(y * 100).toFixed(1)}%`);
        card.style.setProperty("--card-rotate-x", `${((0.5 - y) * 1.4).toFixed(2)}deg`);
        card.style.setProperty("--card-rotate-y", `${((x - 0.5) * 1.4).toFixed(2)}deg`);
      }, { passive: true });

      card.addEventListener("pointerleave", reset, { passive: true });
      card.addEventListener("pointercancel", reset, { passive: true });
    });
  };

  initializeProjectWireframes();

  const initializeSectionNeuralDetails = () => {
    const detailConfig = [
      { id: "about", intensity: 0.28, density: 34000 },
      { id: "projects", intensity: 0.22, density: 42000 },
      { id: "research", intensity: 0.15, density: 48000 },
      { id: "patent", intensity: 0.13, density: 50000 },
      { id: "achievements", intensity: 0.14, density: 46000 },
      { id: "certifications", intensity: 0.12, density: 50000 },
      { id: "skills", intensity: 0.18, density: 44000 },
      { id: "resume", intensity: 0.14, density: 48000 },
      { id: "contact", intensity: 0.2, density: 38000 }
    ];
    const details = [];
    const pointer = { x: 0, y: 0, vx: 0, vy: 0, speed: 0, lastTime: 0 };
    const debugState = {
      pointerEvents: 0,
      sections: {}
    };
    if (new URLSearchParams(window.location.search).has("neural-debug")) {
      window.__portfolioSectionNeuralDebug = debugState;
    }
    const finePointer = window.matchMedia("(pointer: fine)");
    let frameId = null;
    let lastTime = 0;

    detailConfig.forEach((config) => {
      const section = document.getElementById(config.id);
      if (!section) return;
      const canvas = document.createElement("canvas");
      canvas.className = "section-neural-canvas";
      canvas.setAttribute("aria-hidden", "true");
      section.classList.add("has-neural-detail");
      section.prepend(canvas);
      const context = canvas.getContext("2d");
      if (!context) return;
      details.push({ section, canvas, context, config, nodes: [], width: 0, height: 0, visible: false, frames: 0, links: 0, displacement: 0 });
      debugState.sections[config.id] = { initialized: true, width: 0, height: 0, nodes: 0, links: 0, frames: 0, displacement: 0, visible: false };
    });

    if (details.length === 0) return;

    const resizeDetail = (detail) => {
      const bounds = detail.section.getBoundingClientRect();
      const width = Math.max(1, Math.round(bounds.width));
      const height = Math.max(1, Math.round(bounds.height));
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (width === detail.width && height === detail.height) return;
      detail.width = width;
      detail.height = height;
      detail.canvas.width = Math.round(width * ratio);
      detail.canvas.height = Math.round(height * ratio);
      detail.context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.max(16, Math.min(30, Math.round((width * height) / detail.config.density)));
      detail.nodes = Array.from({ length: count }, () => {
        const x = Math.random() * width;
        const y = Math.random() * height;
        return { x, y, homeX: x, homeY: y, vx: 0, vy: 0, phase: Math.random() * Math.PI * 2, radius: 0.7 + Math.random() * 0.7 };
      });
      Object.assign(debugState.sections[detail.config.id], { width, height, nodes: count });
    };

    const drawDetail = (detail, time, elapsed) => {
      resizeDetail(detail);
      const { context, nodes, width, height, config, section } = detail;
      const bounds = section.getBoundingClientRect();
      const localX = pointer.x - bounds.left;
      const localY = pointer.y - bounds.top;
      const pointerInside = finePointer.matches && localX >= 0 && localX <= width && localY >= 0 && localY <= height;
      const movement = Math.min(elapsed, 32) / 16.67;
      const radius = 145 + config.intensity * 90;
      let maxDisplacement = 0;

      context.clearRect(0, 0, width, height);
      nodes.forEach((node) => {
        const ambientX = Math.sin(time * 0.00025 + node.phase) * 4;
        const ambientY = Math.cos(time * 0.00021 + node.phase) * 3;
        node.vx += ((node.homeX + ambientX) - node.x) * 0.007 * movement;
        node.vy += ((node.homeY + ambientY) - node.y) * 0.007 * movement;
        if (pointerInside) {
          const dx = localX - node.x;
          const dy = localY - node.y;
          const distance = Math.hypot(dx, dy);
          if (distance > 0 && distance < radius) {
            const proximity = Math.pow(1 - distance / radius, 1.7) * config.intensity;
            const directionX = dx / distance;
            const directionY = dy / distance;
            const flow = Math.min(pointer.speed / 18, 1.5);
            node.vx += directionX * proximity * (0.18 + flow * 0.1) * movement;
            node.vy += directionY * proximity * (0.18 + flow * 0.1) * movement;
            node.vx += pointer.vx * proximity * 0.012 * movement;
            node.vy += pointer.vy * proximity * 0.012 * movement;
          }
        }
        node.x += node.vx * movement;
        node.y += node.vy * movement;
        node.vx *= 0.84;
        node.vy *= 0.84;
        maxDisplacement = Math.max(maxDisplacement, Math.hypot(node.x - node.homeX, node.y - node.homeY));
      });

      const linkDistance = 170 + config.intensity * 70;
      let links = 0;
      for (let first = 0; first < nodes.length; first += 1) {
        for (let second = first + 1; second < nodes.length; second += 1) {
          const a = nodes[first];
          const b = nodes[second];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance >= linkDistance) continue;
          links += 1;
          const nearPointer = pointerInside
            ? Math.max(0, 1 - Math.min(Math.hypot(a.x - localX, a.y - localY), Math.hypot(b.x - localX, b.y - localY)) / radius)
            : 0;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.strokeStyle = `rgba(83, 110, 137, ${(1 - distance / linkDistance) * (0.28 + nearPointer * 0.32)})`;
          context.lineWidth = 0.7 + nearPointer * 0.4;
          context.stroke();
        }
      }

      nodes.forEach((node) => {
        const nearPointer = pointerInside ? Math.max(0, 1 - Math.hypot(node.x - localX, node.y - localY) / radius) : 0;
        context.beginPath();
        context.arc(node.x, node.y, node.radius + 0.35 + nearPointer * 0.65, 0, Math.PI * 2);
        context.fillStyle = nearPointer > 0.1
          ? `rgba(120, 151, 181, ${0.45 + nearPointer * 0.28})`
          : "rgba(83, 110, 137, 0.46)";
        context.fill();
      });
      detail.links = links;
      detail.displacement = maxDisplacement;
      detail.frames += 1;
      Object.assign(debugState.sections[config.id], {
        links,
        frames: detail.frames,
        displacement: maxDisplacement,
        visible: detail.visible
      });
    };

    const animate = (time) => {
      if (document.hidden) {
        frameId = null;
        return;
      }
      const elapsed = lastTime ? time - lastTime : 16.67;
      details.forEach((detail) => {
        if (detail.visible) drawDetail(detail, time, elapsed);
      });
      pointer.speed *= 0.88;
      lastTime = time;
      if (!reducedMotion.matches) frameId = window.requestAnimationFrame(animate);
    };

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          entry.target.__neuralDetail.visible = entry.isIntersecting;
          debugState.sections[entry.target.id].visible = entry.isIntersecting;
        });
      }, { rootMargin: "120px 0px" })
      : null;
    details.forEach((detail) => {
      detail.section.__neuralDetail = detail;
      if (observer) observer.observe(detail.section);
      else detail.visible = true;
      resizeDetail(detail);
    });

    window.addEventListener("pointermove", (event) => {
      if (!finePointer.matches || event.pointerType === "touch") return;
      const now = performance.now();
      const interval = Math.max(8, now - pointer.lastTime || 16);
      pointer.vx = ((event.clientX - pointer.x) / interval) * 16.67;
      pointer.vy = ((event.clientY - pointer.y) / interval) * 16.67;
      pointer.speed = Math.min(32, Math.hypot(pointer.vx, pointer.vy));
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.lastTime = now;
      debugState.pointerEvents += 1;
    }, { passive: true });
    window.addEventListener("resize", () => details.forEach(resizeDetail), { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      } else if (!document.hidden && !reducedMotion.matches && frameId === null) {
        lastTime = 0;
        frameId = window.requestAnimationFrame(animate);
      }
    });
    reducedMotion.addEventListener("change", () => {
      if (reducedMotion.matches && frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
      if (!reducedMotion.matches) {
        lastTime = 0;
        frameId = window.requestAnimationFrame(animate);
      }
    });

    details.forEach((detail) => drawDetail(detail, performance.now(), 16.67));
    if (!reducedMotion.matches) frameId = window.requestAnimationFrame(animate);
  };

  initializeSectionNeuralDetails();

  const initializeDecorationEntrance = () => {
    if (decorationEntranceInitialized) return;
    decorationEntranceInitialized = true;

    const decorations = Array.from(document.querySelectorAll("#home .hero-geometry .geometry-enter"));
    if (decorations.length === 0) return;

    const storageKey = "portfolio-geometric-decoration-intro-v1";
    let hasPlayed = window.__portfolioDecorationIntroPlayed === true;
    if (!hasPlayed) {
      try {
        hasPlayed = window.sessionStorage.getItem(storageKey) === "played";
      } catch (error) {
        console.warn("Session storage is unavailable; using an in-page guard for the decoration entrance.", error);
      }
    }

    if (hasPlayed) {
      window.__portfolioDecorationIntroPlayed = true;
      return;
    }

    window.__portfolioDecorationIntroPlayed = true;
    try {
      window.sessionStorage.setItem(storageKey, "played");
    } catch (error) {
      console.warn("Unable to persist the decoration entrance for this session.", error);
    }

    if (reducedMotion.matches) return;

    const root = document.documentElement;
    const className = "portfolio-geometry-entering";
    let remaining = decorations.length;
    let fallbackTimer;

    const finish = () => {
      root.classList.remove(className);
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
    };

    decorations.forEach((decoration) => {
      decoration.addEventListener("animationend", (event) => {
        if (event.animationName !== "portfolio-geometry-enter") return;
        remaining -= 1;
        if (remaining === 0) finish();
      }, { once: true });
    });

    root.classList.add(className);
    fallbackTimer = window.setTimeout(finish, 1200);
  };

  initializeDecorationEntrance();

  const initializeNeuralNetwork = () => {
    const hero = document.getElementById("home");
    const canvas = hero && hero.querySelector(".neural-network-canvas");
    if (!hero || !(canvas instanceof HTMLCanvasElement)) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    const lowPowerDevice = typeof navigator.hardwareConcurrency === "number"
      && navigator.hardwareConcurrency <= 2;
    const particles = [];
    const trail = [];
    const ripples = [];
    const pointer = {
      x: 0, y: 0, targetX: 0, targetY: 0, vx: 0, vy: 0,
      speed: 0, influence: 0, active: false, lastMove: 0
    };
    const physics = {
      interactionRadius: 225,
      innerRadius: 58,
      restoringForce: 0.006,
      damping: 0.86,
      attraction: 0.24,
      velocityForce: 0.018,
      swirlForce: 0.008
    };
    const debugEnabled = new URLSearchParams(window.location.search).has("neural-debug");
    const debug = {
      events: 0, frames: 0, links: 0, maxDisplacement: 0,
      lastPaint: 0, panel: null
    };
    let width = 0;
    let height = 0;
    let frameId = null;
    let resizeFrameId = null;
    let lastTime = 0;

    if (debugEnabled) {
      const panel = document.createElement("output");
      panel.className = "neural-network-debug";
      panel.setAttribute("aria-live", "polite");
      panel.setAttribute("aria-label", "Neural network runtime diagnostic");
      document.body.append(panel);
      debug.panel = panel;
    }

    const paintDebug = (time) => {
      if (!debug.panel || time - debug.lastPaint < 120) return;
      debug.lastPaint = time;
      const sectionDebug = window.__portfolioSectionNeuralDebug;
      const visibleSections = sectionDebug
        ? Object.entries(sectionDebug.sections)
          .filter(([, state]) => state.visible)
          .slice(0, 2)
          .map(([id, state]) => `${id}: ${state.nodes} nodes / ${state.links} links / ${state.displacement.toFixed(1)}px`)
        : [];
      debug.panel.textContent = [
        "Neural diagnostic (remove ?neural-debug=1 to hide)",
        `pointer events: ${debug.events} | frames: ${debug.frames}`,
        `cursor speed: ${pointer.speed.toFixed(1)} | influence: ${pointer.influence.toFixed(2)}`,
        `node displacement: ${debug.maxDisplacement.toFixed(1)}px | live links: ${debug.links}`,
        sectionDebug ? `section pointer events: ${sectionDebug.pointerEvents}` : "",
        ...visibleSections,
        `reduced motion: ${prefersReducedMotion.matches ? "on (static fallback)" : "off"}`
      ].filter(Boolean).join("\n");
    };

    const createParticles = () => {
      const density = finePointer.matches && !lowPowerDevice ? 18000 : 32000;
      const count = Math.max(18, Math.min(finePointer.matches ? 64 : 32, Math.round((width * height) / density)));
      particles.length = 0;
      for (let index = 0; index < count; index += 1) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        particles.push({
          x, y, homeX: x, homeY: y,
          vx: 0, vy: 0,
          radius: 1 + Math.random() * 1.15,
          depth: 0.55 + Math.random() * 0.75,
          phase: Math.random() * Math.PI * 2,
          drift: 0.16 + Math.random() * 0.32
        });
      }
    };

    const resize = () => {
      const bounds = hero.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(bounds.width));
      const nextHeight = Math.max(1, Math.round(bounds.height));
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      createParticles();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const linkDistance = finePointer.matches ? 156 : 122;
      const pointerDistance = physics.interactionRadius;
      let liveLinks = 0;

      ripples.forEach((ripple) => {
        const opacity = Math.max(0, ripple.life / ripple.maxLife) * 0.3;
        context.beginPath();
        context.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        context.strokeStyle = `rgba(196, 221, 245, ${opacity})`;
        context.lineWidth = 0.75;
        context.stroke();
      });

      if (pointer.influence > 0.01) {
        const gradient = context.createRadialGradient(pointer.x, pointer.y, 4, pointer.x, pointer.y, pointerDistance);
        gradient.addColorStop(0, "rgba(196, 221, 245, 0.13)");
        gradient.addColorStop(0.45, "rgba(113, 155, 204, 0.045)");
        gradient.addColorStop(1, "rgba(113, 155, 204, 0)");
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(pointer.x, pointer.y, pointerDistance, 0, Math.PI * 2);
        context.fill();
      }

      for (let firstIndex = 0; firstIndex < particles.length; firstIndex += 1) {
        const first = particles[firstIndex];
        for (let secondIndex = firstIndex + 1; secondIndex < particles.length; secondIndex += 1) {
          const second = particles[secondIndex];
          const xDistance = first.x - second.x;
          const yDistance = first.y - second.y;
          const distance = Math.hypot(xDistance, yDistance);
          if (distance >= linkDistance) continue;
          liveLinks += 1;

          const firstPointerDistance = Math.hypot(first.x - pointer.x, first.y - pointer.y);
          const secondPointerDistance = Math.hypot(second.x - pointer.x, second.y - pointer.y);
          const proximity = Math.max(0, 1 - Math.min(firstPointerDistance, secondPointerDistance) / pointerDistance)
            * pointer.influence;
          const opacity = (1 - distance / linkDistance) * (0.18 + proximity * 0.52);
          context.beginPath();
          context.moveTo(first.x, first.y);
          context.lineTo(second.x, second.y);
          context.strokeStyle = proximity > 0.16
            ? `rgba(196, 221, 245, ${opacity})`
            : `rgba(145, 182, 213, ${opacity})`;
          context.lineWidth = 0.7 + proximity * 0.65;
          context.stroke();
        }
      }

      particles.forEach((particle) => {
        const distanceToPointer = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);
        const proximity = Math.max(0, 1 - distanceToPointer / pointerDistance) * pointer.influence;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius + proximity * 1.1, 0, Math.PI * 2);
        context.fillStyle = proximity > 0.08
          ? `rgba(224, 238, 255, ${0.62 + proximity * 0.33})`
          : `rgba(145, 182, 213, ${0.46 + particle.depth * 0.18})`;
        if (proximity > 0.08) {
          context.shadowBlur = 8 + proximity * 8;
          context.shadowColor = "rgba(113, 155, 204, 0.75)";
        }
        context.fill();
        context.shadowBlur = 0;
      });

      trail.forEach((point) => {
        const opacity = Math.max(0, point.life / point.maxLife) * 0.23;
        context.beginPath();
        context.arc(point.x, point.y, 1.5 + opacity * 7, 0, Math.PI * 2);
        context.fillStyle = `rgba(196, 221, 245, ${opacity})`;
        context.fill();
      });
      debug.links = liveLinks;
    };

    const update = (elapsed, time) => {
      const movement = Math.min(elapsed, 32) / 16.67;
      const interactionRadius = physics.interactionRadius;
      pointer.x += (pointer.targetX - pointer.x) * 0.26;
      pointer.y += (pointer.targetY - pointer.y) * 0.26;
      pointer.speed *= 0.9;
      pointer.influence += ((pointer.active ? 1 : 0) - pointer.influence) * 0.14;

      for (let index = ripples.length - 1; index >= 0; index -= 1) {
        const ripple = ripples[index];
        ripple.radius += 3.2 * movement;
        ripple.life -= elapsed;
        if (ripple.life <= 0) ripples.splice(index, 1);
      }
      for (let index = trail.length - 1; index >= 0; index -= 1) {
        trail[index].life -= elapsed;
        if (trail[index].life <= 0) trail.splice(index, 1);
      }

      let maxDisplacement = 0;
      particles.forEach((particle) => {
        const driftX = Math.sin(time * 0.00042 * particle.drift + particle.phase) * 15 * particle.depth;
        const driftY = Math.cos(time * 0.00036 * particle.drift + particle.phase) * 12 * particle.depth;
        particle.vx += ((particle.homeX + driftX) - particle.x) * physics.restoringForce * movement;
        particle.vy += ((particle.homeY + driftY) - particle.y) * physics.restoringForce * movement;

        if (pointer.influence > 0.01) {
          const xDistance = pointer.x - particle.x;
          const yDistance = pointer.y - particle.y;
          const distance = Math.hypot(xDistance, yDistance);
          if (distance > 0 && distance < interactionRadius) {
            const proximity = Math.pow(1 - distance / interactionRadius, 1.55) * pointer.influence;
            const directionX = xDistance / distance;
            const directionY = yDistance / distance;
            const energy = Math.min(pointer.speed / 16, 2.5);
            const attraction = proximity * (physics.attraction + energy * 0.13);
            const repulsion = distance < physics.innerRadius
              ? Math.pow(1 - distance / physics.innerRadius, 1.4) * 0.7
              : 0;
            particle.vx += directionX * (attraction - repulsion) * movement;
            particle.vy += directionY * (attraction - repulsion) * movement;
            particle.vx += pointer.vx * proximity * (physics.velocityForce + energy * 0.009) * movement;
            particle.vy += pointer.vy * proximity * (physics.velocityForce + energy * 0.009) * movement;
            particle.vx += -directionY * pointer.speed * proximity * physics.swirlForce * movement;
            particle.vy += directionX * pointer.speed * proximity * physics.swirlForce * movement;
          }
        }

        trail.forEach((point) => {
          const xDistance = point.x - particle.x;
          const yDistance = point.y - particle.y;
          const distance = Math.hypot(xDistance, yDistance);
          if (distance === 0 || distance >= 92) return;
          const proximity = Math.pow(1 - distance / 92, 2) * (point.life / point.maxLife);
          particle.vx += point.vx * proximity * 0.018 * movement;
          particle.vy += point.vy * proximity * 0.018 * movement;
        });

        particle.x += particle.vx * movement;
        particle.y += particle.vy * movement;
        particle.vx *= physics.damping;
        particle.vy *= physics.damping;
        particle.x = Math.max(-28, Math.min(width + 28, particle.x));
        particle.y = Math.max(-28, Math.min(height + 28, particle.y));
        maxDisplacement = Math.max(maxDisplacement, Math.hypot(particle.x - particle.homeX, particle.y - particle.homeY));
      });
      debug.maxDisplacement = maxDisplacement;
    };

    const animate = (time) => {
      if (document.hidden) return;
      update(lastTime ? time - lastTime : 16.67, time);
      draw();
      debug.frames += 1;
      paintDebug(time);
      lastTime = time;
      if (!prefersReducedMotion.matches) frameId = window.requestAnimationFrame(animate);
    };

    const restart = () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      lastTime = 0;
      draw();
      paintDebug(performance.now());
      if (!document.hidden && !prefersReducedMotion.matches) frameId = window.requestAnimationFrame(animate);
    };

    const movePointer = (clientX, clientY) => {
      const bounds = hero.getBoundingClientRect();
      const nextX = (clientX - bounds.left) * (width / bounds.width);
      const nextY = (clientY - bounds.top) * (height / bounds.height);
      const now = performance.now();
      const interval = Math.max(8, now - pointer.lastMove || 16);
      pointer.vx = ((nextX - pointer.targetX) / interval) * 16.67;
      pointer.vy = ((nextY - pointer.targetY) / interval) * 16.67;
      pointer.speed = Math.min(42, Math.hypot(pointer.vx, pointer.vy));
      pointer.targetX = nextX;
      pointer.targetY = nextY;
      if (!pointer.active) { pointer.x = nextX; pointer.y = nextY; }
      pointer.active = true;
      debug.events += 1;
      pointer.lastMove = now;
      trail.push({ x: nextX, y: nextY, vx: pointer.vx, vy: pointer.vy, life: 360, maxLife: 360 });
      if (trail.length > 10) trail.shift();
      if (pointer.speed > 14 && now - (ripples.lastTime || 0) > 150) {
        ripples.push({ x: nextX, y: nextY, radius: 8, life: 520, maxLife: 520 });
        ripples.lastTime = now;
      }
      if (prefersReducedMotion.matches) {
        update(16.67, now);
        draw();
        paintDebug(now);
      }
    };

    hero.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "touch") movePointer(event.clientX, event.clientY);
    }, { passive: true });
    hero.addEventListener("pointerleave", () => { pointer.active = false; }, { passive: true });
    hero.addEventListener("touchstart", (event) => {
      const touch = event.touches[0];
      if (touch) movePointer(touch.clientX, touch.clientY);
    }, { passive: true });
    hero.addEventListener("touchmove", (event) => {
      const touch = event.touches[0];
      if (touch) movePointer(touch.clientX, touch.clientY);
    }, { passive: true });
    hero.addEventListener("touchend", () => { pointer.active = false; }, { passive: true });
    window.addEventListener("resize", () => {
      if (resizeFrameId !== null) return;
      resizeFrameId = window.requestAnimationFrame(() => {
        resizeFrameId = null;
        resize();
        restart();
      });
    }, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (frameId !== null) window.cancelAnimationFrame(frameId);
        frameId = null;
      } else {
        restart();
      }
    });
    prefersReducedMotion.addEventListener("change", restart);

    resize();
    restart();
  };

  initializeNeuralNetwork();

  const aboutFlow = document.querySelector("[data-about-flow]");
  if (aboutFlow && !reducedMotion.matches) {
    if ("IntersectionObserver" in window) {
      const aboutFlowObserver = new IntersectionObserver((entries, observer) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        aboutFlow.classList.add("is-animated");
        observer.disconnect();
      }, { threshold: 0.25 });
      aboutFlowObserver.observe(aboutFlow);
    } else {
      aboutFlow.classList.add("is-animated");
    }
  }

  const carouselObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const state = activeCarousels.get(entry.target);
        if (state) {
          state.isVisible = entry.isIntersecting;
          state.syncTimer();
        }
      });
    }, { threshold: 0.1 })
    : null;

  const stopCarousel = (element, state) => {
    state.stopTimer();
    if (carouselObserver) carouselObserver.unobserve(element);
    state.abortController.abort();
    activeCarousels.delete(element);
  };

  const removalObserver = "MutationObserver" in window
    ? new MutationObserver((records) => {
      records.forEach((record) => {
        record.removedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          activeCarousels.forEach((state, element) => {
            if (node === element || node.contains(element)) stopCarousel(element, state);
          });
        });
      });
    })
    : null;

  if (removalObserver && document.body) {
    removalObserver.observe(document.body, { childList: true, subtree: true });
  }

  const initializeCarousel = (element, images) => {
    if (images.length === 0) return;

    const project = element.closest(".case-study");
    const title = project && project.querySelector("h3")
      ? project.querySelector("h3").textContent.trim()
      : "Project";

    if (!project || !title) {
      console.error(`Cannot initialize project carousel "${element.dataset.projectCarousel}": project title is missing.`);
      return;
    }

    element.setAttribute("aria-roledescription", "carousel");
    element.setAttribute("aria-label", `${title} images`);

    const stage = document.createElement("div");
    stage.className = "project-carousel-stage";
    const image = document.createElement("img");
    image.className = "project-carousel-image";
    image.id = `carousel-image-${element.dataset.projectCarousel}`;
    image.loading = "lazy";
    image.decoding = "async";
    image.hidden = true;
    const imageStatus = document.createElement("p");
    imageStatus.className = "project-carousel-image-status";
    imageStatus.setAttribute("role", "status");
    imageStatus.hidden = true;
    imageStatus.textContent = "This project image could not be loaded.";
    stage.append(image, imageStatus);

    const pagination = document.createElement("div");
    pagination.className = "project-carousel-pagination";
    pagination.setAttribute("aria-label", "Choose a project image");

    let currentIndex = 0;
    let imageRequestId = 0;
    const multipleImages = images.length > 1;
    const dots = [];

    const updatePagination = () => {
      dots.forEach((dot, index) => {
        if (index === currentIndex) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
    };

    const showImage = (index) => {
      currentIndex = (index + images.length) % images.length;
      const requestId = ++imageRequestId;
      const selectedImage = images[currentIndex];
      imageStatus.hidden = true;
      image.hidden = true;
      image.classList.remove("is-visible");

      if (!selectedImage || typeof selectedImage.src !== "string" || selectedImage.src.startsWith("/")) {
        imageStatus.hidden = false;
        imageStatus.textContent = "Add a relative image path for this project.";
        console.error(`Invalid image path in the "${element.dataset.projectCarousel}" carousel.`);
        updatePagination();
        return;
      }

      let source;
      try {
        source = new URL(selectedImage.src, document.baseURI);
      } catch (error) {
        imageStatus.hidden = false;
        console.error(`Invalid image URL in the "${element.dataset.projectCarousel}" carousel.`, error);
        updatePagination();
        return;
      }

      if (source.origin !== window.location.origin) {
        imageStatus.hidden = false;
        imageStatus.textContent = "Use a local image file for this project.";
        console.error(`Project images must use local paths: "${selectedImage.src}".`);
        updatePagination();
        return;
      }

      image.hidden = false;
      image.alt = selectedImage.alt || `${title}, image ${currentIndex + 1}`;
      image.style.objectPosition = selectedImage.position || "center";
      image.onload = () => {
        if (requestId !== imageRequestId
          || image.src !== source.href
          || !image.complete
          || image.naturalWidth === 0) return;
        imageStatus.hidden = true;
        image.classList.add("is-visible");
      };
      image.onerror = () => {
        if (requestId !== imageRequestId
          || image.src !== source.href
          || !image.complete
          || image.naturalWidth !== 0) return;
        image.hidden = true;
        imageStatus.hidden = false;
        console.error(`Unable to load project image "${selectedImage.src}".`);
      };
      image.src = source.href;

      if (image.complete && image.naturalWidth > 0) {
        requestAnimationFrame(() => {
          if (requestId !== imageRequestId || image.src !== source.href || image.naturalWidth === 0) return;
          imageStatus.hidden = true;
          image.hidden = false;
          image.classList.add("is-visible");
        });
      }
      updatePagination();
    };

    const makeControl = (direction) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `project-carousel-control project-carousel-control-${direction}`;
      button.setAttribute("aria-controls", image.id);
      button.setAttribute("aria-label", `${direction === "previous" ? "Previous" : "Next"} ${title} image`);
      button.textContent = direction === "previous" ? "←" : "→";
      stage.append(button);
      return button;
    };

    let timer = null;
    const abortController = new AbortController();
    const state = {
      abortController,
      isVisible: !carouselObserver,
      isFocused: false,
      isTouching: false,
      stopTimer: () => {
        if (timer !== null) {
          window.clearInterval(timer);
          timer = null;
        }
      },
      syncTimer: () => {
        const shouldRun = multipleImages
          && state.isVisible
          && !document.hidden
          && !state.isFocused
          && !state.isTouching;

        if (shouldRun && timer === null) {
          timer = window.setInterval(() => showImage(currentIndex + 1), 2000);
        } else if (!shouldRun) {
          state.stopTimer();
        }
      }
    };

    if (multipleImages) {
      const previous = makeControl("previous");
      const next = makeControl("next");
      previous.addEventListener("click", () => showImage(currentIndex - 1), { signal: abortController.signal });
      next.addEventListener("click", () => showImage(currentIndex + 1), { signal: abortController.signal });

      images.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "project-carousel-dot";
        dot.setAttribute("aria-label", `Show ${title} image ${index + 1} of ${images.length}`);
        dot.setAttribute("aria-controls", image.id);
        dot.addEventListener("click", () => showImage(index), { signal: abortController.signal });
        dots.push(dot);
        pagination.append(dot);
      });

      element.addEventListener("focusin", () => {
        state.isFocused = true;
        state.syncTimer();
      }, { signal: abortController.signal });
      element.addEventListener("focusout", (event) => {
        if (!element.contains(event.relatedTarget)) state.isFocused = false;
        state.syncTimer();
      }, { signal: abortController.signal });

      let touchStart = null;
      stage.addEventListener("touchstart", (event) => {
        if (event.touches.length !== 1) return;
        touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
        state.isTouching = true;
        state.syncTimer();
      }, { passive: true, signal: abortController.signal });
      stage.addEventListener("touchend", (event) => {
        const start = touchStart;
        touchStart = null;
        state.isTouching = false;
        const touch = event.changedTouches[0];
        if (start && event.changedTouches.length === 1 && touch) {
          const deltaX = touch.clientX - start.x;
          const deltaY = touch.clientY - start.y;
          if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
            showImage(currentIndex + (deltaX < 0 ? 1 : -1));
          }
        }
        state.syncTimer();
      }, { passive: true, signal: abortController.signal });
      stage.addEventListener("touchcancel", () => {
        touchStart = null;
        state.isTouching = false;
        state.syncTimer();
      }, { passive: true, signal: abortController.signal });
    }

    element.replaceChildren(stage);
    if (multipleImages) element.append(pagination);

    showImage(0);
    if (multipleImages) {
      activeCarousels.set(element, state);
      if (carouselObserver) carouselObserver.observe(element);
    }
  };

  document.querySelectorAll("[data-project-carousel]").forEach((element) => {
    const projectId = element.dataset.projectCarousel;
    if (!mediaByProject.has(projectId)) {
      console.error(`No image collection is configured for project "${projectId}".`);
      return;
    }
    initializeCarousel(element, mediaByProject.get(projectId));
  });

  const syncCarouselTimers = () => {
    activeCarousels.forEach((state) => state.syncTimer());
  };
  document.addEventListener("visibilitychange", syncCarouselTimers);
  window.addEventListener("pagehide", () => {
    activeCarousels.forEach((state) => state.stopTimer());
  });
  window.addEventListener("pageshow", syncCarouselTimers);

  const nav = document.getElementById("primary-nav");
  const toggle = document.getElementById("nav-toggle");
  const moreNav = document.querySelector(".nav-more");
  const moreToggle = document.getElementById("nav-more-toggle");

  if (nav && toggle) {
    const mobile = window.matchMedia("(max-width: 1200px)");

    const closeMoreNavigation = () => {
      if (!moreNav || !moreToggle) return;
      moreNav.classList.remove("is-open");
      moreToggle.setAttribute("aria-expanded", "false");
    };

    const setMoreNavigation = (expanded) => {
      if (!moreNav || !moreToggle) return;
      moreNav.classList.toggle("is-open", expanded);
      moreToggle.setAttribute("aria-expanded", String(expanded));
    };

    const syncNavigation = () => {
      toggle.hidden = !mobile.matches;
      if (!mobile.matches) {
        nav.hidden = false;
        toggle.setAttribute("aria-expanded", "false");
        closeMoreNavigation();
      } else {
        nav.hidden = toggle.getAttribute("aria-expanded") !== "true";
      }
    };

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      toggle.setAttribute("aria-label", expanded ? "Open navigation menu" : "Close navigation menu");
      nav.hidden = expanded;
    });

    nav.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement && mobile.matches) {
        closeMoreNavigation();
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation menu");
        nav.hidden = true;
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && moreNav && moreNav.classList.contains("is-open")) {
        closeMoreNavigation();
        moreToggle.focus();
      } else if (event.key === "Escape" && mobile.matches && !nav.hidden) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation menu");
        nav.hidden = true;
        toggle.focus();
      }
    });

    if (moreNav && moreToggle) {
      moreToggle.addEventListener("click", () => {
        setMoreNavigation(moreToggle.getAttribute("aria-expanded") !== "true");
      });

      moreNav.addEventListener("focusout", () => {
        window.setTimeout(() => {
          if (!moreNav.contains(document.activeElement)) closeMoreNavigation();
        }, 0);
      });
    }

    mobile.addEventListener("change", syncNavigation);
    syncNavigation();
  }

  const sections = document.querySelectorAll("[data-nav-section]");
  const links = document.querySelectorAll("#primary-nav a[href^='#']");

  if ("IntersectionObserver" in window && sections.length && links.length) {
    const linkById = new Map(
      Array.from(links, (link) => [link.getAttribute("href").slice(1), link])
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;

        links.forEach((link) => link.removeAttribute("aria-current"));
        const activeLink = linkById.get(visible.target.id);
        if (activeLink) activeLink.setAttribute("aria-current", "location");
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: [0, 0.2, 0.5, 0.8] }
    );

    sections.forEach((section) => observer.observe(section));
  }
})();
