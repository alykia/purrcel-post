/**
 * Reserve pool: validated levels endless mode falls back on if generation ever fails.
 * Written by tools/build-campaign.ts from fixed seeds. Do not edit by hand: change the plan or
 * the generator and run the tool again.
 */
import { LevelDef } from './DATA_Levels';

export const RESERVE: LevelDef[] = [
    {
        "id": 0,
        "name": "Left at the Litter Box Deluxe",
        "hint": "Every slide counts.",
        "layout": [
            ". . # B A .",
            ". . # . . ~",
            "~ ~ . . . .",
            ". ~ # . # .",
            ". . ~ ~ . .",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 1,
                "cats": [
                    {
                        "color": "black",
                        "size": "medium"
                    }
                ]
            },
            {
                "side": "right",
                "at": 2,
                "cats": [
                    {
                        "color": "black",
                        "size": "medium"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "black",
                        "size": "medium",
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "black",
                        "size": "medium",
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 1,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 3,
                "dir": 1
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 3,
                "y": 2,
                "dir": 3
            },
            {
                "type": "launcher",
                "x": 1,
                "y": 1,
                "dir": 1
            },
            {
                "type": "launcher",
                "x": 1,
                "y": 4,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 4,
                "y": 4,
                "dir": 3
            }
        ],
        "difficulty": "medium",
        "template": "directional",
        "seed": 900000
    },
    {
        "id": 0,
        "name": "New Me, Who Dis Supreme",
        "hint": "Read the order. Make it so.",
        "layout": [
            ". . . . . A .",
            ". . . . . . .",
            ". . . . . . .",
            "~ . . . . . .",
            ". . # . # . .",
            "# . . . . . .",
            ". . # . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 1,
                "cats": [
                    {
                        "color": "black",
                        "size": "medium"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "orange",
                        "size": "large",
                        "fluffy": true,
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 3,
                "dir": 1
            },
            {
                "type": "paint",
                "count": 1
            },
            {
                "type": "chonk",
                "count": 1
            },
            {
                "type": "fluff",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "chonk",
                "x": 1,
                "y": 2,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "orange",
                "x": 1,
                "y": 3,
                "dir": 0
            },
            {
                "type": "fluff",
                "x": 1,
                "y": 4,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 5,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 5,
                "dir": 3
            }
        ],
        "difficulty": "challenging",
        "template": "transform",
        "seed": 900031
    },
    {
        "id": 0,
        "name": "Meow Mix Deluxe",
        "hint": "Here they come!",
        "layout": [
            ". . . . . .",
            ". . . . B .",
            "# . . # . .",
            ". . . . . .",
            ". . . # . .",
            ". . . . A .",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "left",
                "at": 3,
                "cats": [
                    {
                        "color": "black",
                        "size": "large"
                    },
                    {
                        "color": "black",
                        "size": "large"
                    },
                    {
                        "color": "black",
                        "size": "large"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "black",
                        "size": "medium",
                        "fluffy": true,
                        "count": 3
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "white",
                        "size": "medium",
                        "count": 3
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "copycat",
                "count": 1,
                "dir": 1
            },
            {
                "type": "paint",
                "count": 1
            },
            {
                "type": "smol",
                "count": 1
            },
            {
                "type": "fluff",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "smol",
                "x": 2,
                "y": 3,
                "dir": 0
            },
            {
                "type": "copycat",
                "x": 4,
                "y": 3,
                "dir": 1
            },
            {
                "type": "fluff",
                "x": 4,
                "y": 4,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "white",
                "x": 4,
                "y": 2,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "chaos",
        "seed": 900093
    },
    {
        "id": 0,
        "name": "Left at the Litter Box Supreme",
        "hint": "Every slide counts.",
        "layout": [
            ". . . . . . .",
            ". . . . . . B",
            ". . # # . . .",
            ". . . . . . .",
            "# . . # # . #",
            ". . . . . A .",
            ". . . . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 3,
                "cats": [
                    {
                        "color": "black",
                        "size": "medium"
                    }
                ]
            },
            {
                "pad": {
                    "x": 1,
                    "y": 1
                },
                "dir": 1,
                "cats": [
                    {
                        "color": "white",
                        "size": "small"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "black",
                        "size": "medium",
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "white",
                        "size": "small",
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 5,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 1,
                "dir": 1
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 3,
                "y": 1,
                "dir": 2
            },
            {
                "type": "launcher",
                "x": 2,
                "y": 1,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 5,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 3,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 3,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 1,
                "dir": 0
            }
        ],
        "difficulty": "challenging",
        "template": "directional",
        "seed": 900124
    },
    {
        "id": 0,
        "name": "Feline Fine Print",
        "hint": "Everything you know. All at once.",
        "layout": [
            ". . . . . . .",
            ". # . . . . B",
            ". . . . . . .",
            ". # . . . . .",
            ". . . ~ . . C",
            ". . . . # . .",
            ". . . . . . A",
            ". . . . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 2,
                "cats": [
                    {
                        "color": "white",
                        "size": "small"
                    }
                ]
            },
            {
                "pad": {
                    "x": 4,
                    "y": 4
                },
                "dir": 3,
                "cats": [
                    {
                        "color": "white",
                        "size": "small"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "white",
                        "size": "small",
                        "fluffy": true,
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "white",
                        "size": "medium",
                        "count": 1
                    }
                ]
            },
            {
                "id": "C",
                "wants": [
                    {
                        "color": "orange",
                        "size": "small",
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 2,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 1,
                "dir": 1
            },
            {
                "type": "copycat",
                "count": 1,
                "dir": 1
            },
            {
                "type": "paint",
                "count": 1
            },
            {
                "type": "chonk",
                "count": 1
            },
            {
                "type": "fluff",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "copycat",
                "x": 2,
                "y": 6,
                "dir": 0
            },
            {
                "type": "fluff",
                "x": 3,
                "y": 6,
                "dir": 0
            },
            {
                "type": "chonk",
                "x": 4,
                "y": 2,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 1,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 6,
                "dir": 3
            },
            {
                "type": "paint",
                "color": "orange",
                "x": 1,
                "y": 5,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 1,
                "y": 4,
                "dir": 0
            }
        ],
        "difficulty": "challenging",
        "template": "combo",
        "seed": 900155
    },
    {
        "id": 0,
        "name": "Handle With Paws",
        "hint": "A little bit of everything.",
        "layout": [
            ". . . . .",
            "B . . . .",
            ". . # . .",
            "# . # . .",
            ". . . . ~",
            "A . . . .",
            ". . . . ."
        ],
        "doors": [
            {
                "side": "right",
                "at": 5,
                "cats": [
                    {
                        "color": "black",
                        "size": "large"
                    }
                ]
            },
            {
                "side": "left",
                "at": 4,
                "cats": [
                    {
                        "color": "white",
                        "size": "small"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "white",
                        "size": "large",
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "black",
                        "size": "small",
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 2,
                "dir": 1
            },
            {
                "type": "paint",
                "count": 2
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 3,
                "y": 4,
                "dir": 3
            },
            {
                "type": "paint",
                "color": "black",
                "x": 3,
                "y": 2,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "white",
                "x": 3,
                "y": 5,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 1,
                "dir": 2
            }
        ],
        "difficulty": "medium",
        "template": "mixed",
        "seed": 900186
    },
    {
        "id": 0,
        "name": "Family Pack Extreme",
        "hint": "Here they come!",
        "layout": [
            ". . . . . . .",
            ". . . . . . .",
            ". . . . . ~ .",
            ". . . . . ~ .",
            ". . . . . ~ .",
            ". . # . . . .",
            "# . . A ~ . .",
            ". . . . . . #"
        ],
        "doors": [
            {
                "side": "left",
                "at": 1,
                "cats": [
                    {
                        "color": "orange",
                        "size": "medium"
                    },
                    {
                        "color": "white",
                        "size": "large"
                    },
                    {
                        "color": "black",
                        "size": "large"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "white",
                        "size": "large",
                        "fluffy": true,
                        "count": 3
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 3,
                "dir": 1
            },
            {
                "type": "fan",
                "count": 1,
                "dir": 1
            },
            {
                "type": "paint",
                "count": 1
            },
            {
                "type": "chonk",
                "count": 1
            },
            {
                "type": "fluff",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "chonk",
                "x": 2,
                "y": 1,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "white",
                "x": 3,
                "y": 1,
                "dir": 0
            },
            {
                "type": "fluff",
                "x": 4,
                "y": 1,
                "dir": 0
            },
            {
                "type": "fan",
                "x": 5,
                "y": 1,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 5,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 5,
                "dir": 1
            }
        ],
        "difficulty": "challenging",
        "template": "chaos",
        "seed": 900217
    },
    {
        "id": 0,
        "name": "Family Pack Extreme",
        "hint": "Everyone gets the treatment.",
        "layout": [
            ". A . . . ~",
            ". . . . . .",
            ". ~ # . . .",
            ". ~ . . . .",
            ". ~ . # . .",
            ". . . . . .",
            ". . # . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 4,
                "cats": [
                    {
                        "color": "white",
                        "size": "medium"
                    },
                    {
                        "color": "orange",
                        "size": "medium"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "white",
                        "size": "medium",
                        "fluffy": true,
                        "count": 1
                    },
                    {
                        "color": "orange",
                        "size": "medium",
                        "fluffy": true,
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 2,
                "dir": 1
            },
            {
                "type": "fan",
                "count": 1,
                "dir": 1
            },
            {
                "type": "chonk",
                "count": 1
            },
            {
                "type": "smol",
                "count": 1
            },
            {
                "type": "fluff",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "chonk",
                "x": 4,
                "y": 3,
                "dir": 0
            },
            {
                "type": "smol",
                "x": 4,
                "y": 4,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 5,
                "dir": 2
            },
            {
                "type": "fluff",
                "x": 3,
                "y": 5,
                "dir": 0
            },
            {
                "type": "fan",
                "x": 1,
                "y": 5,
                "dir": 3
            }
        ],
        "difficulty": "challenging",
        "template": "chaos",
        "seed": 900248
    },
    {
        "id": 0,
        "name": "Mind the Crates Extreme",
        "hint": "Crates bonk. Plan around them.",
        "layout": [
            "~ . . # . . .",
            ". . . A . . .",
            ". # # . . . .",
            "B . . . . . .",
            ". . . # # . #",
            ". # . . . . .",
            "# . . . . . ."
        ],
        "doors": [
            {
                "pad": {
                    "x": 4,
                    "y": 0
                },
                "dir": 1,
                "cats": [
                    {
                        "color": "black",
                        "size": "large"
                    }
                ]
            },
            {
                "side": "left",
                "at": 4,
                "cats": [
                    {
                        "color": "white",
                        "size": "small"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "black",
                        "size": "large",
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "white",
                        "size": "small",
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 7,
                "dir": 1
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 4,
                "y": 2,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 4,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 5,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 2,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 5,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 3,
                "dir": 2
            }
        ],
        "difficulty": "challenging",
        "template": "obstacle",
        "seed": 900279
    },
    {
        "id": 0,
        "name": "Overnight Delivery",
        "hint": "Some cats can share a machine.",
        "layout": [
            ". . A . # . ~",
            ". . . . . . B",
            ". . . . . . .",
            ". # . . . . .",
            ". # # . # . .",
            ". . . . . . .",
            ". . . . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 3,
                "cats": [
                    {
                        "color": "white",
                        "size": "medium"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "black",
                        "size": "large",
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "white",
                        "size": "small",
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 2,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 2,
                "dir": 1
            },
            {
                "type": "teleporter",
                "count": 2,
                "pair": 0
            },
            {
                "type": "copycat",
                "count": 1,
                "dir": 1
            },
            {
                "type": "paint",
                "count": 1
            },
            {
                "type": "chonk",
                "count": 1
            },
            {
                "type": "smol",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "copycat",
                "x": 3,
                "y": 5,
                "dir": 0
            },
            {
                "type": "chonk",
                "x": 4,
                "y": 5,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 1,
                "y": 5,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 5,
                "dir": 3
            },
            {
                "type": "smol",
                "x": 1,
                "y": 2,
                "dir": 0
            },
            {
                "type": "teleporter",
                "x": 5,
                "y": 3,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "teleporter",
                "x": 2,
                "y": 3,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "launcher",
                "x": 1,
                "y": 1,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "black",
                "x": 2,
                "y": 2,
                "dir": 0
            }
        ],
        "difficulty": "challenging",
        "template": "combo",
        "seed": 900310
    },
    {
        "id": 0,
        "name": "Cat Rush Hour",
        "hint": "Everyone gets the treatment.",
        "layout": [
            ". B # . . .",
            ". . . . . .",
            ". # . . . .",
            ". ~ # . # .",
            ". . . . . A",
            ". # . . . ."
        ],
        "doors": [
            {
                "pad": {
                    "x": 3,
                    "y": 0
                },
                "dir": 1,
                "cats": [
                    {
                        "color": "white",
                        "size": "large"
                    },
                    {
                        "color": "orange",
                        "size": "large"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "white",
                        "size": "medium",
                        "count": 1
                    },
                    {
                        "color": "orange",
                        "size": "medium",
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "white",
                        "size": "medium",
                        "fluffy": true,
                        "count": 1
                    },
                    {
                        "color": "orange",
                        "size": "medium",
                        "fluffy": true,
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "launcher",
                "count": 1,
                "dir": 1
            },
            {
                "type": "copycat",
                "count": 1,
                "dir": 1
            },
            {
                "type": "smol",
                "count": 1
            },
            {
                "type": "fluff",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "smol",
                "x": 3,
                "y": 3,
                "dir": 0
            },
            {
                "type": "copycat",
                "x": 3,
                "y": 4,
                "dir": 0
            },
            {
                "type": "fluff",
                "x": 2,
                "y": 4,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 1,
                "y": 4,
                "dir": 3
            }
        ],
        "difficulty": "medium",
        "template": "chaos",
        "seed": 900341
    },
    {
        "id": 0,
        "name": "Not Twins",
        "hint": "Copies first, makeovers after.",
        "layout": [
            ". . . . . . .",
            ". . ~ . # A .",
            ". . . . . . .",
            ". . # . . . .",
            ". . . . . . .",
            "# . . . . . .",
            ". B . . . . .",
            ". . . . # . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 3,
                "cats": [
                    {
                        "color": "black",
                        "size": "medium"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "black",
                        "size": "small",
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "black",
                        "size": "large",
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 2,
                "dir": 1
            },
            {
                "type": "copycat",
                "count": 1,
                "dir": 1
            },
            {
                "type": "chonk",
                "count": 1
            },
            {
                "type": "smol",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "copycat",
                "x": 3,
                "y": 2,
                "dir": 0
            },
            {
                "type": "smol",
                "x": 4,
                "y": 2,
                "dir": 0
            },
            {
                "type": "chonk",
                "x": 2,
                "y": 2,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 2,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 2,
                "dir": 1
            }
        ],
        "difficulty": "challenging",
        "template": "specialize",
        "seed": 900372
    },
    {
        "id": 0,
        "name": "Cat Rush Hour II",
        "hint": "Everyone gets the treatment.",
        "layout": [
            ". . . # . .",
            "# . . . . .",
            ". . ~ . ~ .",
            ". . . . ~ .",
            ". . . . . .",
            ". . . . A ."
        ],
        "doors": [
            {
                "side": "bottom",
                "at": 1,
                "cats": [
                    {
                        "color": "white",
                        "size": "small"
                    },
                    {
                        "color": "orange",
                        "size": "medium"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "orange",
                        "size": "small",
                        "fluffy": true,
                        "count": 1
                    },
                    {
                        "color": "orange",
                        "size": "medium",
                        "fluffy": true,
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 1,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 1,
                "dir": 1
            },
            {
                "type": "paint",
                "count": 1
            },
            {
                "type": "fluff",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "fluff",
                "x": 1,
                "y": 3,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "orange",
                "x": 1,
                "y": 2,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 1,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 4,
                "y": 1,
                "dir": 1
            }
        ],
        "difficulty": "medium",
        "template": "chaos",
        "seed": 900403
    },
    {
        "id": 0,
        "name": "The Chonkening",
        "hint": "Check the order twice.",
        "layout": [
            ". . . . # # .",
            ". . . . . . #",
            ". ~ . # ~ . .",
            "A . . . . . .",
            ". . # . . . .",
            ". B . . . . .",
            ". . . . . . ."
        ],
        "doors": [
            {
                "pad": {
                    "x": 3,
                    "y": 1
                },
                "dir": 0,
                "cats": [
                    {
                        "color": "white",
                        "size": "medium"
                    }
                ]
            },
            {
                "side": "left",
                "at": 1,
                "cats": [
                    {
                        "color": "black",
                        "size": "small"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "white",
                        "size": "small",
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "black",
                        "size": "small",
                        "fluffy": true,
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 2,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 1,
                "dir": 1
            },
            {
                "type": "smol",
                "count": 1
            },
            {
                "type": "fluff",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "launcher",
                "x": 1,
                "y": 1,
                "dir": 1
            },
            {
                "type": "fluff",
                "x": 1,
                "y": 4,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 1,
                "dir": 1
            },
            {
                "type": "smol",
                "x": 5,
                "y": 2,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 3,
                "dir": 2
            }
        ],
        "difficulty": "challenging",
        "template": "mixed",
        "seed": 900434
    },
    {
        "id": 0,
        "name": "Paws and Effect Supreme",
        "hint": "Some cats can share a machine.",
        "layout": [
            ". # . # A .",
            ". B . . . .",
            "~ . . . # .",
            ". . . . ~ .",
            ". . . . . .",
            ". . . # . .",
            ". . . . . .",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 2,
                "cats": [
                    {
                        "color": "orange",
                        "size": "small"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "orange",
                        "size": "small",
                        "fluffy": true,
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "orange",
                        "size": "medium",
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 2,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 1,
                "dir": 1
            },
            {
                "type": "copycat",
                "count": 1,
                "dir": 1
            },
            {
                "type": "chonk",
                "count": 1
            },
            {
                "type": "fluff",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "copycat",
                "x": 2,
                "y": 6,
                "dir": 0
            },
            {
                "type": "fluff",
                "x": 3,
                "y": 6,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 6,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 6,
                "dir": 3
            },
            {
                "type": "chonk",
                "x": 1,
                "y": 3,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 4,
                "y": 4,
                "dir": 3
            }
        ],
        "difficulty": "challenging",
        "template": "combo",
        "seed": 900527
    },
    {
        "id": 0,
        "name": "Seeing Double",
        "hint": "One cat in, more cats out.",
        "layout": [
            ". . . . . .",
            ". ~ . . . .",
            ". . . . . .",
            ". . . . ~ .",
            ". # . . . .",
            ". A . . . .",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "right",
                "at": 2,
                "cats": [
                    {
                        "color": "white",
                        "size": "medium"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "white",
                        "size": "medium",
                        "count": 2
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 5,
                "dir": 1
            },
            {
                "type": "copycat",
                "count": 1,
                "dir": 1
            }
        ],
        "solution": [
            {
                "type": "copycat",
                "x": 3,
                "y": 2,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 3,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 3,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 5,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 1,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 1,
                "dir": 1
            }
        ],
        "difficulty": "medium",
        "template": "duplicate",
        "seed": 900589
    },
    {
        "id": 0,
        "name": "Some Assembly Required Extreme",
        "hint": "Read the order. Make it so.",
        "layout": [
            ". . . . . #",
            ". . . . . .",
            ". . . . . .",
            ". . # . . .",
            ". . # . . .",
            ". . # . . #",
            ". . # . . .",
            ". A ~ . B ."
        ],
        "doors": [
            {
                "pad": {
                    "x": 1,
                    "y": 0
                },
                "dir": 1,
                "cats": [
                    {
                        "color": "black",
                        "size": "medium"
                    }
                ]
            },
            {
                "side": "bottom",
                "at": 3,
                "cats": [
                    {
                        "color": "white",
                        "size": "medium"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "white",
                        "size": "small",
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "white",
                        "size": "large",
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 3,
                "dir": 1
            },
            {
                "type": "paint",
                "count": 1
            },
            {
                "type": "chonk",
                "count": 1
            },
            {
                "type": "smol",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "chonk",
                "x": 3,
                "y": 6,
                "dir": 0
            },
            {
                "type": "smol",
                "x": 1,
                "y": 2,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "white",
                "x": 1,
                "y": 5,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 4,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 4,
                "dir": 1
            }
        ],
        "difficulty": "challenging",
        "template": "transform",
        "seed": 900620
    },
    {
        "id": 0,
        "name": "Too Many Cats Supreme",
        "hint": "Everyone gets the treatment.",
        "layout": [
            ". . . . .",
            ". . . . .",
            ". . . . ~",
            "# . . . #",
            ". A . . .",
            ". # . . ."
        ],
        "doors": [
            {
                "side": "bottom",
                "at": 2,
                "cats": [
                    {
                        "color": "black",
                        "size": "medium"
                    },
                    {
                        "color": "orange",
                        "size": "medium"
                    },
                    {
                        "color": "orange",
                        "size": "medium"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "white",
                        "size": "small",
                        "fluffy": true,
                        "count": 3
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 3,
                "dir": 1
            },
            {
                "type": "paint",
                "count": 1
            },
            {
                "type": "smol",
                "count": 1
            },
            {
                "type": "fluff",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "smol",
                "x": 2,
                "y": 4,
                "dir": 0
            },
            {
                "type": "fluff",
                "x": 2,
                "y": 3,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "white",
                "x": 2,
                "y": 2,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 1,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 1,
                "dir": 1
            }
        ],
        "difficulty": "challenging",
        "template": "chaos",
        "seed": 900651
    },
    {
        "id": 0,
        "name": "Split Shipment Supreme",
        "hint": "Two boxes, two paths.",
        "layout": [
            ". . . ~ . # .",
            "# . . . . . .",
            ". ~ . . . ~ .",
            ". ~ . . . ~ .",
            ". . . ~ ~ . B",
            "A . ~ ~ ~ . #",
            ". # . . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 4,
                "cats": [
                    {
                        "color": "white",
                        "size": "medium"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "white",
                        "size": "medium",
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "white",
                        "size": "medium",
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 1,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 2,
                "dir": 1
            },
            {
                "type": "fan",
                "count": 2,
                "dir": 1
            },
            {
                "type": "copycat",
                "count": 1,
                "dir": 1
            }
        ],
        "solution": [
            {
                "type": "copycat",
                "x": 4,
                "y": 1,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 1,
                "y": 1,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 4,
                "dir": 0
            },
            {
                "type": "fan",
                "x": 5,
                "y": 1,
                "dir": 1
            },
            {
                "type": "fan",
                "x": 5,
                "y": 5,
                "dir": 2
            },
            {
                "type": "launcher",
                "x": 2,
                "y": 4,
                "dir": 0
            }
        ],
        "difficulty": "challenging",
        "template": "branching",
        "seed": 900682
    },
    {
        "id": 0,
        "name": "Feline Fine Print Extreme",
        "hint": "Read every order before you build.",
        "layout": [
            "# . . . C . .",
            ". . . . . . .",
            ". . . . . # .",
            ". ~ ~ . . . .",
            ". ~ # . . . .",
            ". A . # . . .",
            ". . . . . . #",
            ". . . . B . ."
        ],
        "doors": [
            {
                "side": "bottom",
                "at": 2,
                "cats": [
                    {
                        "color": "black",
                        "size": "small"
                    }
                ]
            },
            {
                "side": "right",
                "at": 3,
                "cats": [
                    {
                        "color": "black",
                        "size": "small"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "white",
                        "size": "small",
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "orange",
                        "size": "small",
                        "count": 1
                    }
                ]
            },
            {
                "id": "C",
                "wants": [
                    {
                        "color": "black",
                        "size": "small",
                        "fluffy": true,
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 1,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 2,
                "dir": 1
            },
            {
                "type": "copycat",
                "count": 1,
                "dir": 1
            },
            {
                "type": "paint",
                "count": 2
            },
            {
                "type": "fluff",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "copycat",
                "x": 4,
                "y": 3,
                "dir": 1
            },
            {
                "type": "paint",
                "color": "white",
                "x": 2,
                "y": 6,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "orange",
                "x": 4,
                "y": 5,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 2,
                "y": 5,
                "dir": 3
            },
            {
                "type": "fluff",
                "x": 4,
                "y": 2,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 2,
                "dir": 2
            },
            {
                "type": "launcher",
                "x": 1,
                "y": 2,
                "dir": 1
            }
        ],
        "difficulty": "challenging",
        "template": "combo",
        "seed": 900713
    },
    {
        "id": 0,
        "name": "Divide and Conquer Deluxe",
        "hint": "Two boxes, two paths.",
        "layout": [
            "# . . . . .",
            ". # . . B .",
            ". A . . . ~",
            ". . . # . .",
            ". . . . . .",
            ". . . . . ."
        ],
        "doors": [
            {
                "pad": {
                    "x": 4,
                    "y": 2
                },
                "dir": 2,
                "cats": [
                    {
                        "color": "orange",
                        "size": "small"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "orange",
                        "size": "small",
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "orange",
                        "size": "small",
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 3,
                "dir": 1
            },
            {
                "type": "copycat",
                "count": 1,
                "dir": 1
            }
        ],
        "solution": [
            {
                "type": "copycat",
                "x": 2,
                "y": 2,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 1,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 4,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 4,
                "dir": 3
            }
        ],
        "difficulty": "medium",
        "template": "branching",
        "seed": 900744
    },
    {
        "id": 0,
        "name": "Detour Ahead Max",
        "hint": "Point kitty the right way.",
        "layout": [
            ". . . . ~ . .",
            ". . . B . . .",
            ". . . . . . .",
            ". . . # . . .",
            ". . . . . . .",
            "# # . . . . .",
            "A . . ~ ~ . .",
            ". ~ . . . . ."
        ],
        "doors": [
            {
                "side": "left",
                "at": 4,
                "cats": [
                    {
                        "color": "black",
                        "size": "large"
                    }
                ]
            },
            {
                "side": "right",
                "at": 2,
                "cats": [
                    {
                        "color": "black",
                        "size": "medium"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "black",
                        "size": "large",
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "black",
                        "size": "medium",
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 5,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 1,
                "dir": 1
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 4,
                "y": 4,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 2,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 5,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 5,
                "dir": 1
            },
            {
                "type": "launcher",
                "x": 5,
                "y": 6,
                "dir": 2
            }
        ],
        "difficulty": "challenging",
        "template": "directional",
        "seed": 900775
    },
    {
        "id": 0,
        "name": "Meow Mix",
        "hint": "Everyone gets the treatment.",
        "layout": [
            ". . . . .",
            "B . . . .",
            "# . ~ . #",
            ". . # . .",
            ". . . . A",
            ". . . . .",
            ". . . . ."
        ],
        "doors": [
            {
                "side": "left",
                "at": 4,
                "cats": [
                    {
                        "color": "orange",
                        "size": "small"
                    },
                    {
                        "color": "orange",
                        "size": "small"
                    },
                    {
                        "color": "orange",
                        "size": "large"
                    }
                ]
            },
            {
                "pad": {
                    "x": 3,
                    "y": 4
                },
                "dir": 3,
                "cats": [
                    {
                        "color": "white",
                        "size": "small"
                    },
                    {
                        "color": "white",
                        "size": "small"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "white",
                        "size": "medium",
                        "count": 2
                    },
                    {
                        "color": "white",
                        "size": "large",
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "black",
                        "size": "small",
                        "count": 2
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 2,
                "dir": 1
            },
            {
                "type": "paint",
                "count": 2
            },
            {
                "type": "chonk",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "paint",
                "color": "black",
                "x": 3,
                "y": 2,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "white",
                "x": 1,
                "y": 4,
                "dir": 0
            },
            {
                "type": "chonk",
                "x": 2,
                "y": 4,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 1,
                "dir": 2
            }
        ],
        "difficulty": "medium",
        "template": "chaos",
        "seed": 900806
    },
    {
        "id": 0,
        "name": "Return to Sender",
        "hint": "Point kitty the right way.",
        "layout": [
            ". . # . A . .",
            ". . . . . . .",
            ". . . ~ # . .",
            ". . . # # # .",
            ". . # . . # .",
            ". . . ~ ~ . .",
            "B . . . . . .",
            "# . . . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 3,
                "cats": [
                    {
                        "color": "white",
                        "size": "small"
                    }
                ]
            },
            {
                "side": "left",
                "at": 5,
                "cats": [
                    {
                        "color": "black",
                        "size": "small"
                    }
                ]
            }
        ],
        "boxes": [
            {
                "id": "A",
                "wants": [
                    {
                        "color": "white",
                        "size": "small",
                        "count": 1
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "black",
                        "size": "small",
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 4,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 3,
                "dir": 1
            }
        ],
        "solution": [
            {
                "type": "launcher",
                "x": 2,
                "y": 5,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 5,
                "dir": 1
            },
            {
                "type": "launcher",
                "x": 3,
                "y": 1,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 4,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 4,
                "y": 4,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 6,
                "dir": 2
            }
        ],
        "difficulty": "challenging",
        "template": "directional",
        "seed": 900837
    }
];
