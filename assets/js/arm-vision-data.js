// Published benchmark summaries from arm-vision-limits at bbe72ea.
// Sum matched frame counts, take minimum quality retention and peak RSS, and summarize p95 by median.
// https://github.com/ghimiredhikura/arm-vision-limits/tree/bbe72eaadc979d98e20578204cf18732dcde1635/data
window.ARM_VISION_RESULTS = {
  boards: {
    "pi4": {
      name: "Raspberry Pi 4B",
      rate: 6.0,
      seconds: 60,
      placements: {
        "litert+litert": {"tasks":{"tracking":{"solo":[0,720],"shared":[0,720],"quality":null,"p95":[334.1,356.5]},"segmentation":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[98.9,127.1]}},"memory":246.9,"overMemory":false,"passes":0,"runs":2},
      },
    },
    "nano": {
      name: "Jetson Nano",
      rate: 6.0,
      seconds: 60,
      placements: {
        "litert+litert": {"tasks":{"tracking":{"solo":[714,720],"shared":[611,720],"quality":84.09,"p95":[160.4,171.9]},"segmentation":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[102.4,105.6]}},"memory":245.4,"overMemory":false,"passes":0,"runs":2},
        "tensorrt+litert": {"tasks":{"tracking":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[80.7,70.1]},"segmentation":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[102.4,105.0]}},"memory":1545.7,"overMemory":true,"passes":0,"runs":2},
        "litert+tensorrt": {"tasks":{"tracking":{"solo":[714,720],"shared":[713,720],"quality":99.8,"p95":[160.4,161.4]},"segmentation":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[57.8,39.1]}},"memory":1169.5,"overMemory":true,"passes":0,"runs":2},
        "tensorrt+tensorrt": {"tasks":{"tracking":{"solo":[720,720],"shared":[700,720],"quality":97.72,"p95":[80.7,87.1]},"segmentation":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[57.8,42.5]}},"memory":2461.7,"overMemory":true,"passes":0,"runs":2},
      },
    },
    "xavier": {
      name: "Jetson Xavier NX",
      rate: 6.0,
      seconds: 60,
      placements: {
        "litert+litert": {"tasks":{"tracking":{"solo":[717,720],"shared":[712,720],"quality":98.66,"p95":[89.8,98.2]},"segmentation":{"solo":[720,720],"shared":[718,720],"quality":99.52,"p95":[54.5,66.6]}},"memory":248.0,"overMemory":false,"passes":1,"runs":2},
        "tensorrt+litert": {"tasks":{"tracking":{"solo":[720,720],"shared":[719,720],"quality":99.75,"p95":[60.8,58.9]},"segmentation":{"solo":[720,720],"shared":[719,720],"quality":99.82,"p95":[54.5,57.9]}},"memory":1347.6,"overMemory":true,"passes":0,"runs":2},
        "litert+tensorrt": {"tasks":{"tracking":{"solo":[717,720],"shared":[717,720],"quality":99.86,"p95":[89.8,85.0]},"segmentation":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[38.1,33.3]}},"memory":1444.4,"overMemory":true,"passes":0,"runs":2},
        "tensorrt+tensorrt": {"tasks":{"tracking":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[60.8,77.8]},"segmentation":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[38.1,29.5]}},"memory":2542.8,"overMemory":true,"passes":0,"runs":2},
      },
    },
    "orin": {
      name: "Jetson AGX Orin",
      rate: 6.0,
      seconds: 60,
      placements: {
        "litert+litert": {"tasks":{"tracking":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[68.9,67.9]},"segmentation":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[52.7,49.4]}},"memory":245.5,"overMemory":false,"passes":2,"runs":2},
        "tensorrt+litert": {"tasks":{"tracking":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[51.9,49.3]},"segmentation":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[52.7,50.5]}},"memory":1904.0,"overMemory":true,"passes":0,"runs":2},
        "litert+tensorrt": {"tasks":{"tracking":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[68.9,67.7]},"segmentation":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[30.5,29.6]}},"memory":731.9,"overMemory":true,"passes":0,"runs":2},
        "tensorrt+tensorrt": {"tasks":{"tracking":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[51.9,51.8]},"segmentation":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[30.5,31.8]}},"memory":2391.9,"overMemory":true,"passes":0,"runs":2},
      },
    },
    "pi3-low": {
      name: "Raspberry Pi 3B+",
      rate: 1.5,
      seconds: 120,
      placements: {
        "litert+litert": {"tasks":{"tracking":{"solo":[360,360],"shared":[312,360],"quality":79.08,"p95":[346.6,789.2]},"segmentation":{"solo":[360,360],"shared":[360,360],"quality":100.0,"p95":[194.9,384.7]}},"memory":254.6,"overMemory":false,"passes":0,"runs":2},
      },
    },
    "pi3-high": {
      name: "Raspberry Pi 3B+",
      rate: 2.25,
      seconds: 120,
      placements: {
        "litert+litert": {"tasks":{"tracking":{"solo":[540,540],"shared":[169,540],"quality":23.54,"p95":[302.4,1062.1]},"segmentation":{"solo":[540,540],"shared":[519,540],"quality":95.87,"p95":[188.4,408.9]}},"memory":251.5,"overMemory":false,"passes":0,"runs":2},
      },
    },
  },
  sustained: {
    nano: {
      "session-a": [
        {"rates":[4.5,5.0],"tasks":{"tracking":{"solo":[540,540],"shared":[540,540],"quality":100.0,"p95":[163.6,168.0]},"segmentation":{"solo":[600,600],"shared":[600,600],"quality":100.0,"p95":[98.9,99.4]}},"memory":248.2,"overMemory":false,"passes":1,"runs":1},
        {"rates":[5.0,5.0],"tasks":{"tracking":{"solo":[600,600],"shared":[600,600],"quality":100.0,"p95":[160.0,167.6]},"segmentation":{"solo":[600,600],"shared":[600,600],"quality":100.0,"p95":[98.9,97.9]}},"memory":248.4,"overMemory":false,"passes":1,"runs":1},
        {"rates":[5.0,6.0],"tasks":{"tracking":{"solo":[600,600],"shared":[600,600],"quality":100.0,"p95":[160.0,168.0]},"segmentation":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[96.2,97.5]}},"memory":248.6,"overMemory":false,"passes":1,"runs":1},
        {"rates":[5.5,4.5],"tasks":{"tracking":{"solo":[660,660],"shared":[659,660],"quality":99.87,"p95":[159.3,168.7]},"segmentation":{"solo":[540,540],"shared":[540,540],"quality":100.0,"p95":[101.2,98.1]}},"memory":248.8,"overMemory":false,"passes":1,"runs":1},
        {"rates":[5.5,5.5],"tasks":{"tracking":{"solo":[660,660],"shared":[660,660],"quality":100.0,"p95":[159.3,167.0]},"segmentation":{"solo":[660,660],"shared":[660,660],"quality":100.0,"p95":[97.2,98.3]}},"memory":248.7,"overMemory":false,"passes":1,"runs":1},
        {"rates":[6.0,5.5],"tasks":{"tracking":{"solo":[719,720],"shared":[615,720],"quality":88.07,"p95":[159.6,240.0]},"segmentation":{"solo":[660,660],"shared":[660,660],"quality":100.0,"p95":[97.2,99.7]}},"memory":251.0,"overMemory":false,"passes":0,"runs":1},
      ],
      "session-b": [
        {"rates":[4.5,5.0],"tasks":{"tracking":{"solo":[540,540],"shared":[540,540],"quality":100.0,"p95":[143.8,148.6]},"segmentation":{"solo":[600,600],"shared":[600,600],"quality":100.0,"p95":[97.2,99.3]}},"memory":222.4,"overMemory":false,"passes":1,"runs":1},
        {"rates":[5.0,5.0],"tasks":{"tracking":{"solo":[600,600],"shared":[600,600],"quality":100.0,"p95":[141.2,148.6]},"segmentation":{"solo":[600,600],"shared":[600,600],"quality":100.0,"p95":[97.2,97.3]}},"memory":223.1,"overMemory":false,"passes":1,"runs":1},
        {"rates":[5.0,6.0],"tasks":{"tracking":{"solo":[600,600],"shared":[600,600],"quality":100.0,"p95":[141.2,147.9]},"segmentation":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[92.6,95.4]}},"memory":224.3,"overMemory":false,"passes":1,"runs":1},
        {"rates":[5.5,4.5],"tasks":{"tracking":{"solo":[660,660],"shared":[660,660],"quality":100.0,"p95":[139.7,145.7]},"segmentation":{"solo":[540,540],"shared":[540,540],"quality":100.0,"p95":[99.0,95.3]}},"memory":223.7,"overMemory":false,"passes":1,"runs":1},
        {"rates":[5.5,5.5],"tasks":{"tracking":{"solo":[660,660],"shared":[660,660],"quality":100.0,"p95":[139.7,148.2]},"segmentation":{"solo":[660,660],"shared":[660,660],"quality":100.0,"p95":[94.0,95.4]}},"memory":224.0,"overMemory":false,"passes":1,"runs":1},
        {"rates":[6.0,5.5],"tasks":{"tracking":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[138.7,145.7]},"segmentation":{"solo":[660,660],"shared":[660,660],"quality":100.0,"p95":[94.0,95.3]}},"memory":222.6,"overMemory":false,"passes":1,"runs":1},
      ],
      "session-c": [
        {"rates":[4.5,5.0],"tasks":{"tracking":{"solo":[270,540],"shared":[270,540],"quality":100.0,"p95":[240.0,249.1]},"segmentation":{"solo":[600,600],"shared":[600,600],"quality":100.0,"p95":[98.7,99.3]}},"memory":239.2,"overMemory":false,"passes":0,"runs":1},
        {"rates":[5.0,5.0],"tasks":{"tracking":{"solo":[300,600],"shared":[300,600],"quality":100.0,"p95":[242.8,257.8]},"segmentation":{"solo":[600,600],"shared":[600,600],"quality":100.0,"p95":[98.7,97.8]}},"memory":240.1,"overMemory":false,"passes":0,"runs":1},
        {"rates":[5.0,6.0],"tasks":{"tracking":{"solo":[300,600],"shared":[300,600],"quality":100.0,"p95":[242.8,254.5]},"segmentation":{"solo":[720,720],"shared":[720,720],"quality":100.0,"p95":[93.9,96.9]}},"memory":240.7,"overMemory":false,"passes":0,"runs":1},
        {"rates":[5.5,4.5],"tasks":{"tracking":{"solo":[330,660],"shared":[330,660],"quality":100.0,"p95":[246.7,259.9]},"segmentation":{"solo":[540,540],"shared":[540,540],"quality":100.0,"p95":[100.7,97.3]}},"memory":242.7,"overMemory":false,"passes":0,"runs":1},
        {"rates":[5.5,5.5],"tasks":{"tracking":{"solo":[330,660],"shared":[330,660],"quality":100.0,"p95":[246.7,259.9]},"segmentation":{"solo":[660,660],"shared":[660,660],"quality":100.0,"p95":[96.2,98.2]}},"memory":239.8,"overMemory":false,"passes":0,"runs":1},
        {"rates":[6.0,5.5],"tasks":{"tracking":{"solo":[359,720],"shared":[359,720],"quality":99.96,"p95":[248.4,265.8]},"segmentation":{"solo":[660,660],"shared":[660,660],"quality":100.0,"p95":[96.2,96.8]}},"memory":245.2,"overMemory":false,"passes":0,"runs":1},
      ],
    },
    orin: {
      "session-a": [
        {"rates":[15.0,16.5],"tasks":{"tracking":{"solo":[1799,1800],"shared":[1800,1800],"quality":100.06,"p95":[53.2,53.0]},"segmentation":{"solo":[1980,1980],"shared":[1980,1980],"quality":100.0,"p95":[33.4,31.7]}},"memory":254.8,"overMemory":false,"passes":1,"runs":1},
        {"rates":[16.5,16.5],"tasks":{"tracking":{"solo":[1975,1980],"shared":[1980,1980],"quality":100.25,"p95":[51.7,51.8]},"segmentation":{"solo":[1980,1980],"shared":[1980,1980],"quality":100.0,"p95":[33.4,29.9]}},"memory":255.7,"overMemory":false,"passes":1,"runs":1},
        {"rates":[16.5,19.5],"tasks":{"tracking":{"solo":[1975,1980],"shared":[1980,1980],"quality":100.25,"p95":[51.7,52.0]},"segmentation":{"solo":[2340,2340],"shared":[2340,2340],"quality":100.0,"p95":[29.7,30.3]}},"memory":255.9,"overMemory":false,"passes":1,"runs":1},
        {"rates":[18.0,15.0],"tasks":{"tracking":{"solo":[2155,2160],"shared":[2154,2160],"quality":99.95,"p95":[51.4,51.6]},"segmentation":{"solo":[1800,1800],"shared":[1800,1800],"quality":100.0,"p95":[35.0,35.2]}},"memory":258.5,"overMemory":true,"passes":0,"runs":1},
        {"rates":[18.0,18.0],"tasks":{"tracking":{"solo":[2155,2160],"shared":[2155,2160],"quality":99.99,"p95":[51.4,51.4]},"segmentation":{"solo":[2160,2160],"shared":[2160,2160],"quality":100.0,"p95":[31.1,27.5]}},"memory":256.6,"overMemory":true,"passes":0,"runs":1},
        {"rates":[19.5,18.0],"tasks":{"tracking":{"solo":[2181,2340],"shared":[2161,2340],"quality":99.46,"p95":[51.5,52.0]},"segmentation":{"solo":[2160,2160],"shared":[2160,2160],"quality":100.0,"p95":[31.1,27.2]}},"memory":260.1,"overMemory":true,"passes":0,"runs":1},
      ],
      "session-b": [
        {"rates":[15.0,16.5],"tasks":{"tracking":{"solo":[1799,1800],"shared":[1800,1800],"quality":100.01,"p95":[44.2,43.9]},"segmentation":{"solo":[1980,1980],"shared":[1980,1980],"quality":100.0,"p95":[32.3,30.3]}},"memory":228.6,"overMemory":false,"passes":1,"runs":1},
        {"rates":[16.5,16.5],"tasks":{"tracking":{"solo":[1979,1980],"shared":[1979,1980],"quality":100.0,"p95":[42.9,43.1]},"segmentation":{"solo":[1980,1980],"shared":[1980,1980],"quality":100.0,"p95":[32.3,26.1]}},"memory":229.2,"overMemory":false,"passes":1,"runs":1},
        {"rates":[16.5,19.5],"tasks":{"tracking":{"solo":[1979,1980],"shared":[1980,1980],"quality":100.01,"p95":[42.9,42.9]},"segmentation":{"solo":[2340,2340],"shared":[2340,2340],"quality":100.0,"p95":[28.4,25.7]}},"memory":231.3,"overMemory":false,"passes":1,"runs":1},
        {"rates":[18.0,15.0],"tasks":{"tracking":{"solo":[2159,2160],"shared":[2160,2160],"quality":100.01,"p95":[40.9,43.1]},"segmentation":{"solo":[1800,1800],"shared":[1800,1800],"quality":100.0,"p95":[33.8,33.9]}},"memory":231.1,"overMemory":false,"passes":1,"runs":1},
        {"rates":[18.0,18.0],"tasks":{"tracking":{"solo":[2159,2160],"shared":[2159,2160],"quality":100.0,"p95":[40.9,42.5]},"segmentation":{"solo":[2160,2160],"shared":[2160,2160],"quality":100.0,"p95":[29.6,25.7]}},"memory":229.9,"overMemory":false,"passes":1,"runs":1},
        {"rates":[19.5,18.0],"tasks":{"tracking":{"solo":[2337,2340],"shared":[2340,2340],"quality":100.04,"p95":[41.9,42.2]},"segmentation":{"solo":[2160,2160],"shared":[2160,2160],"quality":100.0,"p95":[29.6,29.7]}},"memory":230.8,"overMemory":false,"passes":1,"runs":1},
      ],
      "session-c": [
        {"rates":[15.0,16.5],"tasks":{"tracking":{"solo":[900,1800],"shared":[900,1800],"quality":100.0,"p95":[78.4,77.6]},"segmentation":{"solo":[1980,1980],"shared":[1980,1980],"quality":100.0,"p95":[32.8,28.3]}},"memory":247.4,"overMemory":false,"passes":0,"runs":1},
        {"rates":[16.5,16.5],"tasks":{"tracking":{"solo":[989,1980],"shared":[989,1980],"quality":100.0,"p95":[79.2,77.6]},"segmentation":{"solo":[1980,1980],"shared":[1980,1980],"quality":100.0,"p95":[32.8,33.1]}},"memory":247.4,"overMemory":false,"passes":0,"runs":1},
        {"rates":[16.5,19.5],"tasks":{"tracking":{"solo":[989,1980],"shared":[989,1980],"quality":100.0,"p95":[79.2,78.6]},"segmentation":{"solo":[2340,2340],"shared":[2340,2340],"quality":100.0,"p95":[29.0,26.7]}},"memory":246.7,"overMemory":false,"passes":0,"runs":1},
        {"rates":[18.0,15.0],"tasks":{"tracking":{"solo":[1078,2160],"shared":[1079,2160],"quality":100.1,"p95":[78.4,79.0]},"segmentation":{"solo":[1800,1800],"shared":[1800,1800],"quality":100.0,"p95":[34.1,27.1]}},"memory":247.5,"overMemory":false,"passes":0,"runs":1},
        {"rates":[18.0,18.0],"tasks":{"tracking":{"solo":[1078,2160],"shared":[1078,2160],"quality":100.0,"p95":[78.4,78.4]},"segmentation":{"solo":[2160,2160],"shared":[2160,2160],"quality":100.0,"p95":[30.4,30.5]}},"memory":246.7,"overMemory":false,"passes":0,"runs":1},
        {"rates":[19.5,18.0],"tasks":{"tracking":{"solo":[1166,2340],"shared":[1166,2340],"quality":100.0,"p95":[80.1,79.8]},"segmentation":{"solo":[2160,2160],"shared":[2160,2160],"quality":100.0,"p95":[30.4,26.4]}},"memory":247.3,"overMemory":false,"passes":0,"runs":1},
      ],
    },
  },
};
