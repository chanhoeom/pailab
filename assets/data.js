/* PAI Lab site content. Edit this file only to update the website. */
window.LAB = {
  name: "PAI Lab", full: "Perception & AI Lab", school: "GSAIM · Chung-Ang University",

  stats: [
    { n: "20", l: "Publications", s: "Top-tier venues since 2019" },
    { n: "8", l: "Registered patents", s: "KR · US · EP" },
    { n: "11", l: "Ongoing projects", s: "Government & industry" },
    { n: "3", l: "Tech transfers", s: "Deployed with Bucheon City" }
  ],

  venues: ["NeurIPS", "CVPR", "ICCV", "ECCV", "AAAI", "ICLR Workshop", "ICASSP", "TPAMI", "TIP", "TCSVT"],

  research: [
    { k: "SEE", kw: ["Person Re-ID", "Person Search", "Video Anomaly Detection", "Domain Generalization"], t: "CCTV AI", d: "Find people and unusual events in CCTV video.", media: "assets/vid/see.mp4", poster: "assets/vid/see_poster.jpg",
      papers: [["ICCV'21", "STMN"], ["TPAMI'22", "ISGAN"], ["AAAI'27", "CORE-VAD"]] },
    { k: "SEARCH", kw: ["Text-Image Retrieval", "Video Retrieval", "Audio-Visual Retrieval", "Composed Retrieval"], t: "Retrieval", d: "Search images, video and audio with words.", anim: "search", img: "assets/img/search.jpg",
      papers: [["NeurIPS'26", "TF-PRVR"], ["CVPR'25", "GOAL"], ["TIP'26", "FAST-GOAL"]] },
    { k: "REASON", kw: ["Video Agents", "Multi-Camera Reasoning", "Vision-Language Models"], t: "Agentic AI", d: "Agents that watch many cameras and answer questions.", media: "assets/vid/reason.mp4", poster: "assets/vid/reason_poster.jpg",
      papers: [["Preprint'26", "Panoptes"], ["ICLR-W'26", "VIRAL"], ["ICCV'25", "DiffPS"]] },
    { k: "ACT", kw: ["Drone VLA", "Vision-Language Navigation", "World Models", "Remote Sensing"], t: "Physical AI", d: "Drones that understand language and fly on their own.", media: "assets/vid/act_drone.mp4", poster: "assets/vid/act_drone_poster.jpg", rmedia: "assets/vid/act_flight.mp4", rposter: "assets/vid/act_flight_poster.jpg",
      papers: [["Preprint'26", "Flygon"], ["Preprint'26", "Preflight"], ["Preprint'26", "Gravity & Flight"]] }
  ],

  highlights: [
    { k: "Technology transfer", t: "CCTV AI transferred to CUDO", d: "3 CCTV technologies, now field-tested with Bucheon City:",
      img: "assets/img/mou2.jpg", pills: [["ok", "VLM-based CCTV anomaly analysis"], ["ok", "Domain-generalized person Re-ID"], ["ok", "Text-to-image person Re-ID"]], more: ["#projects", "Transfer details"] },
    { k: "Joint Research", t: "Re-ID on a Boston Dynamics robot", d: "Our person re-identification model runs on Spot, the four-legged robot.",
      youtube: "zFUHi3_oiXk", clip: "assets/vid/spot.mp4", cposter: "assets/vid/spot_poster.jpg", pills: [["", "Person Re-ID"], ["", "Spot"]] },
    { k: "Recognition", t: "ICCV 2025 Highlight", d: "DiffPS was selected as a Highlight paper at ICCV 2025, top 2.35% of 11,152 submissions.",
      img: "assets/gal/251019_4.jpg", pills: [["", "ICCV 2025"], ["ok", "Highlight ✓"]] }
  ],

  selected: ["C020", "C019", "C009", "C005", "J009", "C013"],

  news: [
    ["26.12.02", "<b>AAAI 2027</b> paper accepted (CORE-VAD)"],
    ["26.09.25", "<b>NeurIPS 2026</b> paper accepted (TF-PRVR)"],
    ["26.09.01", "Three new M.S. students joined the lab"],
    ["26.07.28", "Invited talk at Nankai University E-Forum"],
    ["26.07.01", "Selected for the national AI computing support program"],
    ["26.04.30", "New project: AI-based next-generation security products"],
    ["26.04.17", "New project: Culture technology R&D (KOCCA)"],
    ["26.03.12", "<b>IEEE TIP</b> paper accepted (FAST-GOAL)"],
    ["26.03.01", "<b>IEEE TCSVT</b> paper accepted (AceVFI)"]
  ],

  seats: [
    { t: "M.S. / Ph.D. student", o: "Fall 2027 · Spring 2028", d: "This seat is waiting for you. Video AI, retrieval, drones." },
    { t: "Undergraduate intern", o: "Anytime", d: "Start research early. Real papers, real robots." }
  ],

  prof: {
    name: "Chanho Eom", ko: "엄찬호", role: "Assistant Professor", img: "assets/people/eom.jpg?v=2",
    info: ["Graduate School of Advanced Imaging Science, Multimedia & Film (GSAIM)", "Chung-Ang University · Room 313, Building 305", "cheom@cau.ac.kr · +82-2-820-5307"],
    edu: ["Ph.D. EEE, Yonsei University (2017–2023)", "B.S. EEE, Yonsei University (2012–2017)"],
    exp: ["Assistant Professor, CAU (2023–)", "Independent Director, SensorWay (2024–)", "Technical Advisor, CUDO Communication (2026–)", "Technical Advisor, Peach AI (2025–2026)", "Research Engineer, Samsung SAIT (2023)"],
    awards: ["IEIE Excellence Paper Award (2021)", "NeurIPS Travel Award (2019)", "FREE Best Paper Award (2019)", "Associate Editor, IEIE Trans. SPC", "Reviewer: TPAMI, TIP, CVPR, NeurIPS, ..."]
  },

  people: [
    { g: "Ph.D. Students", list: [
      ["Giyeol Kim", "giyeol", "Person Re-ID · Search · Diffusion", "giyeolkim"],
      ["Hyeonseo Lee", "hyeonseo", "Re-ID · Domain Generalization", "hswith"] ] },
    { g: "M.S. Students", list: [
      ["Juhyun Park", "juhyun", "Anomaly Detection", "juhyunpark"],
      ["Gyuwon Han", "gyuwon", "Video · Text · Audio Retrieval", "jshfu"],
      ["Yejong Joo", "yejong", "Video Understanding · Medical AI", "juyejong"],
      ["Hyungyu Choi", "hyungyu", "Image · Text Retrieval", "qkenr0804"],
      ["Jinseong Kim", "jinseong", "Aerial Object Detection", "rlawlstjd0115"],
      ["Soonhyung Kwon", "soonhyung", "Aerial Object Detection", "tnsgud0303"] ] },
    { g: "Incoming M.S.", note: "Sep 2026", list: [
      ["Taerim Kim", "taerim", "M.S. Student"], ["Seunghun You", "seunghun", "M.S. Student"], ["Hayun Lee", "hayun", "M.S. Student"] ] },
    { g: "Co-supervised", note: "with Prof. Jihyong Oh", list: [
      ["Dahyeon Kye", "dahyeon", "Ph.D.", "rpekgus"], ["Jeahun Sung", "jeahun", "Ph.D.", "jhseong"], ["Changhyun Roh", "changhyun", "Ph.D.", "changhyunroh"],
      ["Seungho Choi", "seungho", "Ph.D.", "choiseungho1019"], ["Sukhun Ko", "sukhun", "M.S.", "looloo330"], ["Weeyoung Kwon", "weeyoung", "M.S.", "weeyoungkwon"],
      ["Seokhyun Yoon", "seokhyun", "M.S.", "hisn16"], ["Jeongho Seo", "jeongho", "M.S.", "jeonghoseo"] ] },
    { g: "Undergraduate Interns", list: [
      ["Sooyeon Kim", "sooyeon", "Intern"], ["Myeonghoon Jin", "myeonghoon", "Intern"],
      ["Moonseung Choi", "moonseung", "M.S. from Mar 2027"], ["Sangmin Kim", "sangmin", "M.S. from Mar 2028"] ] }
  ],
  alumni: [["Giyeol Kim", "M.S. 2026 → Ph.D. at PAI Lab"], ["Hyeonseo Lee", "M.S. 2026 → Ph.D. at PAI Lab"]],
  collab: [["Bumsub Ham", "Yonsei"], ["Jihyong Oh", "CAU"], ["Youngkyun Jang", "Google DeepMind"], ["Seonguk Seo", "Meta AI"], ["Sunghwan Hong", "ETH Zurich"],
    ["Xiaobin Liu", "Nankai Univ."], ["Dongyub Lee", "Zoom"], ["Jihwan Bang", "Qualcomm"], ["Joonsang Yu", "NAVER CLOVA"], ["ByungIn Yoo", "SAIT"]],

  /* t: c=conference j=journal u=preprint · hi: highlight venue badge */
  pubs: [
    { id: "C019", y: 2026, t: "c", ti: "TF-PRVR: Training-Free Partially Relevant Video Retrieval", au: "Giyeol Kim and Chanho Eom", v: "NeurIPS 2026", vf: "Neural Information Processing Systems (NeurIPS), Dec. 2026", img: "2026-xxxx-PRVR", hi: 1 },
    { id: "C014", y: 2026, t: "c", ti: "FLAIR: Frequency- and Locality-Aware Implicit Neural Representations", au: "Sukhun Ko, SeokHyun Youn, Dahyeon Kye, Kyle Min, Chanho Eom, and Jihyong Oh", v: "CVPR 2026 Findings", vf: "IEEE/CVF CVPR Findings, Jun. 2026" },
    { id: "J010", y: 2026, t: "j", ti: "Generalizable Large Language Model Based Human Keypoint Localization for Emotion Recognition", au: "Jianing Li, Xiaobin Liu, Chanho Eom, Shuang Yang, Jianzhong He, Hantao Yao, and Jing Yuan", v: "Pattern Recognition", vf: "Pattern Recognition, vol. 174, Jun. 2026 · IF 7.6", co: "PKU · USTC · HKPU · Nankai" },
    { id: "J009", y: 2026, t: "j", ti: "FAST-GOAL: Fast and Efficient Global-local Object Alignment Learning", au: "Hyungyu Choi*, Young Kyun Jang*, and Chanho Eom", v: "IEEE TIP", vf: "IEEE Transactions on Image Processing, vol. 35, Apr. 2026 · IF 13.7", img: "2026-TIP-FastGOAL", co: "Google DeepMind", hi: 1 },
    { id: "J008", y: 2026, t: "j", ti: "DiCo: Disentangled Concept Representation for Text-to-image Person Re-identification", au: "Giyeol Kim and Chanho Eom", v: "Neurocomputing", vf: "Neurocomputing, vol. 675, Apr. 2026" },
    { id: "C013", y: 2026, t: "c", ti: "COVA: Text-guided Composed Retrieval for Audio-Visual Content", au: "Gyuwon Han*, Young Kyun Jang*, and Chanho Eom", v: "ICASSP 2026", vf: "IEEE ICASSP, May 2026", img: "2026-ICASSP-COVA", co: "Google DeepMind" },
    { id: "C012", y: 2026, t: "c", ti: "VIRAL: Visual Representation Alignment for Multimodal Large Language Models", au: "Heeji Yoon, Jaewoo Jung, Junwan Kim, Hyungyu Choi, Heeseong Shin, Sangbeom Lim, Honggyu An, Chaehyun Kim, Jisang Han, Donghyun Kim, Chanho Eom, Sunghwan Hong, and Seungryong Kim", v: "ICLR 2026 Workshop", vf: "ICLR Workshop, Apr. 2026", img: "2026-ICLRW-VIRAL", co: "ETH Zurich · NYU" },
    { id: "J007", y: 2026, t: "j", ti: "Modality-Specific Expert Guiding for Visible-Infrared Person Re-Identification", au: "Xinyu Guo, Xiaobin Liu, Zishao Qiao, Nan Hu, Jianing Li, Chanho Eom, and Jing Yuan", v: "JVCI", vf: "J. Visual Communication and Image Representation, vol. 117, Apr. 2026" },
    { id: "J006", y: 2026, t: "j", ti: "AceVFI: A Comprehensive Survey of Advances in Video Frame Interpolation", au: "Dahyeon Kye, Changhyun Roh, Sukhun Ko, Chanho Eom, and Jihyong Oh", v: "IEEE TCSVT", vf: "IEEE Trans. Circuits and Systems for Video Technology, vol. 36, Mar. 2026 · IF 11.1", img: "2026-TCSVT-AceVFI" },
    { id: "J005", y: 2026, t: "j", ti: "MoCHA-former: Moiré-Conditioned Hybrid Adaptive Transformer for Video Demoiréing", au: "Jeahun Seong, Changhyun Roh, Chanho Eom, and Jihyong Oh", v: "Neurocomputing", vf: "Neurocomputing, vol. 669, Mar. 2026" },
    { id: "C009", y: 2025, t: "c", ti: "DiffPS: Leveraging Prior Knowledge of Diffusion Model for Person Search", au: "Giyeol Kim*, Sooyoung Yang*, Jihyong Oh, Myungjoo Kang, and Chanho Eom", v: "ICCV 2025", vf: "IEEE/CVF ICCV, Oct. 2025", img: "2025-ICCV-DiffPS", aw: "Highlight · Top 2.35%", hi: 1 },
    { id: "J004", y: 2025, t: "j", ti: "Domain Generalization for Person Re-identification: A Survey Towards Domain-Agnostic Person Matching", au: "Hyeonseo Lee, Juhyun Park, Jihyong Oh, and Chanho Eom", v: "Neurocomputing", vf: "Neurocomputing, vol. 649, Oct. 2025", img: "2025-NeuroCom-DGReID" },
    { id: "C005", y: 2025, t: "c", ti: "GOAL: Global-local Object Alignment Learning", au: "Hyungyu Choi*, Young Kyun Jang*, and Chanho Eom", v: "CVPR 2025", vf: "IEEE/CVF CVPR, Jun. 2025", img: "2025-CVPR-GOAL", co: "Google DeepMind", hi: 1 },
    { id: "C004", y: 2025, t: "c", ti: "Subnet-Aware Dynamic Supernet Training for Neural Architecture Search", au: "Jeimin Jeon, Youngmin Oh, Junghyup Lee, Donghyeon Baek, Dohyung Kim, Chanho Eom, and Bumsub Ham", v: "CVPR 2025", vf: "IEEE/CVF CVPR, Jun. 2025", img: "2025-CVPR-NAS" },
    { id: "J003", y: 2025, t: "j", ti: "Cerberus: Attribute-based Person Re-identification Using Semantic IDs", au: "Chanho Eom, Geon Lee, Kyunghwan Cho, Hyeonseok Jung, Moonsub Jin, and Bumsub Ham", v: "ESWA", vf: "Expert Systems with Applications, vol. 259, Jan. 2025 · IF 7.5", img: "2024-ESWA-Cerberus", co: "Hyundai Motor" },
    { id: "J002", y: 2022, t: "j", ti: "Disentangled Representations for Short-Term and Long-Term Person Re-Identification", au: "Chanho Eom, Wonkyung Lee, Geon Lee, and Bumsub Ham", v: "IEEE TPAMI", vf: "IEEE Trans. Pattern Analysis and Machine Intelligence, vol. 44, Dec. 2022 · IF 24.3", img: "2022-TPAMI-ISGAN", hi: 1 },
    { id: "C003", y: 2022, t: "c", ti: "Bi-directional Contrastive Learning for Domain Adaptive Semantic Segmentation", au: "Geon Lee, Chanho Eom, Wonkyung Lee, Hyekang Park, and Bumsub Ham", v: "ECCV 2022", vf: "European Conference on Computer Vision, Oct. 2022", img: "2022-ECCV-UDASS" },
    { id: "C002", y: 2021, t: "c", ti: "Video-based Person Re-identification with Spatial and Temporal Memory Networks", au: "Chanho Eom, Geon Lee, Junghyup Lee, and Bumsub Ham", v: "ICCV 2021", vf: "IEEE/CVF ICCV, Oct. 2021", img: "2021-ICCV-STMN" },
    { id: "J001", y: 2020, t: "j", ti: "Temporally Consistent Depth Prediction with Flow-Guided Memory Units", au: "Chanho Eom, Hyunjong Park, and Bumsub Ham", v: "IEEE T-ITS", vf: "IEEE Trans. Intelligent Transportation Systems, vol. 21, Nov. 2020" },
    { id: "C001", y: 2019, t: "c", ti: "Learning Disentangled Representation for Robust Person Re-identification", au: "Chanho Eom and Bumsub Ham", v: "NeurIPS 2019", vf: "Neural Information Processing Systems, Dec. 2019", img: "2019-NeurIPS-ISGAN", aw: "Travel Award" },

    { id: "U013", y: 0, t: "u", ti: "SENOVA: Sample-Efficient Base-to-Novel Adaptation for Directional Open-Vocabulary Change Detection", au: "Yan Xu, Minghua Wang, Xin Zhao, Xiaobin Liu, Yongjian Deng, and Chanho Eom", co: "Nankai Univ." },
    { id: "U012", y: 0, t: "u", ti: "Gravity and Flight: Learning to Navigate Fine-Grained Remote Sensing Scenes", au: "Yuheng Zong, Minghua Wang, Xin Zhao, Xiaobin Liu, Yongjian Deng, and Chanho Eom", co: "Nankai Univ." },
    { id: "U011", y: 0, t: "u", ti: "Panoptes: Towards Compositional and Continuous Multi-Camera Surveillance", au: "Giyeol Kim*, Youngkyun Jang*, and Chanho Eom", co: "Google DeepMind" },
    { id: "U010", y: 0, t: "u", ti: "Preflight: Collision-Aware Decoding for Drone Vision-Language-Action Models", au: "Jinseong Kim*, Soonhyung Kwon*, Sunghwan Hong*, and Chanho Eom", co: "ETH Zurich" },
    { id: "U009", y: 0, t: "u", ti: "Flygon: Latent World Models for Drone Vision-Language Navigation", au: "Hyungyu Choi, Xiaobin Liu, and Chanho Eom", co: "Nankai Univ." },
    { id: "U008", y: 0, t: "u", ti: "CORE-VAD: Context-aware Video Anomaly Detection under Label Shift", au: "Juhyun Park, Giyeol Kim, and Chanho Eom" },
    { id: "U007", y: 0, t: "u", ti: "HyperSPR: Hyperbolic Surgical Phase Recognition", au: "Hyungyu Choi and Chanho Eom" },
    { id: "U006", y: 0, t: "u", ti: "ICVR: Identity-Referenced Composed Video Retrieval Using Person Images and Text Queries", au: "Gyuwon Han*, Youngkyun Jang*, and Chanho Eom", co: "Google DeepMind" },
    { id: "U005", y: 0, t: "u", ti: "Toward Deployment-ready Surgical Phase Recognition without Procedure-specific Retraining", au: "Yejong Joo*, Hyungyu Choi*, Gyuwon Han, Juhyun Park, Jonghyuk Ahn, and Chanho Eom" },
    { id: "U004", y: 0, t: "u", ti: "SCID: Semantic Appearance and Camera-Guided Identity Alignment for Domain-Generalizable Person Re-Identification", au: "Hyeonseo Lee*, Seungjin Jung*, Jongwon Choi†, and Chanho Eom†" },
    { id: "U003", y: 0, t: "u", ti: "KeyRe-ID: Keypoint-Guided Person Re-Identification using Part-Aware Representation in Videos", au: "Jinseong Kim, Jeonghoon Song, Gyeongseon Baek, Chanho Eom, and Byeongjoon Noh" },
    { id: "U002", y: 0, t: "u", ti: "SEAL: Semantic-aware Single-image Sticker Personalization with a Large-scale Sticker-tag Dataset", au: "Changhyun Roh, Yonghyun Jeong, Jonghyun Lee, Chanho Eom†, and Jihyong Oh†", co: "NAVER · Lunit" },
    { id: "U001", y: 0, t: "u", ti: "R3eVision: A Survey on Robust Rendering, Restoration, and Enhancement for 3D Low-Level Vision", au: "Weeyoung Kwon, Jeahun Seong, Chanho Eom, and Jihyong Oh" }
  ],

  /* s: r=registered a=applied */
  patents: [
    ["r", "US 12,755,514 B2", "US · Oct 2026", "Object re-identification"],
    ["r", "KR 10-3004594", "KR · Aug 2026", "Domain adaptive segmentation"],
    ["r", "EP 4 553 784 B1", "EP · Jul 2026", "3D object perception"],
    ["r", "US 12,561,969 B2", "US · Feb 2026", "Object re-identification"],
    ["r", "KR 10-2678912", "KR · Jun 2024", "Video person re-identification"],
    ["r", "US 11,321,556 B2", "US · May 2022", "Person re-identification"],
    ["r", "KR 10-2262832", "KR · Jun 2021", "Monocular depth estimation"],
    ["r", "KR 10-2225022", "KR · Mar 2021", "Person re-identification"],
    ["a", "KR 10-2026-0256403", "KR · 2026", "Object re-identification training"],
    ["a", "US 19/839,412", "US · Oct 2026", "Video anomaly detection"],
    ["a", "KR 10-2026-0092626", "KR · 2026", "Audio-visual retrieval dataset"],
    ["a", "KR 10-2026-0083330", "KR · 2026", "Text-image object search"],
    ["a", "KR 10-2026-0083329", "KR · 2026", "Video anomaly detection"],
    ["a", "CN 202611444958.9", "CN · 2026", "Diffusion-based object search"],
    ["a", "US 19/810,559", "US · 2025", "Diffusion-based object search"],
    ["a", "KR 10-2025-0133759", "KR · 2025", "Diffusion-based object search"],
    ["a", "KR 10-2025-0043675", "KR · 2025", "Image-text matching"],
    ["a", "US 18/799,660", "US · 2024", "Dynamic supernet NAS"],
    ["a", "JP 2024-102458", "JP · 2024", "3D object perception"],
    ["a", "KR 10-2024-0100942", "KR · 2024", "Dynamic supernet NAS"]
  ],

  projects: [
    ["MSIT · KETI", "Privacy-preserving video anomaly detection", "2026.07–2027.02"],
    ["MCST · KOCCA", "AI for interactive performance content", "2026.04–2028.12"],
    ["MSS · TIPA", "Vision-language search for video archives", "2026.04–2027.12"],
    ["MSIT · IITP", "Metacognitive AGI", "2025.07–2028.12"],
    ["MSS · TIPA", "Scale-up TIPS: multimodal AI", "2025.06–2028.05"],
    ["MSIT · IITP", "Metaverse Convergence Graduate School", "2024.07–2027.12"],
    ["MCST · KOCCA", "Generative AI content R&D talent", "2024.04–2026.12"],
    ["MSIT · NRF", "Excellent young researcher: person search", "2024.04–2027.03"],
    ["MOE · NRF", "BK21 FOUR", "2023.09–2027.08"],
    ["MND · IITP", "Military AI curriculum", "2022.04–2026.12"]
  ],
  pastProjects: ["AI physical security monitoring (KISA)", "Multi-camera Re-ID (Oneness Korea)", "AI disaster response (AIICA)", "HPC support (NIPA)", "Person Re-ID (NAVER)", "SW Star Lab", "Robot Re-ID (Hyundai Motor)", "FlexNet (NRF)", "Missing-person search in CCTV", "AR/VR smart car"],

  gallery: [["assets/img/membership.jpg", "Lab night"], ["assets/img/mou.jpg", "MoU with CUDO & Bucheon"], ["assets/img/iccv_poster.jpg", "ICCV 2025 Highlight"],
    ["assets/img/cudo_exchange.jpg", "Tech exchange with CUDO"], ["assets/img/cudo_demo.jpg", "CUVIA demo with CUDO"], ["assets/vid/drone_poster.jpg", "Our lab's first drone 🚁"]]
};
