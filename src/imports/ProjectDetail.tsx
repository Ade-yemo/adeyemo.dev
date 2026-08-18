import { useParams, Link, Navigate } from "react-router";
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ArrowLeft, Github, ExternalLink } from 'lucide-react';
import { projects } from './Home';
import ProjectGallery, { GalleryItem } from "../components/ProjectGallery";

const projectDetails = {
  1: {
    fullDescription: "Developed a complete autonomous flight control system from the ground up, featuring a custom ESP32-based flight controller with advanced stabilization algorithms and autonomous mission planning capabilities. The system integrates MAVLink protocol for telemetry and command transmission, enabling seamless communication with ground control stations.",
    challenge: "Creating a robust, low-latency flight control system capable of autonomous navigation while maintaining stable flight characteristics across various environmental conditions. The main technical hurdles included achieving real-time sensor fusion, tuning PID controllers for optimal stability without oscillation, and implementing reliable fail-safe mechanisms.",
    technologies: [
      "ESP32 Microcontroller",
      "MPU6050 IMU",
      "PID Control Systems",
      "MAVLink Protocol",
      "ArduPilot SITL",
      "Pymavlink",
      "Python",
      "C++",
      "MATLAB/Simulink",
      "ESC Calibration",
      "Optical Flow Sensors"
    ],
    role: "Lead Developer & Systems Engineer",
    specifications: [
      { label: "Flight Controller", value: "Custom ESP32-based FCU" },
      { label: "IMU Sensor", value: "MPU6050 6-DOF" },
      { label: "Control Loop Frequency", value: "500Hz" },
      { label: "Telemetry Protocol", value: "MAVLink v2.0" },
      { label: "Positioning", value: "GPS + Optical Flow" },
      { label: "Flight Modes", value: "Stabilize, Alt-Hold, Auto, Guided" }
    ],
    implementation: [
      {
        title: "Flight Controller Development",
        details: "Built a custom flight control unit using ESP32 microcontroller with dual-core architecture. Implemented sensor fusion algorithms combining gyroscope and accelerometer data from MPU6050 using complementary filter for attitude estimation. Developed interrupt-driven sensor reading routines achieving 500Hz update rate for stable control."
      },
      {
        title: "PID Stabilization System",
        details: "Implemented cascaded PID control loops for roll, pitch, and yaw axes. Utilized MATLAB/Simulink for initial simulation and parameter tuning before hardware deployment. Developed auto-tuning algorithms based on Ziegler-Nichols method, achieving stable flight with minimal overshoot (< 5%) and settling time under 0.5 seconds."
      },
      {
        title: "Autonomous Navigation",
        details: "Integrated pymavlink library for autonomous mission execution. Programmed complex flight patterns including hover-in-place, geometric path following (triangle, square), and aerobatic maneuvers (barrel roll). Implemented waypoint navigation with position hold accuracy within ±2 meters using GPS feedback."
      },
      {
        title: "MAVLink Telemetry",
        details: "Established bidirectional communication with ground station using MAVLink protocol. Developed custom Python scripts for real-time telemetry visualization, logging flight parameters at 10Hz. Implemented packet analysis tools for debugging communication issues and optimizing data transmission bandwidth."
      }
    ],
    challenges: [
      {
        problem: "Motor synchronization and ESC calibration issues causing unstable flight",
        solution: "Developed systematic ESC calibration procedure and implemented motor output linearization. Added telemetry monitoring for individual motor RPMs to detect and compensate for asymmetries in real-time."
      },
      {
        problem: "High-frequency vibrations from motors interfering with IMU readings",
        solution: "Designed soft-mounting system for flight controller using vibration dampening materials. Implemented digital low-pass filter in software (cutoff at 50Hz) to remove high-frequency noise while preserving control responsiveness."
      },
      {
        problem: "GPS drift causing position errors in autonomous mode",
        solution: "Integrated optical flow sensor for visual odometry to complement GPS positioning. Implemented sensor fusion using extended Kalman filter, improving position hold accuracy from ±5m to ±2m."
      }
    ],
    outcomes: [
      "Successfully achieved stable autonomous hover with position drift < 2 meters",
      "Executed complex flight patterns including 3D maneuvers with high precision",
      "Reduced PID tuning time by 70% using MATLAB simulation and auto-tuning algorithms",
      "Achieved 99.8% MAVLink packet delivery rate over 500+ meter range",
      "Developed comprehensive flight test framework reducing debugging time by 60%"
    ],
    metrics: [
      { label: "Flight Stability", value: "95%", description: "Successful stable flights" },
      { label: "Control Latency", value: "< 5ms", description: "Sensor to motor output" },
      { label: "Position Accuracy", value: "±2m", description: "GPS + Optical flow fusion" },
      { label: "Flight Time", value: "~15 min", description: "With 2200mAh 3S LiPo" }
    ],
    futureWork: [
      "Implement computer vision for obstacle detection and avoidance",
      "Develop adaptive control systems for wind compensation",
      "Add LTE connectivity for long-range telemetry beyond RC limits",
      "Integrate machine learning for autonomous landing zone detection"
    ],
    gallery: [
      { type: "image", src: "/images/climate.jpg", caption: "Webserver UI" },
      { type: "video", src: "/videos/door-demo.mp4", caption: "Live demo" },
    ] as GalleryItem[],
    github: null,
    demo: null
  },
  2: {
    fullDescription: "Built an advanced machine learning platform for financial market prediction across cryptocurrency, forex, and stock markets. The system implements ensemble learning techniques combining Random Forest, XGBoost, and Gradient Boosting models with regime-specific optimization. Features include automated signal generation with dynamic risk management, real-time market analysis using 100+ technical indicators, and integration with trading platforms for automated execution.",
    challenge: "Developing accurate predictive models that can adapt to different market regimes (trending, ranging, volatile) while generating actionable trading signals with dynamic risk management. Markets are non-stationary and highly stochastic, making traditional ML approaches ineffective. The key challenges included feature engineering from raw OHLCV data, avoiding overfitting on historical data, and creating a robust backtesting framework that accounts for transaction costs and slippage.",
    technologies: [
      "Python",
      "MATLAB",
      "Random Forest",
      "XGBoost",
      "Gradient Boosting",
      "Pandas & NumPy",
      "Scikit-learn",
      "TA-Lib (Technical Analysis)",
      "Binance API",
      "Telegram Bot API",
      "Matplotlib/Plotly",
      "SQLite Database",
      "asyncio for real-time processing"
    ],
    role: "ML Engineer & Quantitative Developer",
    specifications: [
      { label: "Asset Classes", value: "Crypto, Forex, Stocks" },
      { label: "Technical Indicators", value: "100+ indicators" },
      { label: "ML Models", value: "Ensemble (RF, XGBoost, GB)" },
      { label: "Signal Types", value: "Buy, Sell, Wait" },
      { label: "Backtesting Engine", value: "Custom vectorized framework" },
      { label: "Trading Pairs", value: "All Binance pairs supported" }
    ],
    implementation: [
      {
        title: "Feature Engineering Pipeline",
        details: "Developed comprehensive feature extraction system processing raw OHLCV data into 100+ technical indicators including momentum (RSI, MACD, Stochastic), trend (EMA, SMA, ADX), volatility (Bollinger Bands, ATR), and volume indicators. Implemented multi-timeframe analysis incorporating features from 5m, 15m, 1h, 4h, and 1D timeframes. Created custom indicators based on market microstructure and orderbook dynamics."
      },
      {
        title: "Regime Detection System",
        details: "Built market regime classifier using unsupervised learning (K-means clustering) to identify trending, ranging, and high-volatility market conditions. Trained separate ensemble models for each regime, significantly improving prediction accuracy. Implemented regime-switching logic that dynamically selects appropriate model based on current market state."
      },
      {
        title: "Ensemble Model Architecture",
        details: "Combined Random Forest, XGBoost, and Gradient Boosting models using weighted voting mechanism. Performed hyperparameter optimization using Bayesian optimization (Optuna library) across 50+ hyperparameters. Implemented walk-forward validation to prevent look-ahead bias, training on rolling 6-month windows and validating on next month."
      },
      {
        title: "Dynamic Risk Management",
        details: "Developed adaptive position sizing algorithm using Kelly Criterion modified for ML prediction confidence scores. Implemented dynamic stop-loss and take-profit calculations based on ATR (Average True Range) and market volatility. Created risk-adjusted signal generation that factors in current portfolio exposure and drawdown limits."
      },
      {
        title: "Backtesting Framework",
        details: "Built vectorized backtesting engine processing 5+ years of historical data across multiple assets in seconds. Accounted for realistic trading costs including exchange fees (0.1%), slippage (0.05%), and bid-ask spread. Implemented detailed performance analytics calculating Sharpe ratio, maximum drawdown, win rate, profit factor, and more."
      },
      {
        title: "Real-time Trading Dashboard",
        details: "Created GUI application using PyQt5 displaying real-time predictions, active positions, P&L, and risk metrics. Integrated live market data feeds via WebSocket connections to Binance. Implemented alert system pushing high-confidence signals to Telegram bot for mobile notifications."
      }
    ],
    challenges: [
      {
        problem: "Overfitting on historical data leading to poor live performance",
        solution: "Implemented robust cross-validation using time-series splits and walk-forward analysis. Added regularization techniques and reduced model complexity. Used out-of-sample testing on unseen data from different market cycles."
      },
      {
        problem: "Model degradation over time as market dynamics change",
        solution: "Developed automated retraining pipeline that retrains models weekly on rolling data windows. Implemented model performance monitoring with automatic switching to conservative mode when accuracy drops below threshold."
      },
      {
        problem: "Extreme class imbalance (buy/sell/wait signals)",
        solution: "Applied SMOTE (Synthetic Minority Oversampling) technique for training data balancing. Implemented class weights in loss functions and used stratified sampling to ensure representative training batches."
      }
    ],
    outcomes: [
      "Achieved 67% directional accuracy on out-of-sample cryptocurrency data",
      "Backtested Sharpe ratio of 2.1 across 100+ trading pairs over 3-year period",
      "Reduced maximum drawdown to 15% through dynamic risk management",
      "Generated 1000+ high-confidence signals with 72% win rate in live testing",
      "Processed and analyzed 50TB+ of historical market data across all Binance pairs"
    ],
    metrics: [
      { label: "Prediction Accuracy", value: "67%", description: "Directional accuracy (out-of-sample)" },
      { label: "Sharpe Ratio", value: "2.1", description: "Risk-adjusted returns (backtest)" },
      { label: "Max Drawdown", value: "15%", description: "Worst peak-to-trough decline" },
      { label: "Win Rate", value: "72%", description: "Profitable trades %" }
    ],
    futureWork: [
      "Integrate sentiment analysis from Twitter and Reddit using NLP",
      "Implement deep learning models (LSTM, Transformer) for time-series forecasting",
      "Add orderflow analysis and level 2 market depth data",
      "Develop multi-asset portfolio optimization and correlation analysis",
      "Create automated hedging strategies for risk mitigation"
    ],
    gallery: [
      { type: "image", src: "/images/climate.jpg", caption: "Webserver UI" },
      { type: "video", src: "/videos/door-demo.mp4", caption: "Live demo" },
    ] as GalleryItem[],
    github: null,
    demo: null
  },
  3: {
    fullDescription: "Developed an AI-powered early warning system for natural disaster prediction using advanced machine learning techniques. The system processes environmental data from Lagos weather stations to forecast eight distinct disaster categories including floods, heatwaves, droughts, and severe storms. Utilizes ensemble learning combining LSTM neural networks for temporal forecasting with Random Forest and XGBoost for classification, plus Isolation Forest for anomaly detection to identify unusual patterns that may precede disaster events.",
    challenge: "Creating a reliable early warning system that can detect anomalous patterns in environmental data and accurately forecast potential disaster events with sufficient lead time for preventive action. Weather systems are chaotic and influenced by countless variables, making long-term prediction extremely difficult. Challenges included handling missing/noisy sensor data, managing class imbalance (disasters are rare events), and achieving prediction accuracy high enough for real-world deployment where false alarms erode trust.",
    technologies: [
      "Python",
      "LSTM Neural Networks",
      "Isolation Forest",
      "Random Forest",
      "XGBoost",
      "Pandas & NumPy",
      "Scikit-learn",
      "TensorFlow/Keras",
      "Matplotlib/Seaborn",
      "SHAP (model interpretability)",
      "Data preprocessing pipelines"
    ],
    role: "Data Scientist & ML Engineer",
    specifications: [
      { label: "Dataset", value: "Lagos weather data (10+ years)" },
      { label: "Disaster Categories", value: "8 types (flood, drought, etc.)" },
      { label: "Prediction Horizon", value: "7-30 days ahead" },
      { label: "Model Architecture", value: "Ensemble (LSTM + RF + XGBoost)" },
      { label: "Anomaly Detection", value: "Isolation Forest" },
      { label: "Features", value: "50+ environmental parameters" }
    ],
    implementation: [
      {
        title: "Data Collection & Preprocessing",
        details: "Aggregated 10+ years of historical weather data from Lagos meteorological stations including temperature, humidity, rainfall, pressure, wind speed/direction, and solar radiation. Implemented robust preprocessing pipeline handling missing values using forward-fill and interpolation, outlier detection using statistical methods, and feature scaling using StandardScaler for neural network inputs."
      },
      {
        title: "Feature Engineering",
        details: "Created 50+ engineered features including rolling statistics (7-day, 14-day, 30-day moving averages), rate-of-change indicators, seasonal decomposition components, and lagged variables. Developed domain-specific features like cumulative rainfall deficit for drought prediction and soil saturation indices for flood forecasting. Applied feature selection using correlation analysis and recursive feature elimination."
      },
      {
        title: "LSTM Time Series Forecasting",
        details: "Designed multi-layer LSTM architecture with 3 stacked LSTM layers (128, 64, 32 units) for capturing long-term temporal dependencies in weather patterns. Used 30-day sequence length as input to predict next 7-30 days. Implemented attention mechanism to focus on most relevant historical periods. Achieved RMSE of 2.1°C for temperature and 3.2mm for rainfall predictions."
      },
      {
        title: "Disaster Classification Models",
        details: "Trained ensemble of Random Forest and XGBoost classifiers for each disaster category. Used class weights and SMOTE oversampling to handle severe class imbalance (disasters < 5% of data). Performed hyperparameter tuning using RandomizedSearchCV across 100+ combinations. Combined model predictions using stacked generalization with logistic regression meta-learner."
      },
      {
        title: "Anomaly Detection Pipeline",
        details: "Implemented Isolation Forest algorithm to detect unusual weather patterns that deviate from historical norms, serving as early warning indicators. Configured contamination parameter at 0.02 (2% anomalies) based on historical disaster frequency. Developed anomaly scoring system combining statistical distance measures with model uncertainty estimates."
      },
      {
        title: "Risk Scoring & Alerting System",
        details: "Created multi-level risk classification system (Low, Moderate, High, Extreme) based on prediction confidence, anomaly scores, and historical precedent analysis. Implemented automated alert generation with severity-based notification triggers. Developed dashboard visualizing current risk levels, 30-day forecasts, and historical patterns for decision-maker situational awareness."
      }
    ],
    challenges: [
      {
        problem: "Severe class imbalance with disasters representing < 5% of dataset",
        solution: "Applied SMOTE for synthetic minority sample generation, implemented class-weighted loss functions, and used stratified sampling. Created separate models for each disaster type rather than multi-class classification to better handle imbalance."
      },
      {
        problem: "Missing and inconsistent sensor data from weather stations",
        solution: "Developed robust imputation strategy using KNN imputation for short gaps and seasonal decomposition for longer gaps. Implemented data quality scoring to weight reliable measurements higher in model training."
      },
      {
        problem: "Capturing non-linear relationships between environmental variables",
        solution: "Used ensemble approach combining linear (Random Forest) and non-linear (XGBoost with tree depth 10) models. Added polynomial features and interaction terms to capture complex variable relationships."
      }
    ],
    outcomes: [
      "Achieved 84% accuracy in disaster prediction with 7-day lead time",
      "Reduced false positive rate to 12% while maintaining 91% recall for critical events",
      "Successfully predicted 9 out of 10 major flood events in validation period",
      "Provided 2-4 weeks advance warning for gradual-onset disasters (drought, heatwave)",
      "Developed interpretable model using SHAP values to explain predictions to stakeholders"
    ],
    metrics: [
      { label: "Prediction Accuracy", value: "84%", description: "7-day ahead forecasts" },
      { label: "Recall (Critical Events)", value: "91%", description: "Severe disaster detection" },
      { label: "False Positive Rate", value: "12%", description: "False alarm frequency" },
      { label: "Lead Time", value: "7-30 days", description: "Advance warning period" }
    ],
    futureWork: [
      "Integrate satellite imagery and remote sensing data for enhanced predictions",
      "Implement real-time data streaming from IoT weather sensor networks",
      "Add socioeconomic factors and population density for impact assessment",
      "Develop mobile app for public disaster preparedness alerts",
      "Create climate change scenario modeling for long-term risk assessment"
    ],
    gallery: [
      { type: "image", src: "/images/climate.jpg", caption: "Webserver UI" },
      { type: "video", src: "/videos/door-demo.mp4", caption: "Live demo" },
    ] as GalleryItem[],
    
    github: null,
    demo: null
  },
  4: {
  fullDescription: "Comprehensive collection of embedded systems and IoT projects centered around ESP32, ESP32-C3, and ESP8266 microcontrollers. The projects demonstrate expertise in wireless communication, autonomous robotics, drone telemetry, web-based control systems, cellular communication, sensor integration, and real-time embedded software. Applications include autonomous drone subsystems, MAVLink telemetry interfaces, optical-flow-based navigation, GSM communication, ESP-NOW wireless control, OTA firmware updates, and responsive browser-based device management.",

  challenge: "Developing reliable real-time embedded systems capable of operating autonomously while maintaining low communication latency, robust sensor integration, and dependable wireless connectivity. Major engineering challenges included optical flow velocity estimation, MAVLink packet decoding, wireless telemetry, GSM communication reliability, OTA update safety, I2C troubleshooting, and PID tuning for stable autonomous flight.",

  technologies: [
    "ESP32",
    "ESP32-C3 SuperMini",
    "ESP8266",
    "Arduino Framework",
    "ESP-IDF",
    "FreeRTOS",
    "ESP-NOW",
    "WiFi",
    "WebSocket",
    "ArduinoOTA",
    "SIM800L GSM",
    "MAVLink Protocol",
    "UART",
    "I2C",
    "SPI",
    "PWM",
    "HTML/CSS/JavaScript",
    "AsyncWebServer",
    "SPIFFS/LittleFS"
  ],

  role: "Embedded Systems & IoT Developer",

  specifications: [
    { label: "Primary Controllers", value: "ESP32, ESP32-C3, ESP8266" },
    { label: "Wireless Protocols", value: "WiFi, ESP-NOW, GSM" },
    { label: "Flight Communication", value: "MAVLink Telemetry" },
    { label: "Sensor Interfaces", value: "UART, SPI, I2C, ADC, PWM" },
    { label: "Firmware Updates", value: "OTA" },
    { label: "Applications", value: "IoT, Robotics, Drone Systems" }
  ],

  implementation: [

    {
      title: "Drone Telemetry & MAVLink Interface",
      details: "Developed ESP32-based interfaces capable of receiving, decoding, and displaying MAVLink telemetry data from ArduPilot flight controllers. Parsed GPS, attitude, optical flow, battery, RC channels, EKF, and system status messages while creating debugging utilities for analyzing raw MAVLink payloads and validating packet structures."
    },

    {
      title: "Optical Flow Navigation System",
      details: "Integrated optical flow sensors with distance sensors for autonomous drone positioning. Developed algorithms to calculate horizontal velocity using optical flow measurements and altitude information. Investigated scaling factors, sensor calibration, and velocity estimation to improve indoor position hold accuracy."
    },

    {
      title: "ESP32 Web-Based Drone Dashboard",
      details: "Designed browser-based monitoring dashboards hosted directly on ESP32, displaying real-time telemetry, sensor values, and system status over WiFi. Built responsive HTML/CSS/JavaScript interfaces capable of communicating with the microcontroller without requiring additional software installation."
    },

    {
      title: "ESP32-C3 Web-Controlled Servo Platform",
      details: "Developed a WiFi-controlled servo system using AsyncWebServer and WebSocket communication. Built responsive browser controls enabling real-time servo positioning with minimal latency while maintaining non-blocking firmware architecture."
    },

    {
      title: "ESP-NOW Wireless Remote System",
      details: "Implemented ultra-low latency peer-to-peer communication between ESP32/ESP8266 devices using ESP-NOW. Built wireless remote control applications requiring no WiFi router while optimizing packet reliability and minimizing transmission delays."
    },

    {
      title: "OTA Firmware Update Framework",
      details: "Implemented wireless firmware update capability using ArduinoOTA, allowing firmware upgrades without physical USB access. Added integrity verification, authentication, and safe reboot procedures for reliable remote maintenance."
    },

    {
      title: "SIM800L GSM Communication",
      details: "Integrated SIM800L GSM modules using AT commands for SMS communication, network registration, signal monitoring, and remote device control. Built command parsing routines supporting multiple remote operations through authenticated SMS commands."
    },

    {
      title: "ESP32 Internet Gateway & Proxy Experiments",
      details: "Investigated architectures allowing ESP32-based systems to provide remote web access through external cellular modules. Explored proxy server concepts, remote dashboard hosting, and Internet connectivity for embedded monitoring applications."
    },

    {
      title: "Embedded Sensor Integration",
      details: "Integrated multiple embedded peripherals using UART, SPI, I2C, ADC, interrupts, timers, and PWM. Developed reusable sensor drivers and debugging utilities for reliable communication with IMUs, optical flow sensors, distance sensors, and other peripherals."
    }

  ],

  challenges: [

    {
      problem: "Accurate velocity estimation using optical flow sensors",
      solution: "Developed mathematical models combining optical flow readings with altitude measurements to calculate real-world ground velocity while accounting for sensor scaling, frame rate, and distance corrections."
    },

    {
      problem: "Decoding raw MAVLink packets",
      solution: "Built debugging tools capable of inspecting MAVLink payload bytes, identifying message fields, and validating parsed telemetry against expected packet structures during flight testing."
    },

    {
      problem: "Yaw drift during autonomous flight",
      solution: "Analyzed PID tuning parameters and adjusted proportional, integral, and derivative gains to reduce yaw drift while maintaining stable flight characteristics."
    },

    {
      problem: "ESP32 instability during WiFi transmission",
      solution: "Resolved brownout issues through improved power supply design, adequate decoupling capacitors, and watchdog-based recovery mechanisms."
    },

    {
      problem: "I2C communication failures",
      solution: "Diagnosed pull-up resistor conflicts, optimized bus configuration, and developed I2C scanning tools for rapid sensor debugging."
    }

  ],

  outcomes: [
    "Developed multiple reusable ESP32 embedded software architectures.",
    "Successfully integrated MAVLink telemetry with ESP32-based monitoring systems.",
    "Built real-time web dashboards for embedded device monitoring.",
    "Implemented reliable OTA firmware update capability.",
    "Created reusable sensor integration libraries for embedded projects.",
    "Developed low-latency ESP-NOW wireless communication systems.",
    "Improved autonomous drone navigation using optical flow and ranging sensors."
  ],

  metrics: [
    { label: "Wireless Latency", value: "<50 ms", description: "ESP-NOW communication" },
    { label: "Telemetry", value: "Real-Time", description: "MAVLink data monitoring" },
    { label: "Firmware Updates", value: "OTA", description: "Wireless deployment" },
    { label: "Applications", value: "8+", description: "Embedded systems completed" }
  ],

  futureWork: [
    "Implement encrypted MAVLink communication.",
    "Develop cloud-connected IoT dashboards with remote monitoring.",
    "Integrate AI-assisted obstacle avoidance on ESP32-S3.",
    "Expand autonomous drone capabilities using sensor fusion.",
    "Develop reusable embedded middleware for robotics projects.",
    "Implement secure remote firmware management for distributed devices."
  ],
  gallery: [
      { type: "image", src: "/images/climate.jpg", caption: "Webserver UI" },
      { type: "video", src: "/videos/door-demo.mp4", caption: "Live demo" },
  ] as GalleryItem[],
  github: null,
  demo: null
  },
  5: {
  fullDescription: "Designed and developed a Webserver-Controlled Automatic Door System powered by an ESP32-C3 SuperMini. The microcontroller hosts an embedded web server, allowing users connected to the same Wi-Fi network to remotely operate the automatic door through a responsive browser interface. The project demonstrates embedded systems development, wireless networking, real-time control, and hardware-software integration using a lightweight IoT architecture.",

  challenge: "Developing a reliable embedded access control system capable of hosting its own web server while simultaneously managing real-time door actuation. Key engineering challenges included maintaining stable Wi-Fi connectivity, ensuring responsive browser communication, coordinating actuator movement with user commands, and designing firmware that remained responsive without blocking network operations.",

  technologies: [
    "ESP32-C3 SuperMini",
    "Arduino Framework",
    "C++",
    "Embedded Web Server",
    "Wi-Fi",
    "HTML",
    "CSS",
    "JavaScript",
    "GPIO",
    "PWM",
    "Servo Motor Control"
  ],

  role: "Embedded Systems Developer",

  specifications: [
    { label: "Microcontroller", value: "ESP32-C3 SuperMini" },
    { label: "Control Method", value: "Embedded Web Server" },
    { label: "Network", value: "Wi-Fi (Local Network)" },
    { label: "User Interface", value: "Responsive HTML/CSS/JavaScript" },
    { label: "Door Actuation", value: "Servo Motor" },
    { label: "Programming Language", value: "C++ (Arduino)" }
  ],

  implementation: [
    {
      title: "Embedded Web Server",
      details: "Configured the ESP32-C3 SuperMini to host an embedded web server, allowing users connected to the local Wi-Fi network to access a browser-based interface without requiring additional servers or cloud infrastructure."
    },
    {
      title: "Browser-Based Door Control",
      details: "Developed a responsive web interface using HTML, CSS, and JavaScript that enables users to remotely open and close the automatic door from smartphones, tablets, and desktop computers."
    },
    {
      title: "Servo Motor Integration",
      details: "Implemented PWM-based servo motor control to automate door movement. The firmware translates browser commands into accurate servo positioning for reliable opening and closing operations."
    },
    {
      title: "Wi-Fi Communication",
      details: "Integrated wireless networking capabilities allowing the ESP32-C3 to simultaneously manage HTTP requests and hardware control while maintaining responsive operation."
    },
    {
      title: "Real-Time Status Feedback",
      details: "Implemented dynamic status updates on the web interface, allowing users to monitor the current operating state of the automatic door during system operation."
    },
    {
      title: "Embedded Firmware Architecture",
      details: "Developed modular firmware separating networking, user interface handling, and actuator control, improving maintainability and simplifying future feature expansion."
    }
  ],

  challenges: [
    {
      problem: "Maintaining responsive web server performance while controlling hardware.",
      solution: "Designed non-blocking firmware routines that allowed the ESP32-C3 to continue serving browser requests while simultaneously controlling the servo motor."
    },
    {
      problem: "Reliable wireless communication between the browser and embedded device.",
      solution: "Optimized Wi-Fi configuration and request handling to minimize latency and ensure dependable command execution."
    },
    {
      problem: "Synchronizing user commands with door movement.",
      solution: "Implemented software state management to prevent conflicting commands during active door movement and improve operational reliability."
    }
  ],

  outcomes: [
    "Successfully developed a fully functional web-controlled automatic door system.",
    "Demonstrated embedded web hosting directly on an ESP32-C3 SuperMini.",
    "Integrated wireless networking with real-time electromechanical control.",
    "Built a responsive browser interface requiring no external software installation.",
    "Created a scalable embedded architecture suitable for future smart home and IoT automation projects."
  ],

  metrics: [
    {
      label: "Microcontroller",
      value: "ESP32-C3 SuperMini",
      description: "Primary embedded controller"
    },
    {
      label: "Connectivity",
      value: "Wi-Fi (Local Network)",
      description: "Local browser access"
    },
    {
      label: "Control Interface",
      value: "Embedded Web Server",
      description: "Hosted directly on ESP32"
    },
    {
      label: "Application",
      value: "Automatic Door Control",
      description: "Real-time browser operation"
    }
  ],

  futureWork: [
    "Implement user authentication for secure access.",
    "Add OTA firmware update capability.",
    "Integrate door position sensors for closed-loop control.",
    "Support remote Internet access through cloud connectivity.",
    "Add notification and logging features for access monitoring."
  ],
  gallery: [
      { type: "image", src: "/images/climate.jpg", caption: "Webserver UI" },
      { type: "video", src: "/videos/door-demo.mp4", caption: "Live demo" },
  ] as GalleryItem[],
  github: null,
  demo: null
  },
  6: {
  fullDescription: "Designed and developed an autonomous line-following robot capable of navigating predefined tracks using infrared sensing, Ackermann steering geometry, and real-time embedded control. The system was built around an Arduino-based control architecture that continuously processes sensor feedback to determine steering corrections while maintaining stable forward motion. The project evolved further through iterative track testing, sensor calibration, and the integration of ultrasonic obstacle detection, resulting in a more reliable autonomous mobile robot capable of adapting to dynamic environments.",

  challenge: "The primary challenge was developing a navigation system capable of accurately following complex tracks while maintaining smooth steering and reliable sensor performance. This required balancing sensor sensitivity, steering response, and motor control to minimize oscillations and prevent loss of the guide path. An additional engineering challenge involved extending the robot with obstacle detection without compromising its ability to continuously track the line.",

  technologies: [
    "Arduino",
    "C++",
    "Infrared (IR) Sensors",
    "Ultrasonic Sensor",
    "Ackermann Steering",
    "Embedded Systems",
    "Motor Driver",
    "DC Motors",
    "PWM",
    "Real-Time Control"
  ],

  role: "Embedded Robotics Developer",

  specifications: [
    { label: "Controller", value: "Arduino" },
    { label: "Programming Language", value: "C++" },
    { label: "Navigation Method", value: "Infrared Line Tracking" },
    { label: "Steering System", value: "Ackermann Steering Geometry" },
    { label: "Obstacle Detection", value: "Ultrasonic Sensor" },
    { label: "Motion Control", value: "PWM Motor Control" }
  ],

  implementation: [
    {
      title: "Autonomous Line Tracking",
      details: "Developed the embedded control algorithm responsible for continuously interpreting infrared sensor readings and converting them into steering decisions. The robot dynamically corrected its trajectory in real time, allowing it to maintain accurate path following across straight sections and curved tracks."
    },
    {
      title: "Infrared Sensor Calibration",
      details: "Configured and calibrated multiple IR sensors to reliably distinguish the guide line from surrounding surfaces under varying lighting conditions. Sensor thresholds were refined through repeated testing to improve tracking consistency and reduce false detections."
    },
    {
      title: "Ackermann Steering Integration",
      details: "Implemented an Ackermann steering mechanism to produce smoother and more realistic turning behaviour compared to differential steering. Steering angles were coordinated with sensor feedback to improve cornering stability and reduce overshoot."
    },
    {
      title: "Embedded Motion Control",
      details: "Developed embedded C++ firmware using the Arduino framework to coordinate sensor acquisition, steering decisions, and motor control. PWM-based speed regulation ensured stable movement while maintaining responsive navigation."
    },
    {
      title: "Obstacle Detection and Avoidance",
      details: "Extended the navigation system by integrating an ultrasonic distance sensor capable of detecting obstacles positioned along the robot's path. The firmware was modified to respond appropriately by interrupting forward motion and executing avoidance behaviour before safely returning to line tracking."
    },
    {
      title: "Track Testing and Performance Optimization",
      details: "Evaluated robot performance across multiple track layouts containing straight paths, sharp bends, and varying widths. Iterative tuning of sensor positioning, steering response, and motor speed significantly improved navigation accuracy and overall system reliability."
    }
  ],

  challenges: [
    {
      problem: "Maintaining accurate line tracking through sharp bends without excessive oscillation.",
      solution: "Optimized sensor placement, refined steering correction algorithms, and adjusted PWM motor speeds to produce smoother trajectory corrections."
    },
    {
      problem: "Reliable detection of the guide line under different lighting conditions.",
      solution: "Performed extensive infrared sensor calibration and threshold tuning to minimize false readings and improve consistency."
    },
    {
      problem: "Integrating obstacle detection while preserving autonomous navigation.",
      solution: "Implemented modular control logic that prioritized ultrasonic obstacle detection before seamlessly returning control to the line-following algorithm after the path was cleared."
    }
  ],

  outcomes: [
    "Successfully developed a fully autonomous line-following robot.",
    "Achieved reliable navigation using real-time infrared sensor feedback.",
    "Implemented Ackermann steering for smoother and more stable path tracking.",
    "Integrated ultrasonic obstacle detection to improve autonomous operation.",
    "Demonstrated embedded software, sensor integration, motion control, and robotic systems engineering within a complete autonomous robotics platform."
  ],

  metrics: [
    {
      label: "Controller",
      value: "Arduino",
      description: "Primary embedded processing platform"
    },
    {
      label: "Navigation",
      value: "Infrared Line Following",
      description: "Real-time path tracking"
    },
    {
      label: "Steering",
      value: "Ackermann Geometry",
      description: "Smooth vehicle steering"
    },
    {
      label: "Obstacle Detection",
      value: "Ultrasonic Sensor",
      description: "Autonomous hazard detection"
    }
  ],

  futureWork: [
    "Implement PID-based steering control for smoother trajectory correction.",
    "Integrate computer vision for visual lane detection and navigation.",
    "Add encoder-based odometry for improved localization accuracy.",
    "Develop SLAM-based navigation to eliminate dependence on predefined tracks.",
    "Upgrade the platform using ROS 2 and Raspberry Pi for advanced autonomous robotics applications."
  ],
  gallery: [
      { type: "image", src: "/images/climate.jpg", caption: "Webserver UI" },
      { type: "video", src: "/videos/door-demo.mp4", caption: "Live demo" },
  ] as GalleryItem[],

  github: null,
  demo: null
},
  7: {
  fullDescription: "Designed and developed a Webserver-Controlled Automatic Door System powered by an ESP32-C3 SuperMini. The microcontroller hosts an embedded web server, allowing users connected to the same Wi-Fi network to remotely operate the automatic door through a responsive browser interface. The project demonstrates embedded systems development, wireless networking, real-time control, and hardware-software integration using a lightweight IoT architecture.",

  challenge: "Developing a reliable embedded access control system capable of hosting its own web server while simultaneously managing real-time door actuation. Key engineering challenges included maintaining stable Wi-Fi connectivity, ensuring responsive browser communication, coordinating actuator movement with user commands, and designing firmware that remained responsive without blocking network operations.",

  technologies: [
    "ESP32-C3 SuperMini",
    "Arduino Framework",
    "C++",
    "Embedded Web Server",
    "Wi-Fi",
    "HTML",
    "CSS",
    "JavaScript",
    "GPIO",
    "PWM",
    "Servo Motor Control"
  ],

  role: "Embedded Systems Developer",

  specifications: [
    { label: "Microcontroller", value: "ESP32-C3 SuperMini" },
    { label: "Control Method", value: "Embedded Web Server" },
    { label: "Network", value: "Wi-Fi (Local Network)" },
    { label: "User Interface", value: "Responsive HTML/CSS/JavaScript" },
    { label: "Door Actuation", value: "Servo Motor" },
    { label: "Programming Language", value: "C++ (Arduino)" }
  ],

  implementation: [
    {
      title: "Embedded Web Server",
      details: "Configured the ESP32-C3 SuperMini to host an embedded web server, allowing users connected to the local Wi-Fi network to access a browser-based interface without requiring additional servers or cloud infrastructure."
    },
    {
      title: "Browser-Based Door Control",
      details: "Developed a responsive web interface using HTML, CSS, and JavaScript that enables users to remotely open and close the automatic door from smartphones, tablets, and desktop computers."
    },
    {
      title: "Servo Motor Integration",
      details: "Implemented PWM-based servo motor control to automate door movement. The firmware translates browser commands into accurate servo positioning for reliable opening and closing operations."
    },
    {
      title: "Wi-Fi Communication",
      details: "Integrated wireless networking capabilities allowing the ESP32-C3 to simultaneously manage HTTP requests and hardware control while maintaining responsive operation."
    },
    {
      title: "Real-Time Status Feedback",
      details: "Implemented dynamic status updates on the web interface, allowing users to monitor the current operating state of the automatic door during system operation."
    },
    {
      title: "Embedded Firmware Architecture",
      details: "Developed modular firmware separating networking, user interface handling, and actuator control, improving maintainability and simplifying future feature expansion."
    }
  ],

  challenges: [
    {
      problem: "Maintaining responsive web server performance while controlling hardware.",
      solution: "Designed non-blocking firmware routines that allowed the ESP32-C3 to continue serving browser requests while simultaneously controlling the servo motor."
    },
    {
      problem: "Reliable wireless communication between the browser and embedded device.",
      solution: "Optimized Wi-Fi configuration and request handling to minimize latency and ensure dependable command execution."
    },
    {
      problem: "Synchronizing user commands with door movement.",
      solution: "Implemented software state management to prevent conflicting commands during active door movement and improve operational reliability."
    }
  ],

  outcomes: [
    "Successfully developed a fully functional web-controlled automatic door system.",
    "Demonstrated embedded web hosting directly on an ESP32-C3 SuperMini.",
    "Integrated wireless networking with real-time electromechanical control.",
    "Built a responsive browser interface requiring no external software installation.",
    "Created a scalable embedded architecture suitable for future smart home and IoT automation projects."
  ],

  metrics: [
    {
      label: "Microcontroller",
      value: "ESP32-C3 SuperMini",
      description: "Primary embedded controller"
    },
    {
      label: "Connectivity",
      value: "Wi-Fi",
      description: "Local browser access"
    },
    {
      label: "Control Interface",
      value: "Embedded Web Server",
      description: "Hosted directly on ESP32"
    },
    {
      label: "Application",
      value: "Automatic Door Control",
      description: "Real-time browser operation"
    }
  ],

  futureWork: [
    "Implement user authentication for secure access.",
    "Add OTA firmware update capability.",
    "Integrate door position sensors for closed-loop control.",
    "Support remote Internet access through cloud connectivity.",
    "Add notification and logging features for access monitoring."
  ],
  gallery: [
      { type: "image", src: "/images/climate.jpg", caption: "Webserver UI" },
      { type: "video", src: "/videos/door-demo.mp4", caption: "Live demo" },
  ] as GalleryItem[],

  github: null,
  demo: null
}

};

export default function ProjectDetail() {
  const { projectId } = useParams();
  const project = projects.find(p => p.id === Number(projectId));
  const details = projectDetails[Number(projectId) as keyof typeof projectDetails];

  if (!project || !details) {
    return <Navigate to="/404" replace />;
  }

  return (
    <main className="pt-28">
      {/* Back */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-10">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xl uppercase tracking-widest text-zinc-600 hover:text-green-400 transition-colors"
        >
          <ArrowLeft className="w-3 h-3" />
          Back to Work
        </Link>
      </div>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-12">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-xs uppercase tracking-widest text-zinc-600">{project.code}</span>
            <span className="text-xs text-zinc-700 uppercase tracking-wider">{project.year}</span>
          </div>
          <h1
            className="text-white leading-none mb-4"
            style={{ fontSize: "clamp(2.2rem, 7vw, 5.5rem)", letterSpacing: "-0.04em" }}
          >
            {project.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <span className="text-xs uppercase tracking-widest text-zinc-600 border border-white/[0.08] px-3 py-1.5 rounded-full">
              {project.category}
            </span>
            <span className="text-xs uppercase tracking-widest text-zinc-700">{details.role}</span>
          </div>
        </div>

        {/* Full-bleed hero image */}
        <div className="aspect-video overflow-hidden rounded-2xl bg-zinc-900 mb-8">
          <ImageWithFallback
            src={project.image}
            alt={project.title}
            className="size-full object-cover opacity-90"
          />
        </div>

        {/* Links */}
        <div className="flex gap-3">
          {details.github && (
            <a href={details.github} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 text-white px-5 py-2.5 rounded-full text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all">
              <Github className="w-3.5 h-3.5" /> View Code
            </a>
          )}
          {details.demo && (
            <a href={details.demo} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 text-white px-5 py-2.5 rounded-full text-xs uppercase tracking-widest hover:bg-green-400 hover:border-green-400 hover:text-black transition-all">
              <ExternalLink className="w-3.5 h-3.5" /> Live Demo
            </a>
          )}
        </div>
      </section>

      {/* Overview + Specs */}
      <section className="border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid md:grid-cols-[2fr_1fr] gap-16">
          <div>
            <p className="text-base uppercase tracking-widest text-zinc-600 mb-6">Overview</p>
            <p className="text-zinc-300 leading-relaxed text-lg mb-10">{details.fullDescription}</p>
            <p className="text-base uppercase tracking-widest text-zinc-600 mb-6">The Challenge</p>
            <p className="text-zinc-400 leading-relaxed">{details.challenge}</p>
          </div>
          <div>
            <p className="text-base uppercase tracking-widest text-zinc-600 mb-6">Specifications</p>
            <div className="space-y-5">
              {details.specifications.map((spec, i) => (
                <div key={i} className="border-b border-white/[0.06] pb-4">
                  <div className="text-xs uppercase tracking-widest text-zinc-600 mb-1">{spec.label}</div>
                  <div className="text-white text-sm">{spec.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      {details.metrics && (
        <section className="border-t border-white/[0.06] bg-[#0d0d0d]">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
            <p className="text-base uppercase tracking-widest text-zinc-600 mb-10">Performance Metrics</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {details.metrics.map((m, i) => (
                <div key={i} className="border border-white/[0.06] rounded-xl p-6 hover:border-green-400/30 transition-colors">
                  <div className="text-green-400 mb-1" style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", letterSpacing: "-0.03em" }}>
                    {m.value}
                  </div>
                  <div className="text-white text-sm mb-1">{m.label}</div>
                  <div className="text-xs text-zinc-600">{m.description}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Technologies */}
      <section className="border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
          <p className="text-base uppercase tracking-widest text-zinc-600 mb-8">Technologies & Tools</p>
          <div className="flex flex-wrap gap-2">
            {details.technologies.map((tech, i) => (
              <span key={i} className="text-base uppercase tracking-widest text-zinc-500 border border-white/[0.06] px-4 py-2 rounded-full hover:border-green-400/40 hover:text-green-400 transition-colors">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation */}
      <section className="border-t border-white/[0.06] bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
          <p className="text-base uppercase tracking-widest text-zinc-600 mb-10">Implementation</p>
          <div className="space-y-0">
            {details.implementation.map((item, i) => (
              <div key={i} className="border-b border-white/[0.06] py-8 grid md:grid-cols-[1fr_2fr] gap-8">
                <div>
                  <span className="text-base uppercase tracking-widest text-zinc-700">0{i + 1}</span>
                  <h3 className="text-white mt-2" style={{ letterSpacing: "-0.01em" }}>{item.title}</h3>
                </div>
                <p className="text-zinc-400 leading-relaxed text-sm">{item.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
          <p className="text-base uppercase tracking-widest text-zinc-600 mb-10">Challenges & Solutions</p>
          <div className="space-y-8">
            {details.challenges.map((c, i) => (
              <div key={i} className="grid md:grid-cols-2 gap-6">
                <div className="border border-red-400/20 rounded-xl p-6 bg-red-400/[0.03]">
                  <p className="text-xs uppercase tracking-widest text-red-500 mb-3">Problem</p>
                  <p className="text-zinc-400 text-sm leading-relaxed">{c.problem}</p>
                </div>
                <div className="border border-green-400/20 rounded-xl p-6 bg-green-400/[0.03]">
                  <p className="text-xs uppercase tracking-widest text-green-600 mb-3">Solution</p>
                  <p className="text-zinc-300 text-sm leading-relaxed">{c.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="border-t border-white/[0.06] bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
          <p className="text-base uppercase tracking-widest text-zinc-600 mb-10">Outcomes & Impact</p>
          <div className="grid md:grid-cols-2 gap-4">
            {details.outcomes.map((o, i) => (
              <div key={i} className="flex gap-3 items-start border border-white/[0.06] rounded-xl p-5 hover:border-green-400/30 transition-colors">
                <span className="text-green-400 mt-0.5 shrink-0">→</span>
                <p className="text-zinc-400 text-sm leading-relaxed">{o}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Work */}
      {details.futureWork && (
        <section className="border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
            <p className="text-base uppercase tracking-widest text-zinc-600 mb-8">Future Enhancements</p>
            <div className="flex flex-wrap gap-3">
              {details.futureWork.map((item, i) => (
                <span key={i} className="text-base text-zinc-500 border border-white/[0.06] px-4 py-2 rounded-full hover:border-white/20 hover:text-zinc-300 transition-colors">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}
      {details.gallery && <ProjectGallery items={details.gallery} />}

      {/* More Projects */}
      <section className="border-t border-white/[0.06] bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
          <div className="flex items-center justify-between mb-10">
            <p className="text-base uppercase tracking-widest text-zinc-600">More Projects</p>
            <Link to="/projects" className="text-base uppercase tracking-widest text-zinc-600 hover:text-green-400 transition-colors">
              View All →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.filter(p => p.id !== project.id).slice(0, 3).map((rel) => (
              <Link key={rel.id} to={`/projects/${rel.id}`} className="group">
                <div className="aspect-video overflow-hidden rounded-xl bg-zinc-900 mb-4">
                  <ImageWithFallback
                    src={rel.image}
                    alt={rel.title}
                    className="size-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />
                </div>
                <p className="text-base uppercase tracking-widest text-zinc-700 mb-1">{rel.code}</p>
                <h3 className="text-white group-hover:text-green-400 transition-colors text-sm" style={{ letterSpacing: "-0.01em" }}>
                  {rel.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
