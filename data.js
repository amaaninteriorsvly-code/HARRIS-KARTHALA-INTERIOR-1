var APP_DATA = {
  "scenes": [
    {
      "id": "0-entry",
      "name": "ENTRY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.20152047154535957,
          "pitch": 0.4846255728029156,
          "rotation": 0,
          "target": "1-living-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-living-1",
      "name": "LIVING 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.004441115212172164,
          "pitch": 0.554659340260768,
          "rotation": 0,
          "target": "2-living-2"
        },
        {
          "yaw": 1.4056924119171406,
          "pitch": 0.5405811361061161,
          "rotation": 0,
          "target": "3-dining-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-living-2",
      "name": "LIVING 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.42902364726201725,
          "pitch": 0.4146859339754805,
          "rotation": 0,
          "target": "3-dining-1"
        },
        {
          "yaw": 1.201328563764564,
          "pitch": 0.8106912705673697,
          "rotation": 1.5707963267948966,
          "target": "1-living-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-dining-1",
      "name": "DINING 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.164228418620658
      },
      "linkHotspots": [
        {
          "yaw": -0.016661543710785764,
          "pitch": 0.4955608363419657,
          "rotation": 0,
          "target": "4-dining-2"
        },
        {
          "yaw": -2.0423228323824105,
          "pitch": 0.5316969089134567,
          "rotation": 6.283185307179586,
          "target": "1-living-1"
        },
        {
          "yaw": 1.0831721984520826,
          "pitch": 0.37193232250357866,
          "rotation": 0,
          "target": "24-kitchen-1"
        },
        {
          "yaw": 1.440654659817965,
          "pitch": 0.34949437264321226,
          "rotation": 0,
          "target": "5-wash-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-dining-2",
      "name": "DINING 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.2712614370089201
      },
      "linkHotspots": [
        {
          "yaw": -0.08900306147802972,
          "pitch": 0.5490963555933472,
          "rotation": 0,
          "target": "3-dining-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-wash-area",
      "name": "WASH AREA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.013191515771758588,
        "pitch": 0.006228924321085572,
        "fov": 1.1071912980730791
      },
      "linkHotspots": [
        {
          "yaw": -0.5314878719435754,
          "pitch": 0.4159615852738181,
          "rotation": 0,
          "target": "24-kitchen-1"
        },
        {
          "yaw": 0.7289841171047122,
          "pitch": 0.46602333675523155,
          "rotation": 0,
          "target": "16-bedroom-2"
        },
        {
          "yaw": 2.19757515778781,
          "pitch": 0.4608613226630762,
          "rotation": 0,
          "target": "13-bedroom-1"
        },
        {
          "yaw": 2.8655404728846188,
          "pitch": 0.35278507295018713,
          "rotation": 0,
          "target": "11-prayer-area-1"
        },
        {
          "yaw": -1.2382434464289354,
          "pitch": 0.34669211928639854,
          "rotation": 0,
          "target": "3-dining-1"
        },
        {
          "yaw": -2.4057385869760672,
          "pitch": 0.18243838598287,
          "rotation": 0,
          "target": "7-study-area-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-ironing-area",
      "name": "IRONING AREA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.3034334933317169,
          "pitch": 0.36070235688884367,
          "rotation": 0,
          "target": "11-prayer-area-1"
        },
        {
          "yaw": -2.5958947281560185,
          "pitch": 0.35062870681507263,
          "rotation": 0,
          "target": "16-bedroom-2"
        },
        {
          "yaw": 2.634060041975318,
          "pitch": 0.2809432310309532,
          "rotation": 0,
          "target": "24-kitchen-1"
        },
        {
          "yaw": 3.1189100761946547,
          "pitch": 0.33445778595604025,
          "rotation": 0,
          "target": "5-wash-area"
        },
        {
          "yaw": -1.1310181709265308,
          "pitch": 0.46421335705205635,
          "rotation": 0.7853981633974483,
          "target": "13-bedroom-1"
        },
        {
          "yaw": 1.4550867342451843,
          "pitch": 0.30720629758049967,
          "rotation": 4.71238898038469,
          "target": "7-study-area-1"
        },
        {
          "yaw": 2.1690539804700375,
          "pitch": 0.25716228793899454,
          "rotation": 0,
          "target": "3-dining-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-study-area-1",
      "name": "STUDY AREA 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.2479376507574358,
          "pitch": 0.5345047671982783,
          "rotation": 0,
          "target": "8-study-area-2"
        },
        {
          "yaw": 2.897634363010738,
          "pitch": 0.7027538383034333,
          "rotation": 0,
          "target": "3-dining-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-study-area-2",
      "name": "STUDY AREA 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -1.0041411525933164,
          "pitch": 0.4782632251702541,
          "rotation": 5.497787143782138,
          "target": "7-study-area-1"
        },
        {
          "yaw": -0.8032932339130134,
          "pitch": 0.31133830625213577,
          "rotation": 11.780972450961727,
          "target": "9-passage-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-passage-1",
      "name": "PASSAGE 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.30140962588967923,
          "pitch": 0.2924717141782942,
          "rotation": 0,
          "target": "18-bedroom-3"
        },
        {
          "yaw": -0.08197762788377361,
          "pitch": 0.40554474865202295,
          "rotation": 4.71238898038469,
          "target": "10-storage-space-"
        },
        {
          "yaw": -2.0456318491516754,
          "pitch": 0.37221362370249267,
          "rotation": 0,
          "target": "21-bedroom-4"
        },
        {
          "yaw": -1.5424515538808663,
          "pitch": 0.5141822128420159,
          "rotation": 0,
          "target": "7-study-area-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-storage-space-",
      "name": "STORAGE SPACE ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 1.7352694605195884,
          "pitch": 0.7649309423218664,
          "rotation": 0,
          "target": "18-bedroom-3"
        },
        {
          "yaw": -1.3233124116197477,
          "pitch": 0.3891376601510874,
          "rotation": 0,
          "target": "9-passage-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-prayer-area-1",
      "name": "PRAYER AREA 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.02664066553421307,
          "pitch": 0.5640738173390449,
          "rotation": 0,
          "target": "12-prayer-area-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-prayer-area-2",
      "name": "PRAYER AREA 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 2.0997723859710957,
          "pitch": 0.7924868498663109,
          "rotation": 0,
          "target": "6-ironing-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-bedroom-1",
      "name": "BEDROOM 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.1206273245742688
      },
      "linkHotspots": [
        {
          "yaw": 0.2702935978797747,
          "pitch": 0.4416526155810452,
          "rotation": 0,
          "target": "14-bedroom-12"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-bedroom-12",
      "name": "BEDROOM 1.2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.6811192823427898,
          "pitch": 0.5109857088674872,
          "rotation": 0,
          "target": "15-bedroom-13"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-bedroom-13",
      "name": "BEDROOM 1.3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.212157630676553
      },
      "linkHotspots": [
        {
          "yaw": 0.7396415419670053,
          "pitch": 0.45419236609169467,
          "rotation": 1.5707963267948966,
          "target": "3-dining-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-bedroom-2",
      "name": "BEDROOM 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.116180275619105
      },
      "linkHotspots": [
        {
          "yaw": 0.45131801517021763,
          "pitch": 0.43101989636369,
          "rotation": 0,
          "target": "17-bedroom-22"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "17-bedroom-22",
      "name": "BEDROOM 2.2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.1570620171638288
      },
      "linkHotspots": [
        {
          "yaw": -0.9430942921557612,
          "pitch": 0.44493938024122137,
          "rotation": 4.71238898038469,
          "target": "3-dining-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "18-bedroom-3",
      "name": "BEDROOM 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.271262058594129
      },
      "linkHotspots": [
        {
          "yaw": 0.3881015658121143,
          "pitch": 0.5155639932592777,
          "rotation": 0,
          "target": "19-bedroom-32"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "19-bedroom-32",
      "name": "BEDROOM 3.2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.1558370049368065
      },
      "linkHotspots": [
        {
          "yaw": 0.6088082385731362,
          "pitch": 0.4051820350698705,
          "rotation": 0,
          "target": "20-bedroom-33"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "20-bedroom-33",
      "name": "BEDROOM 3.3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 2.814434711083962,
          "pitch": 0.4662112860788774,
          "rotation": 0,
          "target": "9-passage-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "21-bedroom-4",
      "name": "BEDROOM 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.1119246458788534
      },
      "linkHotspots": [
        {
          "yaw": 0.4663336855265747,
          "pitch": 0.4341601550134744,
          "rotation": 0,
          "target": "22-bedroom-42"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "22-bedroom-42",
      "name": "BEDROOM 4.2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.1133152482791608
      },
      "linkHotspots": [
        {
          "yaw": -0.4683521626989329,
          "pitch": 0.4458697555520974,
          "rotation": 0,
          "target": "23-bedroom-43"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "23-bedroom-43",
      "name": "BEDROOM 4.3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.220320232632062
      },
      "linkHotspots": [
        {
          "yaw": 0.7266717110285388,
          "pitch": 0.43965791850320635,
          "rotation": 1.5707963267948966,
          "target": "9-passage-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "24-kitchen-1",
      "name": "KITCHEN 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.3764165501495853,
          "pitch": 0.5054872122677097,
          "rotation": 0,
          "target": "25-kitchen-2"
        },
        {
          "yaw": -1.8579407811798845,
          "pitch": 1.1893221015813502,
          "rotation": 0,
          "target": "3-dining-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "25-kitchen-2",
      "name": "KITCHEN 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.2091976007380496
      },
      "linkHotspots": [
        {
          "yaw": -0.007773811325648694,
          "pitch": 0.5102652891192392,
          "rotation": 0,
          "target": "26-kitchen-3"
        },
        {
          "yaw": 2.697469203345075,
          "pitch": 0.7933298915831113,
          "rotation": 0,
          "target": "24-kitchen-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "26-kitchen-3",
      "name": "KITCHEN 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.271261518334614
      },
      "linkHotspots": [
        {
          "yaw": -0.2923013366449396,
          "pitch": 0.5138239275461913,
          "rotation": 0,
          "target": "27-kitchen-4"
        },
        {
          "yaw": 3.0992554154628085,
          "pitch": 0.7953057344999515,
          "rotation": 0,
          "target": "25-kitchen-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "27-kitchen-4",
      "name": "KITCHEN 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.3802519061834282,
          "pitch": 0.35176415887294077,
          "rotation": 0,
          "target": "3-dining-1"
        },
        {
          "yaw": 1.2162380323390938,
          "pitch": 0.42619920965962876,
          "rotation": 0,
          "target": "26-kitchen-3"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "HARRIS KARTHALA INTERIOR 1",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
