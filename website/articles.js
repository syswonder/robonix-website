const ARTICLES={"v1-2-0":{
  "date": "2026-12-29",
  "title": {
    "zh": "具身智能操作系统 Robonix 1.2 发布",
    "en": "Robonix 1.2 released"
  },
  "t": {
    "zh": "Robonix 1.2 发布",
    "en": "Robonix 1.2 Released"
  },
  "s": {
    "zh": "Robonix 首次支持室外建图、定位与导航，并改进了室内导航。现在，机器人可以听懂一句指令，自己找到目标物品并把它抓起来。",
    "en": "Robonix now supports outdoor mapping, localization and navigation, and improves indoor navigation. With one instruction, a robot can find and grasp an object."
  },
  "img": "covers/v1-2-0.webp",
  "blocks": [
    {
      "p": {
        "zh": "01 简介",
        "en": "01 Overview"
      },
      "h": true
    },
    {
      "p": {
        "zh": "矽望开源社区（https://syswonder.org）发布 Robonix v1.2。Robonix 是开放的具身智能操作系统，向下接入和管理各种本体硬件，向上支撑任务与技能的开发、部署与运行。本次发布新增了室内增量建图、室外建图与导航以及通用抓取功能，扩展了机器人任务描述语言（RTDL），降低了场景感知和建图服务的内存占用，并改进了网页和 Android 客户端。截至 12 月 28 日，Robonix 共收录 37 种本体配置和 90 个软件包，包括 41 个原语包、26 个技能包和 23 个服务包。",
        "en": "The Syswonder open source community (https://syswonder.org) has released Robonix 1.2. Robonix is an open operating system for embodied AI. It connects and manages robot hardware and provides tools to develop, deploy and run tasks and skills. This release adds incremental indoor mapping, outdoor mapping and navigation, and general-purpose grasping. It also extends the Robot Task Description Language (RTDL), reduces memory use in scene perception and mapping, and improves the web and Android clients. As of December 28, the Robonix catalog listed 37 robot configurations and 90 packages, including 41 primitives, 26 skills and 23 services."
      },
      "h": false
    },
    {
      "p": {
        "zh": "02 系统服务与性能优化",
        "en": "02 System services and performance"
      },
      "h": true
    },
    {
      "p": {
        "zh": "多用户任务管理与隔离。启用身份服务后，Pilot 会记录每项任务的发起人。用户可以取消自己发起的任务，管理员可以取消指定任务或一次停止全部任务。不同用户的任务、对话和记忆相互隔离。",
        "en": "Multi-user task management and isolation. With the identity service enabled, Pilot records who started each task. Users can cancel their own tasks. Administrators can cancel a specific task or stop all tasks at once. Each user’s tasks, conversations and memories remain separate."
      },
      "h": false
    },
    {
      "p": {
        "zh": "RTDL 循环、条件分支与变量。以巡检为例，机器人可以连续拍摄三次，记录每次的识别结果，只在发现目标时播报。开发者可以把这些流程步骤要求在一个任务里下发，让机器人根据现场情况决定下一步动作。",
        "en": "Loops, conditions and variables in RTDL. During an inspection, a robot can take three pictures in sequence, record what it recognizes in each one and make an announcement only if it finds the target. Developers can send the entire sequence as a single task and let the robot decide what to do next based on what it observes."
      },
      "h": false
    },
    {
      "img": "articles/v1-2-0/02.webp",
      "w": 1857,
      "h": 747,
      "caption": {
        "zh": "RTDL 执行树中的循环和条件分支。",
        "en": "Loops and conditional branches in the RTDL execution tree."
      }
    },
    {
      "p": {
        "zh": "面向大模型编程的 Python 运行环境。以仿真倒水为例，大模型编写代码算出杯口中心，再根据这一位置引导机械臂对准杯子。Robonix 为每个 Pilot 会话保留独立的 Python 解释器，同一会话中的后续任务可以复用变量、已导入的模块和已加载的模型。 开发者还可以把 Coding Agent 生态使用的 Skill（SKILL.md 和配套脚本）直接安装到 Robonix 中且无需启动常驻服务。例如，在仿真中，Robonix 可以调用 Google DeepMind 的 motion-planning 技能，为机械臂规划一条绕开箱子的路径。",
        "en": "A Python runtime for code written by language models. In a simulated pouring task, a language model writes code to locate the center of the cup opening, then uses that position to align the robot arm with the cup. Robonix keeps a separate Python interpreter for each Pilot session. Later tasks in the same session can reuse variables, imported modules and loaded models. Developers can also install skills from coding agents directly in Robonix using SKILL.md and the accompanying scripts, without running a persistent service. In simulation, for example, Robonix can use Google DeepMind’s motion-planning skill to plan a path for the arm around a box."
      },
      "h": false
    },
    {
      "p": {
        "zh": "服务连接复用与异步调用。例如，多次调用同一个服务时，Atlas 可以沿用已建立的 MCP、gRPC 或 ROS 2 连接。开发者还可以查看异步任务的进度，或在完成前取消调用。",
        "en": "Connection reuse and asynchronous calls. When making repeated calls to the same service, Atlas can reuse an existing MCP, gRPC or ROS 2 connection. Developers can monitor asynchronous tasks and cancel calls before they finish."
      },
      "h": false
    },
    {
      "p": {
        "zh": "机器人权限管理。例如，实验室可以允许学生在上课时使用相机，将机械臂操作权限留给指定成员。Keystone 统一管理账号、会话和角色，启用 Sentinel 后，系统会逐次检查调用是否符合授权规则。",
        "en": "Robot access controls. A lab can let students use a camera during class while reserving control of the arm for designated members. Keystone manages accounts, sessions and roles. With Sentinel enabled, the system checks each call against the authorization rules."
      },
      "h": false
    },
    {
      "p": {
        "zh": "大模型配置与用量统计。开发者可在模型目录（LLM Catalog）中统一配置模型和接口地址，查看各个组件调用不同模型的次数、耗时和 Token 用量。",
        "en": "Model configuration and usage tracking. Developers can configure models and API endpoints in the LLM Catalog. For each component and model, they can review the number of calls, elapsed time and token usage."
      },
      "h": false
    },
    {
      "p": {
        "zh": "设备时钟同步与仿真计时。时间基础库 Chronos 可估算设备时钟偏差、评估时钟质量，并跟踪 ROS 仿真时间的暂停和重置。Pilot 可查询机器人所在时区的日期和时间，理解指令中的“今天”“周末”等表述。",
        "en": "Device clocks and simulation time. Chronos estimates clock offsets between devices, assesses clock quality and tracks pauses and resets in ROS simulation time. Pilot can look up the date and time in the robot’s time zone to interpret instructions that refer to “today” or “this weekend.”"
      },
      "h": false
    },
    {
      "p": {
        "zh": "场景感知服务内存优化。场景感知服务 Scene 的 DualMap 与 ConceptGraphs 后端现已共用模型加载和推理流程。在 NVIDIA Jetson Orin NX 16 GB 上对同一张图像进行推理时，DualMap 进程峰值内存（RSS）从原 Torch 实现的 2406.8 MiB 降至 1971.2 MiB。启用 TensorRT 后可进一步降至 749.5 MiB，较原 Torch 实现降低约 69%（默认仍使用 Torch）。",
        "en": "Lower memory use in scene perception. The DualMap and ConceptGraphs backends of the Scene service now share model loading and inference code. In a test using the same image on an NVIDIA Jetson Orin NX 16 GB, peak resident memory (RSS) for the DualMap process fell from 2406.8 MiB with the original Torch implementation to 1971.2 MiB. Enabling TensorRT reduced it further to 749.5 MiB, about 69% below the original Torch result. Torch remains the default."
      },
      "h": false
    },
    {
      "img": "articles/v1-2-0/03.webp",
      "w": 1128,
      "h": 486,
      "caption": {
        "zh": "Orin NX 上对同一张图像推理时，DualMap 在三种配置下的峰值 RSS。",
        "en": "Peak RSS for DualMap on the Orin NX using the same image with the original Torch implementation, optimized Torch and TensorRT."
      }
    },
    {
      "p": {
        "zh": "03 建图与导航",
        "en": "03 Mapping and navigation"
      },
      "h": true
    },
    {
      "p": {
        "zh": "室内增量建图。Robonix 1.2 的室内增量建图、断点恢复和局部重建仅适用于 slam_toolbox 后端。机器人可以加载已有地图，继续扫描新区域。在云深处 Lite3 四足机器人的实机测试中，地图覆盖面积从 60.30 平方米扩大至 153.96 平方米，地图节点数从 72 个增至 315 个。",
        "en": "Incremental indoor mapping. In Robonix 1.2, incremental indoor mapping, checkpoint recovery and local reconstruction require the slam_toolbox backend. A robot can load an existing map and continue scanning new areas. In a physical test with a DEEP Robotics Lite3 quadruped, map coverage grew from 60.30 to 153.96 square meters, and the number of map nodes rose from 72 to 315."
      },
      "h": false
    },
    {
      "img": "articles/v1-2-0/04.webp",
      "w": 1435,
      "h": 662,
      "caption": {
        "zh": "Lite3 首次建图的轨迹和增量建图后扩展的覆盖区域。",
        "en": "The first Lite3 mapping run and the additional area covered on the second run."
      }
    },
    {
      "p": {
        "zh": "建图断点恢复、局部重建与地图编辑。使用 slam_toolbox 后端时，机器人可从保存的断点恢复建图。用户可框选需要重新扫描的区域，保留其余部分并另存为新地图。断点既可手动保存，也可按新增覆盖面积或时间间隔自动保存。用户还可以在网页端编辑栅格地图，擦除噪点或补画障碍物，并保留原始文件。",
        "en": "Checkpoint recovery, local reconstruction and map editing. With slam_toolbox, a robot can resume mapping from a saved checkpoint. Users can select an area to rescan, keep the rest intact and save the result as a new map. They can save checkpoints manually or automatically based on newly mapped area or elapsed time. The web editor also lets users erase noise or draw missing obstacles on an occupancy grid while preserving the original file."
      },
      "h": false
    },
    {
      "img": "articles/v1-2-0/05.webp",
      "w": 1340,
      "h": 720,
      "caption": {
        "zh": "网页端显示的栅格地图、机器人位置和建图工具。",
        "en": "The web interface shows the occupancy grid, robot position and mapping tools."
      }
    },
    {
      "p": {
        "zh": "RTAB-Map 长时间建图内存优化。建图服务通过限制工作内存节点数、定期回收空闲内存来控制开销。与默认的完整模式（full）相比，精简模式（lean）减少了每个节点保存的图像和特征数据。在两款 NVIDIA Jetson 设备上分别连续建图 60 分钟，统计最后 5 分钟的进程平均内存占用（PSS）。两种模式的节点数阈值均为 300，均每 30 秒回收一次空闲内存。在 Orin NX 上，平均 PSS 由优化前的 1495.4 MiB 降至完整模式的 654.8 MiB，使用精简模式后降至 587.5 MiB，较优化前降低 60.7%。在 Orin Nano 上，从完整模式切至精简模式后，平均 PSS 由 587.9 MiB 降至 451.6 MiB（降低 23.2%），地图数据库从 274.98 MB 减至 53.44 MB（缩小 80.6%）。",
        "en": "Lower memory use during long RTAB-Map sessions. The mapping service limits the number of nodes in working memory and periodically releases unused memory. Compared with the default full mode, lean mode stores less image and feature data per node. Tests ran for 60 minutes on each of two NVIDIA Jetson devices and measured the process’s average proportional set size (PSS) over the last 5 minutes. Both modes used a 300-node limit and released unused memory every 30 seconds. On the Orin NX, average PSS fell from 1495.4 MiB before optimization to 654.8 MiB in full mode and 587.5 MiB in lean mode, a 60.7% reduction from the original value. On the Orin Nano, switching from full to lean mode reduced average PSS from 587.9 to 451.6 MiB (23.2%) and the map database size from 274.98 to 53.44 MB (80.6%)."
      },
      "h": false
    },
    {
      "img": "articles/v1-2-0/06.webp",
      "w": 1740,
      "h": 1140,
      "caption": {
        "zh": "RTAB-Map 连续建图 60 分钟后，最后 5 分钟的平均 PSS。",
        "en": "Average PSS over the final five minutes of a 60-minute RTAB-Map session on the Jetson Orin NX and Orin Nano."
      }
    },
    {
      "p": {
        "zh": "室外建图、定位与导航。机器人可根据采集的 RTK 轨迹构建道路地图，结合卫星定位和惯性测量数据确定自身位置，并在地图上规划路线、导航至目标点。",
        "en": "Outdoor mapping, localization and navigation. The robot can build a road map from recorded RTK tracks, combine satellite positioning with inertial measurements to locate itself, plan a route on the map and navigate to the destination."
      },
      "h": false
    },
    {
      "img": "articles/v1-2-0/07.webp",
      "w": 960,
      "h": 540,
      "caption": {
        "zh": "四足机器人室外导航时的地图、现场画面和传感器视图。",
        "en": "Map, outdoor camera feed and sensor view during navigation with a quadruped."
      }
    },
    {
      "p": {
        "zh": "室内视觉语言导航（VLN）。以“去会议室的白板前”为例，机器人先按地图导航到会议室，再由 VLN 结合指令和相机画面引导机器人靠近白板。切换时，白板须位于机器人正前方且无遮挡。两种导航方式依次控制底盘，用户可在 Robonix Client 中查看导航过程。",
        "en": "Indoor vision-language navigation (VLN). Given the instruction “Go to the whiteboard in the meeting room,” the robot first follows the map to the meeting room. VLN then uses the instruction and camera feed to guide the robot closer to the whiteboard. At the handoff, the whiteboard must be directly ahead and unobstructed. The two navigation methods control the mobile base in turn. Users can follow the journey in Robonix Client."
      },
      "h": false
    },
    {
      "p": {
        "zh": "04 通用抓取",
        "en": "04 General-purpose grasping"
      },
      "h": true
    },
    {
      "p": {
        "zh": "通用抓取技能。以“把苹果放进白盒子”为例，机器人先找到苹果和盒子，再计算苹果的抓取位置和放置位置，最后规划机械臂的运动轨迹。系统会根据夹爪反馈确认是否抓稳，再执行放置动作。",
        "en": "The grasping skill. Given the instruction “Put the apple in the white box,” the robot locates the apple and the box, calculates where to grasp and place the apple, then plans the arm’s trajectory. It checks the gripper feedback to confirm a secure grasp before placing the apple."
      },
      "h": false
    },
    {
      "p": {
        "zh": "跨设备抓取流程复用。开发者完成新设备的适配和工位标定后，无需重写抓取逻辑。目标识别可以选用视觉语言模型或 YOLO，机械臂可以从上方或侧面接近物体。图中的演示使用节卡 Mini 机械臂和 TG-9801 夹爪。",
        "en": "Reusing a grasping workflow across devices. Once developers have integrated the new hardware and calibrated the workstation, they can reuse the grasping logic. A vision-language model or YOLO can identify the target, and the arm can approach from above or from the side. The demonstration uses a JAKA Mini arm and a TG-9801 gripper."
      },
      "h": false
    },
    {
      "img": "articles/v1-2-0/08.webp",
      "w": 4800,
      "h": 2960,
      "caption": {
        "zh": "通用抓取流程将目标识别、运动规划和设备控制连接起来。",
        "en": "The grasping workflow connects object recognition, motion planning and hardware control."
      }
    },
    {
      "p": {
        "zh": "05 计算平台与客户端",
        "en": "05 Computing platforms and clients"
      },
      "h": true
    },
    {
      "p": {
        "zh": "Firefly AIBOX PRO 部署方案。Robonix 1.2 支持在 Firefly AIBOX PRO 上运行场景感知服务。以 TIAGo 仿真为例，电脑运行 Webots，搭载瑞芯微 RK3588 和 RK1828 的 AIBOX PRO 负责处理机器人传回的相机画面。场景感知服务的 DualMap 后端利用 RK1828 的神经网络处理器（NPU）加速目标检测和图像分割。",
        "en": "Deployment on Firefly AIBOX PRO. Robonix 1.2 can run the Scene service on Firefly AIBOX PRO. In the TIAGo simulation, a computer runs Webots while the AIBOX PRO, equipped with Rockchip RK3588 and RK1828 chips, processes the robot’s camera feed. The DualMap backend uses the neural processing unit (NPU) on the RK1828 to accelerate object detection and image segmentation."
      },
      "h": false
    },
    {
      "img": "articles/v1-2-0/09.webp",
      "w": 880,
      "h": 312,
      "caption": {
        "zh": "AIBOX NPU 模型包从词表输入、导出和构建到部署的流程。",
        "en": "The AIBOX NPU workflow takes a class list, exports and builds the model, then packages it for deployment."
      }
    },
    {
      "p": {
        "zh": "Robonix Client 模型切换与用量统计。用户可在对话中切换模型目录里已配置的模型，调整思考强度，查看 Token 用量、输出速度和首个 Token 的响应时间。对话较长时，还可以手动压缩历史记录。",
        "en": "Model selection and usage tracking in Robonix Client. During a conversation, users can switch between models configured in the catalog, adjust reasoning effort and check token usage, output speed and time to first token. They can also manually compact the history of a long conversation."
      },
      "h": false
    },
    {
      "p": {
        "zh": "手机浏览器遥控。Robonix Client 运行在电脑或机器人上。手机接入同一局域网后，打开网页就能查看相机画面。机器人支持底盘速度控制时，还可用虚拟摇杆控制它移动。根据接入的传感器和服务，用户还可以查看激光雷达点云、二维和三维地图。",
        "en": "Remote control from a mobile browser. Robonix Client runs on a computer or the robot. Connect a phone to the same local network and open the web interface to see the camera feed. If the mobile base supports velocity control, a virtual joystick lets users drive the robot. Depending on the available sensors and services, users can also view lidar point clouds and 2D and 3D maps."
      },
      "h": false
    },
    {
      "img": "articles/v1-2-0/10.webp",
      "w": 1200,
      "h": 540,
      "caption": {
        "zh": "手机浏览器中的相机画面、虚拟摇杆和激光雷达视图。",
        "en": "Camera feed, virtual joysticks and lidar view in a mobile browser."
      }
    },
    {
      "p": {
        "zh": "机器人端的 Client Gateway。过去，Robonix Client 需要直接连接机器人的各项服务。现在，机器人端的 Client Gateway 统一转发相机画面、传感器数据和控制指令，客户端只需连接网关服务即可。",
        "en": "Client Gateway on the robot. Previously, Robonix Client had to connect to each robot service directly. Client Gateway now relays camera feeds, sensor data and control commands on the robot, so the client needs only one connection to the gateway."
      },
      "h": false
    },
    {
      "img": "articles/v1-2-0/11.webp",
      "w": 1700,
      "h": 770,
      "caption": {
        "zh": "左图为客户端直连各项服务，右图为通过机器人端的 Client Gateway 连接。",
        "en": "Direct client connections to individual services on the left and a single connection through Client Gateway on the right."
      }
    },
    {
      "p": {
        "zh": "Android 应用直连机器人。用户可以在手机上下发任务、查看相机画面。新版应用提供动态 RTDL 执行树，展开后就能逐步查看每轮任务的执行进度，还可查阅历史告警、导出感知画面。",
        "en": "Direct robot access from Android. Users can send tasks and view the camera feed on a phone. The updated app provides an expandable RTDL execution tree that shows progress step by step in each round. Users can also review past alerts and export images from the perception service."
      },
      "h": false
    },
    {
      "p": {
        "zh": "06 稳定性与修复",
        "en": "06 Stability and fixes"
      },
      "h": true
    },
    {
      "p": {
        "zh": "本版本修复了多项稳定性问题，包括 Python 组件同时订阅多路话题时可能丢消息、调整系统时间后组件可能被误判为离线等。任务重规划与长文本处理也得到改进：Executor 会保留长文档和命令输出的原文，供 Pilot 按需检索。此外，场景感知服务修复了 DualMap 过早移除跟踪对象的问题。建图服务修复了 RTAB-Map 加载地图时模式切换异常、地图载入不完整及重复加载可能崩溃等问题。",
        "en": "This release fixes several issues, including lost messages when Python components subscribe to several topics at once and incorrect offline status after a system clock adjustment. It also improves task replanning and long-text handling. Executor retains the full text of long documents and command output so Pilot can retrieve it as needed. The Scene service fixes a bug that caused DualMap to drop tracked objects too early. The mapping service fixes incorrect mode switches, incomplete map loading and potential crashes when loading RTAB-Map maps repeatedly."
      },
      "h": false
    },
    {
      "p": {
        "zh": "07 获取方式",
        "en": "07 Get Robonix"
      },
      "h": true
    },
    {
      "p": {
        "zh": "GitHub",
        "en": "GitHub"
      },
      "h": false,
      "resource": "https://github.com/syswonder/robonix"
    },
    {
      "p": {
        "zh": "版本发布页",
        "en": "Releases"
      },
      "h": false,
      "resource": "https://github.com/syswonder/robonix/releases"
    },
    {
      "p": {
        "zh": "GitLink",
        "en": "GitLink"
      },
      "h": false,
      "resource": "https://gitlink.org.cn/syswonder/robonix"
    },
    {
      "p": {"zh": "红山开源", "en": "OSRedM"},
      "h": false,
      "resource": "https://www.osredm.com/syswonder/robonix"
    },
    {
      "p": {
        "zh": "Robonix Hub",
        "en": "Robonix Hub"
      },
      "h": false,
      "resource": "国内站 https://hub.robonix.cn，国际站 https://hub.robonix.ai"
    },
    {
      "p": {
        "zh": "Android 客户端",
        "en": "Android client"
      },
      "h": false,
      "resource": "https://github.com/syswonder/robonix-client-android"
    },
    {
      "p": {
        "zh": "使用文档",
        "en": "Documentation"
      },
      "h": false,
      "resource": "国内站 https://book.robonix.cn，国际站 https://book.robonix.ai"
    },
    {
      "p": {
        "zh": "官方网站",
        "en": "Official website"
      },
      "h": false,
      "resource": "国内站 https://robonix.cn，国际站 https://robonix.ai"
    }
  ]
},"v1-1-ccf-chinasoft": {"src": "https://mp.weixin.qq.com/s/hoDV_YABeTwIjThtlv74AA", "title": "Robonix 具身智能操作系统 v1.1 在 2026 CCF 中国软件大会发布", "blocks": [{"p": "2026年11月6日至8日，由中国计算机学会（CCF）主办的 2026 CCF 中国软件大会（CCF ChinaSoft 2026）在天津举行，本届大会的主题为“软件筑基智能新时代”。11月7日上午的大会开幕式上，CCF泛在操作系统开放社区、矽望开源社区的Robonix 具身智能操作系统 v1.1 作为“人机物融合泛在智能生态建设成果”之一正式发布。", "h": false}, {"img": "articles/v1-1-ccf-chinasoft/01.webp", "small": "articles/v1-1-ccf-chinasoft/01.768.webp", "w": 1080, "h": 720}, {"p": "大会期间，Robonix开发团队还带来两场报告：北京大学计算机学院陈康教授在“具身智能机器人与系统软件论坛”作了题为《具身智能系统软件体系的探索与开源实践》的报告，介绍具身智能系统软件的整体布局；北京大学计算机学院博士生韩喻泷在“泛在操作系统应用发展论坛”作了题为《Robonix：一种智能体式具身智能操作系统》的报告，介绍 Robonix 的设计与实现。", "h": false}, {"p": "01 Robonix 具身智能操作系统 v1.1 在大会开幕式发布", "h": true}, {"p": "11月7日上午的大会开幕式成果发布环节，CCF泛在操作系统开放社区技术委员会主任委员、北京大学教授郭耀主持发布“人机物融合泛在智能生态建设成果”，CCF泛在操作系统开放社区技术委员会委员、矽望社区技术委员会委员、北京大学研究员曹东刚代表CCF泛在操作系统开放社区、矽望开源社区发布了 Robonix 具身智能操作系统 v1.1。", "h": false}, {"p": "相比2026年8月份发布的Robonix v1.0，Robonix v1.1 优化了端侧推理，语音识别、声纹识别和 Scene 场景感知的峰值内存占用分别降低 90%、81% 和 74%（Scene 为启用 TensorRT 的单图推理测试），并新增瑞芯微 RK3588 和 NVIDIA Jetson Orin Nano 平台适配；升级了建图、定位与避障相关服务能力，内置自动导航与巡航技能；上线 Robonix Hub 与开发者工具，发布时 Robonix Hub 已收录 22 款机器人、18 个技能包和 45 项服务与原语。", "h": false}, {"p": "目前，Robonix 生态已汇聚 30 余所高校及科研院所、20 余家机器人企业，适配 20 余种本体，开发者超过 300 人。版本详情见发布文章（<a href=\"https://mp.weixin.qq.com/s/Ci-8ZLsULkUfX_v_IxNstA\" target=\"_blank\" rel=\"noopener\">https://mp.weixin.qq.com/s/Ci-8ZLsULkUfX_v_IxNstA</a>）。", "h": false}, {"p": "发布现场还预告了 Robonix 具身智能开源创新激励计划。该计划由 CCF 泛在操作系统开放社区组织，即将启动，期待更多开发者从生活、工作、科研和产业中的真实需求出发，基于 Robonix 将创意转化为能够在真实机器人上运行的应用，让成果通过开源不断被使用、完善和拓展，让机器人更好地为人类服务。", "h": false}, {"p": "成果发布最后，大会嘉宾共同登台，完成人机物融合泛在智能生态建设成果点亮仪式。", "h": false}, {"img": "articles/v1-1-ccf-chinasoft/02.webp", "small": "articles/v1-1-ccf-chinasoft/02.768.webp", "w": 1080, "h": 720}, {"p": "02 具身智能系统软件体系的探索与开源实践", "h": true}, {"p": "11月6日下午，矽望社区技术委员会委员、北京大学计算机学院教授陈康在具身智能机器人与系统软件论坛上作了报告《具身智能系统软件体系的探索与开源实践》，介绍了从硬件运行到应用任务的具身智能系统软件体系，以及矽璓 XiUOS、hvisor 和 Robonix 三个开源项目。", "h": false}, {"img": "articles/v1-1-ccf-chinasoft/03.webp", "small": "articles/v1-1-ccf-chinasoft/03.768.webp", "w": 1080, "h": 720}, {"p": "报告分为三部分。第一部分介绍具身智能的运行基础：机器人同时需要实时控制与智能计算，矽璓 XiUOS 面向设备与实时运行，Linux 提供模型与复杂应用的软件生态，hvisor 平台让多个操作系统在同一硬件平台上共存。第二部分介绍面向具身智能应用的操作系统 Robonix：用户表达目标，大模型生成 RTDL 程序，Executor 解释执行并调用技能、服务与硬件原语。第三部分介绍具身智能的开源生态，包括已接入的机器人、生态伙伴和开源社区。报告最后邀请大家参与 Robonix 开源共建。", "h": false}, {"img": "articles/v1-1-ccf-chinasoft/04.webp", "small": "articles/v1-1-ccf-chinasoft/04.768.webp", "w": 1080, "h": 608}, {"img": "articles/v1-1-ccf-chinasoft/05.webp", "small": "articles/v1-1-ccf-chinasoft/05.768.webp", "w": 1080, "h": 608}, {"img": "articles/v1-1-ccf-chinasoft/06.webp", "small": "articles/v1-1-ccf-chinasoft/06.768.webp", "w": 1080, "h": 608}, {"p": "03 Robonix：一种智能体式具身智能操作系统", "h": true}, {"p": "11月7日下午，北京大学计算机学院博士生韩喻泷在泛在操作系统应用发展论坛上作了报告《Robonix：一种智能体式具身智能操作系统》，介绍了具身智能应用面临的系统挑战，以及 Robonix 的设计与实现。", "h": false}, {"img": "articles/v1-1-ccf-chinasoft/07.webp", "small": "articles/v1-1-ccf-chinasoft/07.768.webp", "w": 1080, "h": 720}, {"p": "报告分为四部分。第一部分从具身智能模型的发展出发，分析把模型用到真实机器人上面临的系统挑战：模型、技能与硬件耦合，长程任务的技能编排与自动编程，以及多任务、中断与异常处理，并梳理了相关工作。第二部分介绍 Robonix 的四项设计：硬件原语、技能与 RTDL、大模型编程、任务管理与调度。第三部分介绍 Robonix 的总体架构和实现，包括能力抽象与代码生成、RTDL、Executor、Soma、Scene、Atlas 与 Nexus、Vitals等。第四部分介绍机器人适配与部署、图形客户端和运行演示，以及后续工作。", "h": false}, {"img": "articles/v1-1-ccf-chinasoft/08.webp", "small": "articles/v1-1-ccf-chinasoft/08.768.webp", "w": 1080, "h": 608}, {"img": "articles/v1-1-ccf-chinasoft/09.webp", "small": "articles/v1-1-ccf-chinasoft/09.768.webp", "w": 1080, "h": 608}, {"img": "articles/v1-1-ccf-chinasoft/10.webp", "small": "articles/v1-1-ccf-chinasoft/10.768.webp", "w": 1080, "h": 608}, {"img": "articles/v1-1-ccf-chinasoft/11.webp", "small": "articles/v1-1-ccf-chinasoft/11.768.webp", "w": 1080, "h": 608}, {"img": "articles/v1-1-ccf-chinasoft/12.webp", "small": "articles/v1-1-ccf-chinasoft/12.768.webp", "w": 1080, "h": 608}, {"p": "04 了解更多", "h": true}, {"p": "本次大会上，矽望开源社区开发团队发布了 Robonix v1.1，并分享了矽望社区在具身智能系统软件方面的探索与开源实践。未来，矽望开源社区将继续依托CCF泛在操作系统开放社区，在开源系统软件和具身智能系统方向开展探索与实践，欢迎更多开发者和合作伙伴共同参与。", "h": false}, {"p": "Robonix 官网（<a href=\"https://robonix.ai\" target=\"_blank\" rel=\"noopener\">https://robonix.ai</a>）", "h": false}, {"p": "Robonix 源代码（<a href=\"https://github.com/syswonder/robonix\" target=\"_blank\" rel=\"noopener\">https://github.com/syswonder/robonix</a>）", "h": false}, {"p": "Robonix 文档（<a href=\"https://book.robonix.ai\" target=\"_blank\" rel=\"noopener\">https://book.robonix.ai</a>）", "h": false}, {"p": "Robonix Hub（<a href=\"https://hub.robonix.ai\" target=\"_blank\" rel=\"noopener\">https://hub.robonix.ai</a>）", "h": false}, {"p": "矽璓 XiUOS 官网（<a href=\"https://xuos.io\" target=\"_blank\" rel=\"noopener\">https://xuos.io</a>）", "h": false}, {"p": "矽璓 XiUOS 源代码（<a href=\"https://www.gitlink.org.cn/xuos/xiuos\" target=\"_blank\" rel=\"noopener\">https://www.gitlink.org.cn/xuos/xiuos</a>）", "h": false}, {"p": "hvisor 官网（<a href=\"https://hvisor.syswonder.org\" target=\"_blank\" rel=\"noopener\">https://hvisor.syswonder.org</a>）", "h": false}, {"p": "hvisor 源代码（<a href=\"https://github.com/syswonder/hvisor\" target=\"_blank\" rel=\"noopener\">https://github.com/syswonder/hvisor</a>）", "h": false}, {"img": "articles/v1-1-ccf-chinasoft/13.webp", "small": "articles/v1-1-ccf-chinasoft/13.768.webp", "w": 1080, "h": 474}]}, "v1-1-0": {"src": "https://mp.weixin.qq.com/s/Ci-8ZLsULkUfX_v_IxNstA", "title": "具身智能操作系统 Robonix v1.1 发布", "blocks": [{"img": "articles/v1-1-0/01.webp", "small": "articles/v1-1-0/01.768.webp", "w": 1037, "h": 563}, {"p": "01 简介", "h": true}, {"p": "2026年11月6日，矽望开源社区（<a href=\"https://syswonder.org\" target=\"_blank\" rel=\"noopener\">https://syswonder.org</a>）发布 Robonix v1.1。Robonix 是开放的具身智能操作系统，向下接入和管理各种本体硬件，向上支撑任务与技能的开发、部署与运行。本次发布新增了多任务管理和 RTDL 流式执行，降低了语音和场景感知服务的内存占用，改进了建图与导航，上线了 Robonix Hub 与 Robonix Console，新增了 Android 客户端，并扩展了机器人和计算平台适配。", "h": false}, {"p": "02 系统服务与性能优化", "h": true}, {"p": "降低系统服务内存占用。Robonix v1.1 降低了语音识别、声纹识别和场景感知服务的内存占用，为机器人同时运行任务规划、导航等服务留出更多资源。其中，语音识别服务采用 int8 Paraformer，峰值内存由 3981 MB 降至 396 MB，降低约 90%；声纹识别服务采用 CAM++，峰值内存由 666 MB 降至 127 MB，降低约 81%。场景感知服务 Scene 引入 TensorRT 加速与内存优化，在单张图像推理测试中，进程峰值内存由约 2.8 GB 降至约 0.7 GB，降低约 74%。", "h": false}, {"img": "articles/v1-1-0/02.webp", "small": "articles/v1-1-0/02.768.webp", "w": 810, "h": 375}, {"p": "系统服务峰值内存对比", "h": false}, {"p": "Pilot 新增多任务管理与会话恢复。Robonix 的任务规划服务 Pilot 新增多任务管理与会话恢复，用户可按任务追踪执行进度，并在服务重启后恢复会话历史。新增面向兼容模型后端的 RTDL 约束解码支持，并优化提示词前缀，提高方案生成的可靠性，降低模型调用开销。", "h": false}, {"p": "Executor 新增流式执行与动作验证器。Robonix 的任务执行服务 Executor 新增 RTDL 流式执行，可在模型完成整个方案之前开始派发已生成且满足执行条件的步骤。新增动作验证器（Verifier），通过已配置相机拍摄的前后图像对比，检查可观察的执行效果，并通过场景校验器检查目标位姿；核验可与后续步骤并行进行。", "h": false}, {"p": "Scene 新增 DualMap 后端并升级语义地图交互。Robonix 的场景感知服务 Scene 新增实验性的 DualMap 后端，为任务规划提供环境中的物体与空间信息，并为已有 ConceptGraphs 后端增加可选 TensorRT 推理，降低资源占用。Robonix 同时升级了语义地图可视化界面，开发者可查看机器人识别的物体及其空间位置、纠正物体信息，并实时查看观测更新。界面支持中英文切换。", "h": false}, {"img": "articles/v1-1-0/03.webp", "small": "articles/v1-1-0/03.768.webp", "w": 1080, "h": 741}, {"p": "Robonix Scene：语义地图与物体详情", "h": false}, {"p": "新增 Chronos 时间基础库。Robonix 新增 Chronos 时间基础库，为组件开发提供 Rust 与 Python 接口，支持进程内时间读取、时钟质量检测与仿真参考时间接入。", "h": false}, {"p": "Pilot 新增任务编程模型评测基准。Robonix 新增面向 Pilot 任务编程的模型评测基准，用于评估不同模型在 Robonix 中生成任务程序的能力。基准包含 42 个用例，覆盖 RTDL 输出、能力选择、任务分解、场景理解、计划控制、诚实与安全、视觉理解等 7 个维度，并记录模型响应速度。配套的 Robonix Hub 模型适配榜（<a href=\"https://hub.robonix.ai/discover/models\" target=\"_blank\" rel=\"noopener\">https://hub.robonix.ai/discover/models</a>）为模型适配与选型提供参考。", "h": false}, {"p": "03 建图与导航", "h": true}, {"p": "建图服务新增激光建图后端与全局定位。Robonix 建图服务新增基于 slam_toolbox 的二维激光建图后端，降低 CPU 与内存占用；新增全局定位功能，可基于已有地图估计机器人位置，并由用户在界面中确认候选位姿。", "h": false}, {"img": "articles/v1-1-0/04.webp", "small": "articles/v1-1-0/04.768.webp", "w": 1080, "h": 570}, {"p": "导航服务新增深度相机障碍感知。Robonix 导航服务新增深度相机障碍信息接入，将其与激光雷达观测结合，增强对低矮及悬空障碍物的感知，并接入 Nav2 碰撞监测。配套点云转激光服务优化了数据处理流程，为导航提供障碍观测。", "h": false}, {"p": "探索技能新增探索策略与地图优化。Robonix 升级自主探索技能，新增可选 MRTSP 探索策略与地图优化功能，支持机器人自主选择探索目标、调用导航并更新地图。", "h": false}, {"p": "04 社区生态与客户端", "h": true}, {"p": "Robonix Hub 上线。hub.robonix.ai 汇聚社区技能与整机方案，让开发者复用已有适配与应用成果，降低接入门槛。使用方法详见Robonix Hub 与 Console 使用指南（<a href=\"https://book.robonix.ai/getting-started/hub-console\" target=\"_blank\" rel=\"noopener\">https://book.robonix.ai/getting-started/hub-console</a>）。", "h": false}, {"img": "articles/v1-1-0/05.webp", "small": "articles/v1-1-0/05.768.webp", "w": 1080, "h": 717}, {"p": "Robonix Hub：浏览机器人方案、技能包、服务与原语", "h": false}, {"p": "推出 Robonix Console。提供基于网页的部署配置、服务启停、运行日志、配置历史与版本回滚功能，并与 Robonix Hub 联动，便于安装、管理和分享机器人部署。安装与配置方法详见Robonix Hub 与 Console 使用指南（<a href=\"https://book.robonix.ai/getting-started/hub-console\" target=\"_blank\" rel=\"noopener\">https://book.robonix.ai/getting-started/hub-console</a>）。", "h": false}, {"img": "articles/v1-1-0/06.webp", "small": "articles/v1-1-0/06.768.webp", "w": 1080, "h": 550}, {"p": "Robonix Client 升级。新增 RTDL 执行树与感知视图，分层显示相机、深度、激光雷达和语义地图；支持按任务查看方案与调用，新增服务页面入口和中英文界面。同时增加 CPU 温度、供电电压与电流等健康信号的显示能力，便于集中查看机器人运行状态。", "h": false}, {"p": "新增 Android 客户端。Robonix Client for Android 支持通过手机语音下达任务，查看环境感知、RTDL 执行与机器人健康状态，并提供三维机器人模型，适用于 Android 8.0 及以上版本。", "h": false}, {"img": "articles/v1-1-0/07.webp", "small": "articles/v1-1-0/07.768.webp", "w": 1080, "h": 2400}, {"img": "articles/v1-1-0/08.webp", "small": "articles/v1-1-0/08.768.webp", "w": 1080, "h": 684}, {"p": "05 本体与计算平台适配", "h": true}, {"p": "新增机器人支持。Robonix 新增镜识科技 BPX 四足机器人、遨博 AUBO i5H 机械臂，以及节卡 JAKA Mini 的 TG-9801 夹爪与灵心巧手 LinkerHand O6 灵巧手配置。", "h": false}, {"p": "新增 MuJoCo 仿真器支持。Robonix 新增基于 MuJoCo 的机器人部署方案，覆盖宇树 Go2 四足机器人、松灵 Ranger 与 Piper 移动操作组合，以及松灵 Piper 与灵心巧手 LinkerHand O6 组合，可在仿真环境中接入 Robonix 运行任务。", "h": false}, {"p": "末端与传感器适配。Robonix 扩展机械臂与灵心巧手 LinkerHand O6 的组合适配，新增云深处 Lynx S10 相机与激光雷达原语，并完善部署中的奥比中光 Orbbec 相机接入。", "h": false}, {"p": "四足机器人：镜识科技 BPX；", "h": false}, {"p": "机械臂：节卡 JAKA Mini（配 TG-9801 夹爪或灵心巧手 LinkerHand O6）、遨博 AUBO i5H；", "h": false}, {"p": "仿真本体：宇树 Go2、松灵 Ranger 与 Piper 移动操作、松灵 Piper 与 LinkerHand O6，均运行于 MuJoCo；", "h": false}, {"p": "已有本体：云深处 Lynx S10 新增相机与激光雷达原语；宇树 Go2 新增运动动作技能，包括打招呼、跳舞、倒立等 7 个动作。", "h": false}, {"p": "机器人方案及对应仓库可在 <a href=\"https://hub.robonix.ai/discover/robot\" target=\"_blank\" rel=\"noopener\">https://hub.robonix.ai/discover/robot</a> 查看。", "h": false}, {"img": "articles/v1-1-0/09.webp", "small": "articles/v1-1-0/09.768.webp", "w": 1080, "h": 750}, {"p": "计算平台支持", "h": false}, {"p": "Robonix v1.1 扩展了机器人计算平台支持，新增 NVIDIA Jetson Orin Nano 部署支持，目前可在 Jetson Orin NX Super、Nano 与 AGX Orin 上运行。本次语音识别、声纹识别和场景感知服务的内存优化，也为资源受限的机器人计算平台留出更多运行空间。同时，新增松灵 Piper 机械臂的瑞芯微 RK3588 部署方案，将该平台上的机械臂能力接入 Robonix，供任务程序调用。开发者可通过 Robonix Hub 查找对应机器人方案与部署配置。", "h": false}, {"p": "06 稳定性与修复", "h": true}, {"p": "本版本还改进了语音、场景感知、任务规划和记忆服务的稳定性，优化长文本语音合成、异常消息处理、状态恢复与并发访问，完善跨平台兼容性。同时增加接口与配置校验、部署版本记录，并支持在 LoongArch64 上构建核心系统组件。", "h": false}, {"p": "07 获取方式", "h": true}, {"p": "GitHub：<a href=\"https://github.com/syswonder/robonix\" target=\"_blank\" rel=\"noopener\">https://github.com/syswonder/robonix</a>", "h": false}, {"p": "v1.1 发布页：<a href=\"https://github.com/syswonder/robonix/releases/tag/v1.1.0\" target=\"_blank\" rel=\"noopener\">https://github.com/syswonder/robonix/releases/tag/v1.1.0</a>", "h": false}, {"p": "GitLink：<a href=\"https://gitlink.org.cn/syswonder/robonix\" target=\"_blank\" rel=\"noopener\">https://gitlink.org.cn/syswonder/robonix</a>", "h": false}, {"p": "Robonix Hub：<a href=\"https://hub.robonix.ai\" target=\"_blank\" rel=\"noopener\">https://hub.robonix.ai</a>", "h": false}, {"p": "Android 客户端：<a href=\"https://github.com/syswonder/robonix-client-android\" target=\"_blank\" rel=\"noopener\">https://github.com/syswonder/robonix-client-android</a>", "h": false}, {"p": "使用文档：<a href=\"https://book.robonix.ai\" target=\"_blank\" rel=\"noopener\">https://book.robonix.ai</a>", "h": false}, {"p": "官方网站：<a href=\"https://robonix.ai\" target=\"_blank\" rel=\"noopener\">https://robonix.ai</a>", "h": false}, {"img": "articles/v1-1-0/10.webp", "small": "articles/v1-1-0/10.768.webp", "w": 1080, "h": 474}]}, "v1-0-ccf-oscon": {"src": "https://mp.weixin.qq.com/s/Vco2Lp38hQlzdNCJ_4eb2Q", "title": "新闻动态｜Robonix具身智能操作系统在2026 CCF中国开源大会正式发布", "blocks": [{"p": "8月15日上午，在重庆举行的2026 CCF中国开源大会上，由北京大学信息技术高等研究院（以下简称“北大信研院”）作为核心贡献单位参与研发的具身智能操作系统Robonix正式在CCF泛在操作系统开放社区开源发布。", "h": false}, {"img": "articles/v1-0-ccf-oscon/01.webp", "small": "articles/v1-0-ccf-oscon/01.768.webp", "w": 1080, "h": 720}, {"p": "在大会主旨报告环节，北大信研院首席科学家梅宏院士作题为《从操作系统视角看具身智能系统》的报告。报告系统梳理了当前具身智能系统在模型能力、本体适配、任务执行等方面面临的主要挑战，分析了具身智能应用的新特征及其对新形态操作系统的需求，并从操作系统视角阐述了具身智能操作系统应具备的关键特征与总体架构。在此基础上，梅宏院士介绍了团队研发Robonix具身智能操作系统的总体情况。", "h": false}, {"img": "articles/v1-0-ccf-oscon/02.webp", "small": "articles/v1-0-ccf-oscon/02.768.webp", "w": 1080, "h": 720}, {"p": "在CCF泛在操作系统开放社区成果发布环节，社区技术委员会委员、北大信研院研究员、矽望开源社区技术委员会委员曹东刚代表矽望社区研发团队，正式宣布Robonix具身智能操作系统在CCF泛在操作系统开放社区开源发布。Robonix致力于为万千机器人构建智能大脑，让机器人掌握新技能像安装应用一样简单，具有智能体原生、跨本体适配、技能即应用等特点。目前，Robonix已支持10余家厂商的10余款机器人本体，并持续推进不同形态机器人、模型和技能的统一接入与协同运行。未来，Robonix将依托CCF泛在操作系统开放社区，适配更多的机器人、接入更多的模型、汇聚更多的技能，努力推动具身智能向系统化、平台化和生态化方向发展。", "h": false}, {"img": "articles/v1-0-ccf-oscon/03.webp", "small": "articles/v1-0-ccf-oscon/03.768.webp", "w": 1080, "h": 720}, {"img": "articles/v1-0-ccf-oscon/04.webp", "small": "articles/v1-0-ccf-oscon/04.768.webp", "w": 1080, "h": 720}, {"p": "滑动查看更多", "h": false}, {"p": "8月15日下午，大会举行了“Robonix具身智能操作系统”专题分论坛。论坛上半场由重庆大学大数据与软件学院院长张宏宇教授主持。 梅宏院士首先致辞，中国科学院院士、清华大学教授刘云浩围绕具身物联网的相关概念与发展思考作专题报告，矽望社区技术委员会委员、北京大学陈康教授代表Robonix研发团队重点介绍了Robonix的设计原理、系统架构及关键技术，并进行了现场演示。", "h": false}, {"img": "articles/v1-0-ccf-oscon/05.webp", "small": "articles/v1-0-ccf-oscon/05.768.webp", "w": 1080, "h": 721}, {"p": "随后举行了 Robonix战略合作生态启动仪式。梅宏院士、CCF开源发展技术委员会主任委员王怀民院士，以及来自云深处、节卡、面壁智能、汉特云、优宝特、天工开物、北京大学、上海交通大学、西北工业大学、浙江大学、浙江工业大学、杭州电子科技大学、北大信研院、杭州希秀、北京通明湖中心等生态合作单位的嘉宾共同参与启动，标志着Robonix开放合作生态建设迈出重要一步。", "h": false}, {"img": "articles/v1-0-ccf-oscon/06.webp", "small": "articles/v1-0-ccf-oscon/06.768.webp", "w": 1080, "h": 720}, {"img": "articles/v1-0-ccf-oscon/07.webp", "small": "articles/v1-0-ccf-oscon/07.768.webp", "w": 1080, "h": 720}, {"p": "滑动查看更多", "h": false}, {"p": "论坛下半场由重庆大学大数据与软件学院党委书记文俊浩主持。面壁智能工程副总裁邹振盛、汉特云董事长陈文强、优宝特董事长范永、上海交通大学助理教授李阳、杭州电子科技大学副教授孙丹枫、北大信研院研究员薛栋梁等嘉宾，分别分享了各自在具身智能领域的相关工作，以及与Robonix开展技术合作和生态共建的进展与思考。论坛最后，论坛主席张羽教授和曹东刚研究员对本次论坛进行了总结，并对Robonix未来的技术演进与生态发展作出展望。", "h": false}, {"img": "articles/v1-0-ccf-oscon/08.webp", "small": "articles/v1-0-ccf-oscon/08.768.webp", "w": 1080, "h": 720}, {"p": "大会期间，Robonix在2026 CCF中国开源大会展区设置了现场展示区域。北京大学博士后、北大信研院泛在操作系统产业化实验室主任张照博带领Robonix研发团队开展现场展示与技术交流，通过机械臂、灵巧手、移动机器人、四足机器人等多种机器人本体，面向与会专家、开发者和产业界嘉宾集中展示Robonix具身智能操作系统的实际运行效果。 现场重点演示了Robonix在环境感知、自然语言任务理解、机器人控制、技能调用、跨本体适配以及复杂任务执行等方面的能力。不同形态、不同厂商的机器人能够在Robonix统一系统框架下完成移动导航、目标识别与抓取、语音交互、任务中断与恢复等操作，直观展现了Robonix智能体原生、跨本体适配、技能即应用的系统特点，也吸引了众多参会嘉宾驻足体验和交流。", "h": false}, {"img": "articles/v1-0-ccf-oscon/09.webp", "small": "articles/v1-0-ccf-oscon/09.768.webp", "w": 1080, "h": 721}, {"p": "大会闭幕式，由北大信研院命题的第八届CCF开源创新大赛“泛在应用场景解决方案赛题”圆满收官。本届大赛共吸引报名总人数达100余人，组建参赛队伍24支。经过激烈角逐，最终8支队伍脱颖而出荣获奖项，其中一、二等奖由北京大学、复旦大学、辽宁财贸学院斩获。颁奖仪式上，北大信研院薛栋梁、王飞作为颁奖嘉宾，为获奖团队颁奖。", "h": false}, {"img": "articles/v1-0-ccf-oscon/10.webp", "small": "articles/v1-0-ccf-oscon/10.768.webp", "w": 1080, "h": 719}, {"p": "未来，Robonix将继续依托CCF泛在操作系统开放社区，在矽望开源社区的组织推动下，吸引全国高校、科研机构、企业和开发者广泛参与开源共建，并与机器人厂商、模型提供商、技能开发者及行业用户共同构建开放协同的具身智能产业生态，推动机器人更便捷地获得智能、掌握技能，走进千行百业，更好地服务人类。", "h": false}, {"p": "北大信研院智能软件技术与应用中心作为Robonix核心研发单位，将继续深度参与Robonix技术研发与开源生态建设，为具身智能技术创新、应用落地和产业发展持续贡献力量。", "h": false}, {"img": "articles/v1-0-ccf-oscon/11.webp", "small": "articles/v1-0-ccf-oscon/11.768.webp", "w": 1080, "h": 258}, {"img": "articles/v1-0-ccf-oscon/12.webp", "small": "articles/v1-0-ccf-oscon/12.768.webp", "w": 837, "h": 1001}]}, "ccf-oscon-forum": {"src": "https://mp.weixin.qq.com/s/GPfMCB1U6LjSJbZkR3OL6A", "title": "【2026CCF中国开源大会分论坛介绍】Robonix具身智能操作系统", "blocks": [{"img": "articles/ccf-oscon-forum/01.webp", "small": "articles/ccf-oscon-forum/01.768.webp", "w": 1080, "h": 459}, {"p": "2026 CCF中国开源大会", "h": false}, {"p": "2026 CCF中国开源大会（CCF ChinaOSC）即将于2026年8月15日至16日在重庆召开，大会由中国计算机学会主办，CCF开源发展技术委员会、重庆大学联合承办，以“渝见开源，数智启新”为主题。", "h": false}, {"p": "本届大会将依托重庆深厚的软件产业底蕴与新兴智能科技生态，围绕AI赋能软件工程（AI4SE）与软件工程驱动AI（SE4AI）核心议题，汇聚国内外顶尖专家学者与开源领军人物，共同探索数智时代下的开源代码生成与可信维护、操作系统、工业软件、开源大模型与智能体开源卫星、开源科学计算、开源供应链安全等关键前沿方向。", "h": false}, {"p": "作为中国开源领域的年度盛会，大会诚挚邀请软件工程、人工智能及开源领域的学术界、企业界、教育界学者、从业者、师生等踊跃参会，共绘中国开源新篇章！", "h": false}, {"p": "分论坛：Robonix具身智能操作系统", "h": false}, {"p": "论坛主旨", "h": false}, {"p": "具身智能正加速从单体技术探索迈向系统化、平台化和生态化发展，亟需具身智能操作系统连接人工智能模型、机器人技能与多样化本体，降低重复开发和软硬件适配成本，推动产业从“专机专用”和全栈自研走向开放协作与生态化分工。", "h": false}, {"p": "本论坛以 Robonix 具身智能操作系统在 CCF 泛在操作系统开放社区开源发布为契机，重点探讨两方面内容：一是面向本体、模型、技能与应用接口不统一、适配成本高、能力难复用等问题，交流具身智能操作系统的设计；二是面向企业“技术全栈化”模式，探讨如何发挥操作系统的平台作用，促进专业化生态分工。", "h": false}, {"p": "论坛将邀请刘云浩院士作主旨报告，陈康教授介绍 Robonix 研发情况，并邀请生态伙伴分享技术创新与产业协同实践，共同研讨如何依托 CCF 泛在操作系统开放社区，发挥开源汇聚产学研用力量、促进成果共享的作用，推动 Robonix 持续演进和生态协同创新，加快具身智能规模化应用。", "h": false}, {"p": "论坛主席", "h": false}, {"img": "articles/ccf-oscon-forum/02.webp", "w": 132, "h": 136}, {"p": "曹东刚", "h": false}, {"p": "北京大学计算机学院研究员，中国计算机学会高级会员，CCF泛在操作系统开放社区技术委员会委员，主要研究方向为操作系统与中间件、云计算、物联网等，曾主持国家863计划、国家973计划、国家自然科学基金、科技重大专项核高基、国家重点研发计划等多项科研课题，获国家技术发明二等奖1次、省部级科技进步一等奖3次，获中国专利优秀奖一次。近年来关注研究泛在操作系统，主持研发开源工业物联操作系统矽璓XiUOS，联合发起成立矽望泛在操作系统开源社区，组织研发轻量化虚拟机监控器hvisor、具身智能操作系统Robonix等。", "h": false}, {"img": "articles/ccf-oscon-forum/03.webp", "w": 297, "h": 306}, {"p": "张羽", "h": false}, {"p": "西北工业大学教授、博士生导师，计算机学院智能计算系统系主任、“智慧三航”智能计算系统微专业负责人、陕西省首批产教融合专业群（具身智能计算系统）负责人。陕西省工业和信息化厅产业链推进处副处长、教育部第五轮学科评估评审专家、“计算报国-智能计算系统”高校合作联盟及系列教材编委会秘书长、计算机“101计划”西北工作组秘书长兼操作系统课程建设组组长、全国大学生计算机系统能力大赛操作系统设计赛全国区域赛委员会主任、第六届中国软件开源创新大赛首届“案例教学”大赛技术委员会主席。主要研究方向为泛在操作系统与边缘智能。IEEE高级会员、中国计算机学会(CCF)杰出会员、CCF系统软件专委会执委、矽望Syswonder泛在操作系统开源技术委员会主任、CCF普适计算专委会执委、SIG具身智能主题组组长，中国人工智能学会（CAAI）高级会员、CAAI人机融合智能专委会执委，中国生物医学工程学会（CSBME）高级会员、CSBME传感专委会执委。作为负责人先后主持和参与国家自然科学基金青年、面上、重点、专项、JW科技委国家级重大基础加强计划项目、前沿创新TQZD专项课题等30余项。在国际顶级会议(IEEE INFOCOM、ACM MobiCOM、 ACM SenSys )、重要期刊(Nature Scientific Data、IEEE TC、IEEE/ACM TON、IEEE TPDS、ACM IMWUT)和国内权威期刊(《计算机学报》《软件学报》、《计算机研究与发展》）上发表学术论文70余篇。带领团队研发了NPUcore、iS2ROS、hvisor、hyperAMP等基于能力的端侧运行时感知与计算资源管理基础软件及支持LoongArch、ARM、RISC-V多种指令集架构的轻量化关键混合多内核部署系统，在无人集群空-地协同侦查和生态环境修复治理等重大军民场景中实现应用落地、并已通过国防科技中心测评认证。", "h": false}, {"p": "论坛议程", "h": false}, {"img": "articles/ccf-oscon-forum/04.png", "w": 941, "h": 1220}, {"p": "嘉宾与报告介绍", "h": false}, {"img": "articles/ccf-oscon-forum/05.webp", "w": 164, "h": 168}, {"p": "陈康", "h": false}, {"p": "北京大学计算机学院教授，入选国家级特聘人才，长期从事泛在操作系统研究。近年来在OSDI、SOSP等国际顶级会议发表多篇论文，获得过OSDI最佳论文奖。曾获国家科技进步一等奖，国家技术发明二等奖、中国电子学会科技进步一等奖等。联合发起成立矽望泛在操作系统开源社区，主持研发Robonix具身智能操作系统并积极推动相关开源生态建设。", "h": false}, {"p": "具身智能操作系统Robonix：原理与架构", "h": false}, {"p": "具身智能落地不仅需要更强的模型，还需要能够连接模型、本体与任务，并保障安全运行的系统底座。在这一底座上，技能实现局部能力，任务结合目标、场景、记忆与异常处理形成长程闭环。为此，需要以操作系统式抽象统一管理硬件原语、技能、服务及运行时资源。报告将介绍 Robonix 如何构建这些抽象，并实现任务组织与能力调用。", "h": false}, {"img": "articles/ccf-oscon-forum/06.webp", "w": 184, "h": 190}, {"p": "邹振盛", "h": false}, {"p": "面壁智能工程副总裁， 曾任Google 软件工程师， 蔚来汽车软件技术总监，镁佳科技工程副总裁，滴滴货运自动驾驶软件负责人等职务。 在面壁智能领导开发了 AIBox 系统、车载智能助手SuperMate、及通用具身 Agent 框架 EmbodiedClaw 和具身智能任务框架 RoboHarness 等多个项目。", "h": false}, {"p": "RoboHarness：让机器人从实验室走向产线", "h": false}, {"p": "介绍面壁 RoboHarness 框架，一个轻量、高性能、安全的机器人运行系统，让机器人从“能表演demo”到“长期稳定执行任务”。RoboHarness 内置任务编排、现场感知、安全和权限围栏、验证和自动恢复、可视化控制台和数据闭环六大能力，以及多机协同能力，让机器人不仅能进厂打工，还能持续演进。", "h": false}, {"img": "articles/ccf-oscon-forum/07.webp", "w": 90, "h": 92}, {"p": "陈文强", "h": false}, {"p": "博士，正高级工程师。曾获国家技术发明奖二等奖1项，省部级相关奖项10余项；论文10余篇，发明专利50余项；曾主导或参与承担国家、省部级各类科技项目10余项；参与2项国家标准编制、主导2项地方标准起草。曾任职东南汽车、吉利汽车研究院等公司，主导多款产品研发，有丰富智能网联汽车与智能机器人技术研发经验。作为企业技术带头人，提出“机器人即服务”理念，制定“33N”研发战略布局，即三大核心技术（砻盘操作系统、砻谷大模型及仓窌数智底座），基于三类通用底盘平台（H/T/W），实现N款“笨”系列智能机器人的研发及产业化，用科技赋能，构建人机协同新业态。", "h": false}, {"p": "砻盘筑基 · 开源赋能——提速具身智能规模化应用进程", "h": false}, {"p": "当前具身智能行业正处于从验证走向规模应用的关键阶段，但技术碎片化与开发高门槛制约了进程。本报告提出「砻盘筑基 + 开源赋能」的提速路径：汉特云自研砻盘操作系统，搭建底层控制、具身大模型与数智底座，打通数据采集—训练—真机迭代闭环；融合开源robonix具身智能操作系统，构建产业合作生态，联合高校共建协同平台，开放硬件抽象、AI 调度与多机协同能力及共享数据集，加速方案落地。报告以工业与社区场景为例，分享以自研软件砻盘基座与开源系统robonix协同提速具身智能规模化应用进程的实践经验。", "h": false}, {"img": "articles/ccf-oscon-forum/08.webp", "w": 251, "h": 258}, {"p": "范永", "h": false}, {"p": "中科院自动化所博士，山东交通学院教授，山东优宝特智能机器人有限公司创始人&amp;CEO，泰山产业领军人才。带领团队一直致力于腿足式仿生机器人、人形机器人产品开发。近年来， 作为课题负责人参与国家重点研发计划“智能机器人”重点专项项目、山东省重大科技创新工程项目10多项。发表学术论文30余篇。申请并授权国家发明专利、美国专利30余项。", "h": false}, {"p": "从四足到人形机器人，底层技术与产品演进", "h": false}, {"p": "优宝特机器人作为具身智能机器人领域的头部企业，深耕腿足式机器人、人形机器人研发12年。报告结合优宝特机器人技术成果，从关节模组、机器人本体、运控小脑、智慧大脑几个方面，介绍了高功率密度关节驱动与仿生结构设计、腿足机器人统一化动力学建模、高动态全身运动控制、大模型驱动的自主作业与场景应用等等。最后介绍了接入robonix具身操作系统开展的一些工作。", "h": false}, {"img": "articles/ccf-oscon-forum/09.webp", "w": 212, "h": 218}, {"p": "李阳", "h": false}, {"p": "上海交通大学计算机学院 John Hopcroft 中心长聘教轨助理教授，上海人工智能实验室物理智能中心顾问。博士毕业于英国曼彻斯特大学计算机科学专业，曾任华为伦敦研究所研究科学家（Research Scientist）。研究聚焦开放世界中的具身多智能体自适应决策，围绕多智能体协同、自主推理、持续学习与真实环境泛化等关键问题，致力于构建能够长期自主运行的大规模具身智能体系统。主要研究方向包括多智能体系统、具身智能与 AI for Science。相关成果发表于 ICML、NeurIPS、CoRL、JAIR、RAL 等国际顶级会议和期刊，获 IROS QRC 2025 四足机器人挑战赛冠军及杰出表现奖、华为伦敦研究所 2025 年度最佳技术突破奖等荣誉。长期担任 NeurIPS、ICML、TRO 等人工智能与机器人领域重要会议及期刊审稿人，并任 IROS 2026 Associate Editor。", "h": false}, {"p": "面向开放世界的具身多智能体决策", "h": false}, {"p": "真实世界远比实验室中的理想化任务设定更加开放与复杂。环境状态持续变化，交互对象不断演化，协作关系动态调整，任务目标也可能随时间发生改变。对于具身智能体而言，真正的挑战并非仅是在预定义条件下完成既定任务，而是在不确定、动态和开放的环境中持续感知、推理与决策，并使多智能体系统能够形成、维持和优化有效协作。从这一视角来看，开放性既是具身多智能体研究面临的核心挑战，也是迈向通用具身智能过程中必须解决的关键问题。本报告以“面向开放世界的具身多智能体决策”为主题，围绕开放环境下具身智能体面临的感知理解、决策规划、协同交互与适应学习等核心问题，探讨可能的技术路径与发展方向。同时，结合我们近期在相关方向上的探索实践，分享一些阶段性的思考与研究进展。", "h": false}, {"img": "articles/ccf-oscon-forum/10.webp", "w": 186, "h": 191}, {"p": "孙丹枫", "h": false}, {"p": "杭州电子科技大学计算机学院副教授、博导，智能与软件技术研究所副所长，德国马格德堡大学博士，CCF会员。主攻视控协同控制、工业具身智能等方向，主持国家科技重大专项课题、省青稞等多项省部级以上项目，发表SCI/EI索引论文60余篇，制定国家标准6项，获多项省部级一等奖。深耕工业智能机器人技术研发和智能化产线工程落地。", "h": false}, {"p": "从视控一体到具身智能:工业智能机器人的技术与应用", "h": false}, {"p": "面向多品种小批量柔性制造需求，传统示教型机器人难以适配非结构化、动态变化的车间工况。视控一体技术打通视觉感知与运动控制闭环，是工业机器人智能化升级的关键，但仍存在感知控制耦合度低、环境泛化能力弱、自主决策缺失等短板。工业具身智能构建感联知控的全自主闭环体系，将成为柔性制造的核心技术路线。本次报告将围绕视控一体、工业具身智能等方面技术和应用进行汇报。", "h": false}, {"img": "articles/ccf-oscon-forum/11.webp", "w": 138, "h": 142}, {"p": "薛栋梁", "h": false}, {"p": "浙江省北大信息技术高等研究院高级工程师，工业物联操作系统实验室主任，上海交通大学计算机学院副研究员。中国计算机学会高级会员，系统软件专委执委，体系结构专委执委，上海市计算机学会存储专委副主任。 主要研究方向为具身智能，系统软件，存储系统，体系结构等。主持国家重大科研仪器研制课题，上海市自然科学基金面上项目，浙江省领雁项目以及多项企业项目，作为技术负责人，研发了矽璓工业物联操作系统（<a href=\"https://www.gitlink.org.cn/xuos/xiuos\" target=\"_blank\" rel=\"noopener\">https://www.gitlink.org.cn/xuos/xiuos</a>），已经应用到了全国数十个城市的几十家企业，取得了较好的经济效益和社会效益。发表CCF-A类论文多篇，获得发明专利30余项，相关成果获得2020年度上海市技术发明一等奖和2025年度上海市计算机学会技术发明一等奖。", "h": false}, {"p": "基于矽璓操作系统的关节控制与管理", "h": false}, {"p": "机器人关节是机械臂、四足、人形机器人等具身智能设备的核心执行单元，高精准控制与低成本开发是行业共同目标。矽璓操作系统打造面向具身机器人的关节运动控制方案：依托硬件定时中断实现高频电流环闭环运算，结合抢占式任务调度处理速度环、位置环，保障关节电机高实时、高精度协同控制。方案已在云深处 Lite3 四足机器人、节卡协作机械臂完成工程验证，关节位置、速度、扭矩控制精度对标原厂方案，打通底层驱动到上层运动规划全链路软件栈，有望缓解行业关节控制稳定性差、二次开发门槛高、整机落地成本高等痛点。", "h": false}, {"p": "2026 CCF中国开源大会", "h": false}, {"img": "articles/ccf-oscon-forum/12.webp", "small": "articles/ccf-oscon-forum/12.768.webp", "w": 1080, "h": 459}, {"p": "点击了解详情 ↑ ↑ ↑", "h": false}, {"p": "2026 CCF 中国开源大会（CCF ChinaOSC）拟于 2026年8月15日至16日 在 重庆・山城国际会议中心 召开。", "h": false}, {"p": "大会报名渠道已开启，欢迎开源领域学术界、企业界、教育界的学者、从业者、师生等前来参会，共见中国开源新征程！", "h": false}, {"p": "大会官网", "h": false}, {"p": "<a href=\"https://chinaosc.ccf.org.cn\" target=\"_blank\" rel=\"noopener\">https://chinaosc.ccf.org.cn</a>", "h": false}, {"img": "articles/ccf-oscon-forum/13.webp", "w": 400, "h": 400}, {"p": "大会报名链接：", "h": false}, {"p": "<a href=\"https://ccf.org.cn/2026COSC\" target=\"_blank\" rel=\"noopener\">https://ccf.org.cn/2026COSC</a>", "h": false}, {"p": "扫码立即报名！", "h": false}, {"img": "articles/ccf-oscon-forum/14.webp", "w": 84, "h": 84}]}, "whitepaper-v0-1": {"src": "https://mp.weixin.qq.com/s/bwhBaF-eplYMF_YonkyFaw", "title": "CCF泛在操作系统开放社区 |《具身智能操作系统技术白皮书》发布", "blocks": [{"img": "articles/whitepaper-v0-1/01.gif", "w": 980, "h": 100}, {"p": "近日，CCF泛在操作系统开放社区发布《具身智能操作系统技术白皮书》。白皮书从当前具身智能产业的发展现状出发，系统梳理并分析了当前具身智能软件系统开发中的若干问题，提出了一种面向具身智能的新型操作系统设计，旨在以操作系统范式重构具身智能的工程基础，并为构建大规模、可持续的具身智能产业生态提供支撑。", "h": false}, {"img": "articles/whitepaper-v0-1/02.webp", "w": 556, "h": 746}, {"p": "白皮书摘要", "h": false}, {"p": "具身智能正处于快速发展阶段，随着 VLA（视觉-语言-动作）大模型等关键技术的突破，机器人的通用感知、规划决策与行动执行等能力显著提升，应用前景极为广阔，具身智能有望成为万亿级规模产业。然而，目前让具身智能机器人稳定、高效地执行真实任务、掌握所需技能，仍然高度依赖大量专业化、定制化的工程开发，效率低下，成本高昂。其根本原因在于当前具身智能的软件算法模型与硬件物理本体之间存在高度紧耦合关系，导致“硬件难适配、软件难复用”。", "h": false}, {"p": "具身智能产业要迈向万亿级规模，必然需要类似于通用操作系统之于计算机产业那样的共性基础设施，将机器人硬件与软件解耦，支撑生态化分工、跨平台复用与规模化应用。", "h": false}, {"p": "白皮书提出一种面向具身智能的新型操作系统设计——EAIOS（Embodied AI Operating System），试图以操作系统范式重构具身智能的工程基础。EAIOS 采用“原语–服务–技能–任务”对机器人的行动进行抽象，采用“对象”为基本单元构建映像外部世界的虚拟表征空间，引入世界模型（World Model）与安全内核作为核心运行时支撑，自底向上统一异构硬件抽象，并向上提供标准化的行动接口。", "h": false}, {"p": "在执行层面， EAIOS 通过世界模型对大模型生成的规划与行为进行推演与验证，在物理执行前确保其满足安全约束与价值伦理要求，提升系统的可靠性与可控性。这种设计有效实现了具身智能中“身体”（硬件系统）与“大脑”（模型与软件系统）的解耦，使大模型提供者、技能开发者与硬件开发商能够独立分工发展，为构建大规模、可持续的具身智能产业生态提供基础支撑。白皮书将系统性阐述 EAIOS 的整体架构、关键设计理念与接口规范。相关参考实现 Robonix 将以开源形式发布。", "h": false}, {"p": "白皮书目录", "h": false}, {"p": "一、引言", "h": false}, {"p": "（1）具身智能有望形成新的万亿产业", "h": false}, {"p": "（2）目前具身智能缺乏能支撑万亿产业生态的共性关键基础设施", "h": false}, {"p": "（3）白皮书的工作与意义", "h": false}, {"p": "二、具身智能系统技术现状", "h": false}, {"p": "（1）具身智能的定义与范式", "h": false}, {"p": "（2）具身智能系统", "h": false}, {"p": "（3）具身智能软件系统的实现路径", "h": false}, {"p": "（4）具身智能软件系统现状", "h": false}, {"p": "（5）具身智能系统对新型操作系统的迫切需求", "h": false}, {"p": "三、具身智能操作系统的架构设计", "h": false}, {"p": "（1）设计目标与核心定义", "h": false}, {"p": "（2）核心概念与抽象体系", "h": false}, {"p": "（3）感知空间：环境与本体的数字化重构", "h": false}, {"p": "（4）认知空间", "h": false}, {"p": "（5）动作空间", "h": false}, {"p": "（6）具身模型与 EAIOS 抽象概念的关系", "h": false}, {"p": "（7）支持现场实时智能计算的安全内核", "h": false}, {"p": "（8）运行视图", "h": false}, {"p": "（9）案例：基于厂商 VLA 模型的“室内巡检”", "h": false}, {"p": "（10）案例：基于标准原语的“室内巡检”", "h": false}, {"p": "四、新型具身智能计算硬件", "h": false}, {"p": "（1）现有计算硬件的局限", "h": false}, {"p": "（2）下一代具身智能计算硬件：原则、参考架构与接口", "h": false}, {"p": "（3）基于虚拟机监控器的具身智能软硬件协同架构", "h": false}, {"p": "五、测试与验证", "h": false}, {"p": "（1）系统基本能力测试", "h": false}, {"p": "（2）运行时行为与故障场景测试", "h": false}, {"p": "（3）回归测试与基准用例集", "h": false}, {"p": "六、开放生态与社区", "h": false}, {"p": "七、典型应用场景", "h": false}, {"p": "（1）酒店服务机器人", "h": false}, {"p": "（2）巡检机器人（楼宇/园区/工厂）", "h": false}, {"p": "（3）物流机器人（仓内搬运/转运）", "h": false}, {"p": "（4）智能工业机器人（装配/协同/复杂工艺）", "h": false}, {"p": "（5）移动操作机器人", "h": false}, {"p": "（6）护理机器人（养老/助残/康复）", "h": false}, {"p": "八、路线图", "h": false}, {"p": "九、附录", "h": false}, {"p": "（1）名词解释", "h": false}, {"p": "（2）系统接口总览", "h": false}, {"p": "十、致谢", "h": false}, {"p": "下面是白皮书的一些要点，更多详细内容请获取原文阅读", "h": false}, {"img": "articles/whitepaper-v0-1/03.webp", "small": "articles/whitepaper-v0-1/03.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/04.webp", "small": "articles/whitepaper-v0-1/04.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/05.webp", "small": "articles/whitepaper-v0-1/05.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/06.webp", "small": "articles/whitepaper-v0-1/06.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/07.webp", "small": "articles/whitepaper-v0-1/07.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/08.webp", "small": "articles/whitepaper-v0-1/08.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/09.webp", "small": "articles/whitepaper-v0-1/09.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/10.webp", "small": "articles/whitepaper-v0-1/10.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/11.webp", "small": "articles/whitepaper-v0-1/11.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/12.webp", "small": "articles/whitepaper-v0-1/12.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/13.webp", "small": "articles/whitepaper-v0-1/13.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/14.webp", "small": "articles/whitepaper-v0-1/14.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/15.webp", "small": "articles/whitepaper-v0-1/15.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/16.webp", "small": "articles/whitepaper-v0-1/16.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/17.webp", "small": "articles/whitepaper-v0-1/17.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/18.webp", "small": "articles/whitepaper-v0-1/18.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/19.webp", "small": "articles/whitepaper-v0-1/19.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/20.webp", "small": "articles/whitepaper-v0-1/20.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/21.webp", "small": "articles/whitepaper-v0-1/21.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/22.webp", "small": "articles/whitepaper-v0-1/22.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/23.webp", "small": "articles/whitepaper-v0-1/23.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/24.webp", "small": "articles/whitepaper-v0-1/24.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/25.webp", "small": "articles/whitepaper-v0-1/25.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/26.webp", "small": "articles/whitepaper-v0-1/26.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/27.webp", "small": "articles/whitepaper-v0-1/27.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/28.webp", "small": "articles/whitepaper-v0-1/28.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/29.webp", "small": "articles/whitepaper-v0-1/29.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/30.webp", "small": "articles/whitepaper-v0-1/30.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/31.webp", "small": "articles/whitepaper-v0-1/31.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/32.webp", "small": "articles/whitepaper-v0-1/32.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/33.webp", "small": "articles/whitepaper-v0-1/33.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/34.webp", "small": "articles/whitepaper-v0-1/34.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/35.webp", "small": "articles/whitepaper-v0-1/35.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/36.webp", "small": "articles/whitepaper-v0-1/36.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/37.webp", "small": "articles/whitepaper-v0-1/37.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/38.webp", "small": "articles/whitepaper-v0-1/38.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/39.webp", "small": "articles/whitepaper-v0-1/39.768.webp", "w": 1080, "h": 608}, {"img": "articles/whitepaper-v0-1/40.webp", "small": "articles/whitepaper-v0-1/40.768.webp", "w": 1080, "h": 608}, {"p": "本文来源/资源获取", "h": false}, {"p": "《具身智能操作系统白皮书》由 CCF 泛在操作系统开放社区技术委员会指导，矽望开源社区组织编写完成。", "h": false}, {"p": "<a href=\"https://robonix.cn/_robonix/media/migration-1222/syswonder/Syswonder_EAIOS_whitepaper-v0.1.pdf\" target=\"_blank\" rel=\"noopener\">阅读《具身智能操作系统技术白皮书》v0.1（PDF）</a>", "h": false}]}, "v1-1-beta": {"src": "https://github.com/syswonder/robonix/releases/tag/v1.1.0-beta.1", "title": "Robonix v1.1.0-beta.1", "html": "<p>This is a pre-release of Robonix 1.1.0, published for the invite-only beta of <a href=\"https://hub.robonix.ai\">Robonix Hub</a>, the web console that installs, configures and runs Robonix deployments on a robot. Hub installs this tag; beta testers should use it rather than <code>dev</code>.</p>\n<p>Documentation: <a href=\"https://book.robonix.ai/\">book.robonix.ai</a> · Package catalog: <a href=\"https://packages.robonix.ai/\">packages.robonix.ai</a> · Website: <a href=\"https://robonix.ai\">robonix.ai</a> · Robonix Hub (beta): <a href=\"https://hub.robonix.ai\">hub.robonix.ai</a></p>\n<h2>I. Major New Features</h2>\n<ul>\n<li>Scene: DualMap as a selectable perception backend, and the default where the image carries it (experimental) @enkerewpo</li>\n<li>Scene: object corrections as contracts and MCP tools; objects that are visibly gone leave the map @enkerewpo</li>\n<li>Scene: the semantic map drawn with rerun in the web UI @enkerewpo</li>\n<li>Executor: result verification, with a VLM verifier, a position-and-yaw scene verifier, and overlapping rules @KouweiLee @1mujue</li>\n<li>Pilot: sessions survive a restart, the planner sees a current camera frame each round, and the prompt keeps a cache-stable prefix with bounded history @enkerewpo</li>\n<li>Runtime: one provider lifecycle for every package; a provider that exits is reported at once and reaped @enkerewpo</li>\n<li>Liaison: hands-free voice events streamed to clients, and voice capture a client can end early @enkerewpo</li>\n<li><code>rbnx</code>: each deployment records which package commits it ran @enkerewpo</li>\n</ul>\n<h2>II. Fixes</h2>\n<ul>\n<li>Speech: long Tencent TTS input is split @i6bimua</li>\n<li>Scene: unchanged VLM inference is reused @lusunn111</li>\n<li>Scribe: builds on non-Unix targets @ohhhHwH</li>\n<li>Build: LoongArch64 builds with a system <code>protoc</code> @BoneInscri</li>\n<li>Webots: remote viewer assets load through the proxy @agicy</li>\n<li>Scene and Webots: malformed upstream messages no longer stop the scene service, its web UI stays on loopback by default, depth images carry their optical frame, and a freshly installed machine runs the quickstart @enkerewpo</li>\n</ul>\n<h2>III. Versioning</h2>\n<ul>\n<li>Tag <code>v1.1.0-beta.1</code>. Every Rust crate reports <code>1.1.0-beta.1</code> and every Python package <code>1.1.0b1</code> (the same version in PEP 440 form); through 1.0.0 they read 0.1.0 and 0.0.0 to 0.1.0rc1.</li>\n<li>Further pre-releases follow as <code>-beta.N</code>, then <code>-rc.N</code>, before 1.1.0.</li>\n</ul>\n<h2>IV. Platforms</h2>\n<ul>\n<li>While preparing the Robonix Hub beta, the Webots TIAGo quickstart ran end to end through Hub on Ubuntu 22.04 (x86_64), on <code>dev</code> shortly before this tag.</li>\n</ul>\n<p><strong>Full Changelog</strong>: <a href=\"https://github.com/syswonder/robonix/compare/v1.0.0...v1.1.0-beta.1\">v1.0.0...v1.1.0-beta.1</a> · <a href=\"https://github.com/syswonder/robonix/blob/dev/CHANGELOG.md\">CHANGELOG.md</a></p>"}, "v1-0-0": {"src": "https://github.com/syswonder/robonix/releases/tag/v1.0.0", "title": "Robonix v1.0.0", "html": "<p>This is the first official release of Robonix, an operating system for embodied intelligence.</p>\n<p>Documentation: <a href=\"https://book.robonix.ai/\">book.robonix.ai</a> · Package catalog: <a href=\"https://packages.robonix.ai/\">packages.robonix.ai</a> · Website: <a href=\"https://robonix.ai\">robonix.ai</a></p>\n<h2>I. Major New Features</h2>\n<ul>\n<li>Shared capability contracts under <code>capabilities/</code>, with codegen to gRPC / MCP / ROS 2 bindings @enkerewpo</li>\n<li>Eight system components: atlas (registry &amp; discovery), soma (body model), scene (environment estimate), pilot (VLM planning), executor (plan execution), liaison (chat &amp; voice), vitals (health), scribe (journal) @enkerewpo @KouweiLee @AuYang261 @LittleRookie1115 @lhw2002426 @ken4647</li>\n<li>Scene: object tracking with relations, occupancy grid, and a 2D/3D web viewer @enkerewpo @HeartLinked @Origamii520</li>\n<li><code>rbnx</code> CLI: <code>build</code>, <code>boot</code>, <code>shutdown</code>, <code>chat</code>, <code>caps</code>, and more @enkerewpo</li>\n<li>Package catalog at <a href=\"https://packages.robonix.ai/\">packages.robonix.ai</a> publishing every package and robot deployment @enkerewpo</li>\n</ul>\n<h2>II. Robot Deployments</h2>\n<ul>\n<li><strong>AgileX Ranger Mini v3</strong>: mapping / navigation / voice, optional Piper arm @enkerewpo</li>\n<li><strong>DEEP Robotics Lite3</strong>: quadruped with MID-360 lidar and Orbbec RGB-D camera @Bunnycxk</li>\n<li><strong>DEEP Robotics Lynx S10</strong>: wheeled quadruped with InternVLA vision-language navigation @1mujue</li>\n<li><strong>Unitree Go2</strong>: mapping, semantic navigation, audio bridge @Origamii520</li>\n<li><strong>Yobotics Y20W</strong>: chassis control, navigation, speech, scene understanding @chenx1118</li>\n<li><strong>WHEELTEC R550 mini_tank</strong>: tracked chassis, 2D SLAM mapping @sherry-part</li>\n<li><strong>Yahboom ROSMASTER X3</strong>: guarded short-distance ROS 1 navigation over rosbridge @luoyg0831-a11y</li>\n<li><strong>Hantewin Benben</strong>: mapping / navigation / speech @Futaba19-c</li>\n<li><strong>BeingBeyond D1</strong>: dexterous-hand pick / place / stack / sort skills @Ciliphen</li>\n<li><strong>AgileX Dual Piper</strong>: dual-arm transfer with factory CAN grippers @LittleRookie1115</li>\n<li><strong>WowRobo Roboarm</strong>: five-axis LeRobot Koch arm grasping @gaoyz1235</li>\n<li><strong>LinkerBot LinkerHand O6</strong>: standalone dexterous-hand gesture skills @Ciliphen</li>\n<li><strong>Webots TIAGo Lite</strong> (simulation): the full stack with no robot hardware @enkerewpo</li>\n<li><strong>Minecraft Bot</strong> (simulation): autonomous Minecraft player body @ZZJJWarth</li>\n</ul>\n<h2>III. Platforms</h2>\n<ul>\n<li>Tested on Ubuntu 22.04, Debian 13, and NVIDIA Jetson (JetPack 6.2, L4T 36.4.3)</li>\n<li>Capability providers that use ROS 2 are built and tested against <a href=\"https://docs.ros.org/en/humble/\">ROS 2 Humble</a></li>\n</ul>\n<p><strong>Full Changelog</strong>: <a href=\"https://github.com/syswonder/robonix/blob/main/CHANGELOG.md\">https://github.com/syswonder/robonix/blob/main/CHANGELOG.md</a></p>"}, "v0-1-rc1": {"src": "https://github.com/syswonder/robonix/releases/tag/v0.1-rc1", "title": "Robonix v0.1-rc1", "html": "<h2>What's Changed</h2>\n<ul>\n<li>system structure: refactoring code structure according to system architecture by @enkerewpo in https://github.com/syswonder/robonix/pull/2</li>\n<li>fix some small issues about thread safety and add requirements.txt by @KouweiLee in https://github.com/syswonder/robonix/pull/5</li>\n<li>feat: add param to node by @lhw2002426 in https://github.com/syswonder/robonix/pull/6</li>\n<li>feat: add rust robonix according to EAIOS whitepaper by @enkerewpo in https://github.com/syswonder/robonix/pull/13</li>\n<li>Merge amcl and activator to nav2 and boot on ranger successfully by @KouweiLee in https://github.com/syswonder/robonix/pull/12</li>\n<li>Asr by @kaileliu in https://github.com/syswonder/robonix/pull/11</li>\n<li>Fix pypath by @lhw2002426 in https://github.com/syswonder/robonix/pull/15</li>\n<li>feat: introduce webots demo package for rust robonix framework by @enkerewpo in https://github.com/syswonder/robonix/pull/16</li>\n<li>chore: update submodule configurations and enhance issue templates by @enkerewpo in https://github.com/syswonder/robonix/pull/19</li>\n<li>feat: integrate memsearch for agent memory system by @HeartLinked in https://github.com/syswonder/robonix/pull/22</li>\n<li>fix: address security vulnerabilities, bugs, and robustness issues by @enkerewpo in https://github.com/syswonder/robonix/pull/24</li>\n<li>Feat/speech service by @HustWolfzzb in https://github.com/syswonder/robonix/pull/25</li>\n<li>feat: deploy + package manifest config spec implementation + system code update (atlas, pilot, executor; atlas API migration) by @enkerewpo in https://github.com/syswonder/robonix/pull/27</li>\n<li>docs: README updates post-PR-#27 merge by @enkerewpo in https://github.com/syswonder/robonix/pull/30</li>\n<li>feat(cli): add rbnx init and rbnx package-new commands by @lhw2002426 in https://github.com/syswonder/robonix/pull/29</li>\n<li>feat. add complete capability state machine transition and lifecycle management by @enkerewpo in https://github.com/syswonder/robonix/pull/31</li>\n<li>Dev liaison by @kaileliu in https://github.com/syswonder/robonix/pull/32</li>\n<li>rust/_deprecated: drop 113 stale files by @enkerewpo in https://github.com/syswonder/robonix/pull/35</li>\n<li>add RTDL planning flow by @KouweiLee in https://github.com/syswonder/robonix/pull/37</li>\n</ul>\n<h2>New Contributors</h2>\n<ul>\n<li>@enkerewpo made their first contribution in https://github.com/syswonder/robonix/pull/2</li>\n<li>@KouweiLee made their first contribution in https://github.com/syswonder/robonix/pull/5</li>\n<li>@lhw2002426 made their first contribution in https://github.com/syswonder/robonix/pull/6</li>\n<li>@kaileliu made their first contribution in https://github.com/syswonder/robonix/pull/11</li>\n<li>@HeartLinked made their first contribution in https://github.com/syswonder/robonix/pull/22</li>\n<li>@HustWolfzzb made their first contribution in https://github.com/syswonder/robonix/pull/25</li>\n</ul>\n<p><strong>Full Changelog</strong>: https://github.com/syswonder/robonix/commits/v0.1-rc1</p>"}};
