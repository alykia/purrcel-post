/**
 * Generated campaign levels (13-49, except the hand-made slots).
 * Written by tools/build-campaign.ts from fixed seeds. Do not edit by hand: change the plan or
 * the generator and run the tool again.
 */
import { LevelDef } from './DATA_Levels';

export const CAMPAIGN_GEN: LevelDef[] = [
    {
        "id": 13,
        "name": "Custom Order",
        "hint": "Read the order. Make it so.",
        "layout": [
            ". . . . . #",
            ". A . . . .",
            ". . . . . .",
            ". . . . . .",
            ". . . . . .",
            "# . . . . .",
            ". . # . . ."
        ],
        "doors": [
            {
                "side": "bottom",
                "at": 1,
                "cats": [
                    {
                        "color": "white",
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
                "x": 1,
                "y": 5,
                "dir": 0
            },
            {
                "type": "fluff",
                "x": 1,
                "y": 3,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "black",
                "x": 1,
                "y": 2,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "transform",
        "seed": 13000
    },
    {
        "id": 15,
        "name": "Too Many Cats",
        "hint": "Everyone gets the treatment.",
        "layout": [
            ". # . . . .",
            ". . . . . .",
            ". . . . . .",
            ". . . . ~ .",
            ". ~ ~ . . A",
            "# . . . # .",
            ". . . . . ."
        ],
        "doors": [
            {
                "pad": {
                    "x": 0,
                    "y": 0
                },
                "dir": 1,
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
                    },
                    {
                        "color": "white",
                        "size": "large",
                        "fluffy": true,
                        "count": 1
                    },
                    {
                        "color": "black",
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
                "count": 1,
                "dir": 1
            },
            {
                "type": "launcher",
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
                "type": "fluff",
                "x": 0,
                "y": 2,
                "dir": 0
            },
            {
                "type": "chonk",
                "x": 0,
                "y": 3,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 0,
                "y": 4,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "chaos",
        "seed": 15005
    },
    {
        "id": 16,
        "name": "Over the Puddle",
        "hint": "Up and over!",
        "layout": [
            ". . # . . .",
            "B . . . ~ .",
            ". . . . # .",
            ". A # . . .",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 3,
                "cats": [
                    {
                        "color": "orange",
                        "size": "small"
                    }
                ]
            },
            {
                "pad": {
                    "x": 5,
                    "y": 3
                },
                "dir": 3,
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
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 3,
                "y": 2,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 2,
                "dir": 1
            },
            {
                "type": "launcher",
                "x": 5,
                "y": 1,
                "dir": 2
            }
        ],
        "difficulty": "medium",
        "template": "airborne",
        "seed": 16000
    },
    {
        "id": 17,
        "name": "Copy That",
        "hint": "The order says more than one.",
        "layout": [
            ". . # . . .",
            ". . . . . .",
            ". . . . . .",
            ". . . . . .",
            ". # . . . .",
            ". . . . A ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 3,
                "cats": [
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
                        "color": "orange",
                        "size": "large",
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
                "y": 1,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 1,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 1,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 2,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 2,
                "dir": 1
            }
        ],
        "difficulty": "medium",
        "template": "duplicate",
        "seed": 17001
    },
    {
        "id": 18,
        "name": "Shortcut",
        "hint": "Some walls need a shortcut.",
        "layout": [
            ". . . . ~ .",
            ". # . . . .",
            ". . . . . .",
            ". A . . # #",
            ". . . . . .",
            ". . . . . .",
            ". # . . . ."
        ],
        "doors": [
            {
                "side": "right",
                "at": 2,
                "cats": [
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
                "count": 1,
                "dir": 1
            },
            {
                "type": "teleporter",
                "count": 2,
                "pair": 0
            },
            {
                "type": "smol",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "teleporter",
                "x": 1,
                "y": 2,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "teleporter",
                "x": 3,
                "y": 3,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "smol",
                "x": 2,
                "y": 3,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "teleport",
        "seed": 18000
    },
    {
        "id": 19,
        "name": "Deluxe Package",
        "hint": "Check the order twice.",
        "layout": [
            ". . . # B .",
            "# . . A . .",
            ". . . . . .",
            ". . ~ . . .",
            ". . # . . .",
            ". . . # . .",
            ". . . . . ."
        ],
        "doors": [
            {
                "pad": {
                    "x": 3,
                    "y": 4
                },
                "dir": 3,
                "cats": [
                    {
                        "color": "black",
                        "size": "medium"
                    }
                ]
            },
            {
                "pad": {
                    "x": 2,
                    "y": 6
                },
                "dir": 0,
                "cats": [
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
                "type": "chonk",
                "x": 3,
                "y": 2,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 6,
                "dir": 3
            },
            {
                "type": "fluff",
                "x": 4,
                "y": 5,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "mixed",
        "seed": 19002
    },
    {
        "id": 21,
        "name": "Warehouse Maze",
        "hint": "Crates bonk. Plan around them.",
        "layout": [
            ". . . . . .",
            ". . . . . .",
            "~ ~ . # . .",
            "A . . . . .",
            ". ~ . . . B",
            ". . . # . .",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "left",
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
                "at": 3,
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
                "count": 5,
                "dir": 1
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 3,
                "y": 3,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 4,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 1,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 3,
                "dir": 2
            }
        ],
        "difficulty": "medium",
        "template": "obstacle",
        "seed": 21000
    },
    {
        "id": 22,
        "name": "Odd Cat Out",
        "hint": "Same cat, different orders.",
        "layout": [
            ". . . . .",
            ". # . B .",
            ". . . . ~",
            ". . . . .",
            ". . # . .",
            ". A . . .",
            ". . . ~ ."
        ],
        "doors": [
            {
                "side": "right",
                "at": 3,
                "cats": [
                    {
                        "color": "white",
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
                "type": "smol",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "copycat",
                "x": 3,
                "y": 3,
                "dir": 1
            },
            {
                "type": "smol",
                "x": 3,
                "y": 4,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "black",
                "x": 3,
                "y": 2,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 5,
                "dir": 2
            }
        ],
        "difficulty": "medium",
        "template": "specialize",
        "seed": 22000
    },
    {
        "id": 24,
        "name": "Fur-st Class",
        "hint": "Up and over!",
        "layout": [
            ". . . . . .",
            ". . . . . #",
            ". ~ . . ~ .",
            ". ~ . . ~ .",
            ". ~ . . . .",
            ". . . # . .",
            ". B A # . ."
        ],
        "doors": [
            {
                "side": "right",
                "at": 4,
                "cats": [
                    {
                        "color": "black",
                        "size": "small"
                    }
                ]
            },
            {
                "side": "bottom",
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
                "type": "fan",
                "count": 2,
                "dir": 1
            }
        ],
        "solution": [
            {
                "type": "fan",
                "x": 4,
                "y": 5,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 4,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 1,
                "dir": 2
            },
            {
                "type": "fan",
                "x": 1,
                "y": 1,
                "dir": 1
            }
        ],
        "difficulty": "medium",
        "template": "airborne",
        "seed": 24001
    },
    {
        "id": 25,
        "name": "Two Ways Home",
        "hint": "Split them up!",
        "layout": [
            "# . . . . .",
            ". . A . . .",
            ". . . . . .",
            ". . ~ . # .",
            ". . . . . .",
            ". . . . . .",
            ". B . . . ."
        ],
        "doors": [
            {
                "side": "bottom",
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
                "x": 3,
                "y": 2,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 2,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 2,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 1,
                "dir": 2
            }
        ],
        "difficulty": "medium",
        "template": "branching",
        "seed": 25000
    },
    {
        "id": 27,
        "name": "Questionably Fast Shipping",
        "hint": "Questionably fast shipping.",
        "layout": [
            ". . . . .",
            ". . . . A",
            ". . . # ~",
            ". . . . .",
            ". . # . .",
            ". . ~ . ."
        ],
        "doors": [
            {
                "side": "bottom",
                "at": 3,
                "cats": [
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
                "type": "teleporter",
                "count": 2,
                "pair": 0
            },
            {
                "type": "paint",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "teleporter",
                "x": 3,
                "y": 3,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "teleporter",
                "x": 1,
                "y": 5,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "paint",
                "color": "white",
                "x": 1,
                "y": 2,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 1,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "teleport",
        "seed": 27001
    },
    {
        "id": 28,
        "name": "Some Assembly Required",
        "hint": "Read the order. Make it so.",
        "layout": [
            ". . . . . .",
            ". . . # . .",
            ". . . . . .",
            ". . . . . .",
            ". A . ~ . .",
            ". # . . . .",
            ". ~ . . . ."
        ],
        "doors": [
            {
                "side": "bottom",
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
                "count": 2,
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
                "type": "paint",
                "color": "orange",
                "x": 2,
                "y": 4,
                "dir": 0
            },
            {
                "type": "chonk",
                "x": 2,
                "y": 3,
                "dir": 0
            },
            {
                "type": "fluff",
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
        "difficulty": "medium",
        "template": "transform",
        "seed": 28000
    },
    {
        "id": 29,
        "name": "Cat Rush Hour",
        "hint": "Here they come!",
        "layout": [
            ". . . . .",
            ". . . . .",
            "~ . # . .",
            ". . . . .",
            ". . . . .",
            "# A . . ."
        ],
        "doors": [
            {
                "side": "right",
                "at": 1,
                "cats": [
                    {
                        "color": "white",
                        "size": "large"
                    },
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
                        "color": "orange",
                        "size": "medium",
                        "fluffy": true,
                        "count": 3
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
                "type": "fluff",
                "x": 3,
                "y": 1,
                "dir": 0
            },
            {
                "type": "smol",
                "x": 2,
                "y": 1,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 1,
                "dir": 1
            },
            {
                "type": "paint",
                "color": "orange",
                "x": 1,
                "y": 2,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "chaos",
        "seed": 29000
    },
    {
        "id": 30,
        "name": "Department of Cats",
        "hint": "Everything you know. All at once.",
        "layout": [
            ". . . . . .",
            "# . . . . .",
            ". . # ~ . .",
            ". . . . . .",
            ". . # . . .",
            ". . ~ . . #",
            ". A . B . ."
        ],
        "doors": [
            {
                "pad": {
                    "x": 3,
                    "y": 3
                },
                "dir": 2,
                "cats": [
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
                        "color": "orange",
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
                "count": 1,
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
                "type": "fluff",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "copycat",
                "x": 1,
                "y": 3,
                "dir": 1
            },
            {
                "type": "paint",
                "color": "orange",
                "x": 1,
                "y": 4,
                "dir": 0
            },
            {
                "type": "fluff",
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
                "x": 3,
                "y": 1,
                "dir": 1
            }
        ],
        "difficulty": "challenging",
        "template": "combo",
        "seed": 30001
    },
    {
        "id": 31,
        "name": "The Chonkening",
        "hint": "Check the order twice.",
        "layout": [
            ". . . # . .",
            "B . . ~ . .",
            ". # . . . .",
            ". . . . ~ .",
            ". . . . # .",
            ". # . ~ . .",
            ". A . . . .",
            ". # . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 2,
                "cats": [
                    {
                        "color": "black",
                        "size": "large"
                    }
                ]
            },
            {
                "side": "bottom",
                "at": 4,
                "cats": [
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
                        "size": "large",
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
                "count": 1,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 2,
                "dir": 1
            },
            {
                "type": "paint",
                "count": 1
            },
            {
                "type": "smol",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "launcher",
                "x": 4,
                "y": 5,
                "dir": 3
            },
            {
                "type": "paint",
                "color": "white",
                "x": 2,
                "y": 5,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 6,
                "dir": 2
            },
            {
                "type": "smol",
                "x": 4,
                "y": 2,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 4,
                "y": 1,
                "dir": 2
            }
        ],
        "difficulty": "challenging",
        "template": "mixed",
        "seed": 31000
    },
    {
        "id": 33,
        "name": "Divide and Conquer",
        "hint": "Two boxes, two paths.",
        "layout": [
            ". . . . . . .",
            "A . ~ ~ ~ . .",
            "~ . . . . . .",
            "# ~ . . . ~ .",
            ". ~ . . . ~ .",
            ". . . . # ~ .",
            ". . . ~ # . #",
            "# B # . . . ."
        ],
        "doors": [
            {
                "pad": {
                    "x": 6,
                    "y": 1
                },
                "dir": 1,
                "cats": [
                    {
                        "color": "white",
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
                "count": 1,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 3,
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
                "type": "launcher",
                "x": 6,
                "y": 5,
                "dir": 2
            },
            {
                "type": "copycat",
                "x": 2,
                "y": 5,
                "dir": 1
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
            },
            {
                "type": "launcher",
                "x": 2,
                "y": 6,
                "dir": 0
            },
            {
                "type": "fan",
                "x": 5,
                "y": 6,
                "dir": 3
            },
            {
                "type": "fan",
                "x": 5,
                "y": 1,
                "dir": 2
            }
        ],
        "difficulty": "challenging",
        "template": "branching",
        "seed": 33003
    },
    {
        "id": 34,
        "name": "Express Airmail",
        "hint": "Some places need a lift.",
        "layout": [
            ". B . . . . .",
            ". . . # . . .",
            ". . # . . . .",
            ". ~ . ~ . A .",
            ". . . . . ~ .",
            ". ~ . . . . .",
            ". . . # . . .",
            ". . . . . . ."
        ],
        "doors": [
            {
                "pad": {
                    "x": 1,
                    "y": 4
                },
                "dir": 0,
                "cats": [
                    {
                        "color": "black",
                        "size": "medium"
                    }
                ]
            },
            {
                "pad": {
                    "x": 6,
                    "y": 5
                },
                "dir": 2,
                "cats": [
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
                "count": 4,
                "dir": 1
            },
            {
                "type": "fan",
                "count": 1,
                "dir": 1
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 2,
                "y": 5,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 6,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 4,
                "dir": 3
            },
            {
                "type": "fan",
                "x": 1,
                "y": 6,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 3,
                "dir": 0
            }
        ],
        "difficulty": "challenging",
        "template": "airborne",
        "seed": 34000
    },
    {
        "id": 35,
        "name": "Meow Mix",
        "hint": "Everyone gets the treatment.",
        "layout": [
            ". . . . . .",
            ". ~ # . A .",
            ". . . . . .",
            ". . # . . .",
            ". . . . . .",
            ". . . . . .",
            ". ~ . . . ."
        ],
        "doors": [
            {
                "side": "left",
                "at": 2,
                "cats": [
                    {
                        "color": "orange",
                        "size": "small"
                    },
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
                        "color": "white",
                        "size": "large",
                        "count": 4
                    },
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
                "count": 3,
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
            }
        ],
        "solution": [
            {
                "type": "paint",
                "color": "white",
                "x": 2,
                "y": 2,
                "dir": 0
            },
            {
                "type": "copycat",
                "x": 3,
                "y": 2,
                "dir": 1
            },
            {
                "type": "chonk",
                "x": 3,
                "y": 4,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 5,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 5,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 1,
                "dir": 0
            }
        ],
        "difficulty": "challenging",
        "template": "chaos",
        "seed": 35001
    },
    {
        "id": 36,
        "name": "Not Twins",
        "hint": "Copies first, makeovers after.",
        "layout": [
            ". A . . . . .",
            ". . B . . . .",
            ". . . . # . ~",
            ". . . . . . .",
            ". . . . . . .",
            ". . . . ~ . .",
            "C . . . . . .",
            ". # . . # . ."
        ],
        "doors": [
            {
                "pad": {
                    "x": 4,
                    "y": 0
                },
                "dir": 2,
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
                        "fluffy": true,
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
            },
            {
                "id": "C",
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
                "type": "fluff",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "copycat",
                "x": 3,
                "y": 6,
                "dir": 0
            },
            {
                "type": "fluff",
                "x": 2,
                "y": 0,
                "dir": 0
            },
            {
                "type": "chonk",
                "x": 4,
                "y": 6,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 6,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 1,
                "dir": 2
            }
        ],
        "difficulty": "challenging",
        "template": "specialize",
        "seed": 36000
    },
    {
        "id": 37,
        "name": "Now You See Me",
        "hint": "Some walls need a shortcut.",
        "layout": [
            ". . . # . . .",
            ". . . . . . .",
            ". . . . . . .",
            ". . . . . . .",
            ". . . ~ . . .",
            ". . . . . . .",
            ". . . # ~ . .",
            "# . . . . A ."
        ],
        "doors": [
            {
                "pad": {
                    "x": 4,
                    "y": 4
                },
                "dir": 3,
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
                "type": "teleporter",
                "count": 2,
                "pair": 0
            },
            {
                "type": "paint",
                "count": 1
            },
            {
                "type": "smol",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "teleporter",
                "x": 4,
                "y": 1,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "teleporter",
                "x": 2,
                "y": 7,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "smol",
                "x": 2,
                "y": 6,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 5,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "white",
                "x": 4,
                "y": 5,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 5,
                "dir": 1
            }
        ],
        "difficulty": "challenging",
        "template": "teleport",
        "seed": 37000
    },
    {
        "id": 39,
        "name": "Two for One",
        "hint": "One cat in, more cats out.",
        "layout": [
            ". . . . . . .",
            ". . . . . . A",
            "# ~ . # # . B",
            ". ~ . # . # .",
            ". ~ . . . . .",
            ". . . . ~ . .",
            ". . ~ . # . ."
        ],
        "doors": [
            {
                "pad": {
                    "x": 3,
                    "y": 6
                },
                "dir": 3,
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
                "count": 3,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 2,
                "dir": 1
            },
            {
                "type": "fan",
                "count": 1,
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
                "y": 4,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 4,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 4,
                "dir": 3
            },
            {
                "type": "launcher",
                "x": 2,
                "y": 2,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 5,
                "y": 5,
                "dir": 2
            },
            {
                "type": "fan",
                "x": 1,
                "y": 5,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 1,
                "dir": 0
            }
        ],
        "difficulty": "challenging",
        "template": "duplicate",
        "seed": 39001
    },
    {
        "id": 40,
        "name": "Overnight Delivery",
        "hint": "Read every order before you build.",
        "layout": [
            ". . . # . . .",
            ". . . . . . #",
            ". ~ ~ . # . .",
            ". . . . . . .",
            ". . . . . . .",
            ". . . . . . .",
            ". . . . B A ."
        ],
        "doors": [
            {
                "pad": {
                    "x": 3,
                    "y": 3
                },
                "dir": 3,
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
                "type": "launcher",
                "count": 1,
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
                "type": "chonk",
                "x": 2,
                "y": 1,
                "dir": 0
            },
            {
                "type": "teleporter",
                "x": 1,
                "y": 1,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "teleporter",
                "x": 6,
                "y": 0,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 1,
                "dir": 1
            },
            {
                "type": "launcher",
                "x": 4,
                "y": 0,
                "dir": 1
            }
        ],
        "difficulty": "challenging",
        "template": "combo",
        "seed": 40000
    },
    {
        "id": 41,
        "name": "Fragile: Cat",
        "hint": "A little bit of everything.",
        "layout": [
            ". . . . . .",
            "B . . # . .",
            ". . . . . .",
            ". . . . . .",
            ". . . # . .",
            "~ . . . . .",
            ". . . . . .",
            ". . . . A ."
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
            },
            {
                "pad": {
                    "x": 0,
                    "y": 6
                },
                "dir": 0,
                "cats": [
                    {
                        "color": "white",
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
                "count": 4,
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
                "type": "redirector",
                "x": 3,
                "y": 6,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 5,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 5,
                "dir": 3
            },
            {
                "type": "fluff",
                "x": 2,
                "y": 3,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 1,
                "dir": 2
            },
            {
                "type": "chonk",
                "x": 4,
                "y": 2,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "black",
                "x": 4,
                "y": 5,
                "dir": 0
            }
        ],
        "difficulty": "challenging",
        "template": "mixed",
        "seed": 41000
    },
    {
        "id": 42,
        "name": "Frequent Flyer",
        "hint": "Up and over!",
        "layout": [
            ". . . . . .",
            ". # . . . .",
            ". B . ~ . .",
            ". . . ~ . .",
            ". # ~ . # .",
            ". # ~ . . ~",
            "# . . # . .",
            ". . . . A ."
        ],
        "doors": [
            {
                "pad": {
                    "x": 0,
                    "y": 3
                },
                "dir": 3,
                "cats": [
                    {
                        "color": "black",
                        "size": "medium"
                    }
                ]
            },
            {
                "pad": {
                    "x": 2,
                    "y": 1
                },
                "dir": 1,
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
                "count": 3,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 4,
                "dir": 1
            }
        ],
        "solution": [
            {
                "type": "launcher",
                "x": 0,
                "y": 1,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 3,
                "y": 1,
                "dir": 1
            },
            {
                "type": "launcher",
                "x": 2,
                "y": 3,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 6,
                "dir": 2
            },
            {
                "type": "launcher",
                "x": 1,
                "y": 6,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 5,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 5,
                "dir": 1
            }
        ],
        "difficulty": "challenging",
        "template": "airborne",
        "seed": 42001
    },
    {
        "id": 43,
        "name": "Sibling Rivalry",
        "hint": "Copies first, makeovers after.",
        "layout": [
            ". . . . . . ~",
            "# C ~ ~ . . .",
            "B . . . . . .",
            ". . . # . . .",
            ". . . . . . .",
            ". . . . . . .",
            ". . . . . . .",
            ". . . . A . ."
        ],
        "doors": [
            {
                "side": "right",
                "at": 4,
                "cats": [
                    {
                        "color": "white",
                        "size": "medium"
                    }
                ]
            },
            {
                "side": "bottom",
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
                        "color": "orange",
                        "size": "medium",
                        "count": 1
                    }
                ]
            },
            {
                "id": "C",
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
                "count": 1,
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
                "count": 2
            },
            {
                "type": "smol",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "copycat",
                "x": 4,
                "y": 4,
                "dir": 1
            },
            {
                "type": "paint",
                "color": "black",
                "x": 4,
                "y": 5,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "orange",
                "x": 2,
                "y": 4,
                "dir": 0
            },
            {
                "type": "smol",
                "x": 4,
                "y": 2,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 4,
                "y": 1,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 2,
                "dir": 2
            }
        ],
        "difficulty": "challenging",
        "template": "specialize",
        "seed": 43000
    },
    {
        "id": 45,
        "name": "Purr-plicate",
        "hint": "The order says more than one.",
        "layout": [
            ". . . . . ~ .",
            ". . . . . . B",
            ". . . . . . .",
            "# . # . . . .",
            ". . . . . . .",
            "# . ~ ~ ~ . .",
            "A . # # . . #",
            ". . . . . . ."
        ],
        "doors": [
            {
                "side": "right",
                "at": 2,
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
                "type": "launcher",
                "count": 1,
                "dir": 1
            },
            {
                "type": "fan",
                "count": 1,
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
                "x": 1,
                "y": 2,
                "dir": 1
            },
            {
                "type": "fan",
                "x": 1,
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
                "type": "redirector",
                "x": 5,
                "y": 6,
                "dir": 2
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
                "y": 6,
                "dir": 2
            }
        ],
        "difficulty": "challenging",
        "template": "duplicate",
        "seed": 45000
    },
    {
        "id": 46,
        "name": "Beam Me Up, Kitty",
        "hint": "Some walls need a shortcut.",
        "layout": [
            ". A . ~ . . .",
            ". . . . . . .",
            ". . # . . # .",
            ". . ~ ~ . . .",
            ". . . . . . .",
            ". . . . . . .",
            ". # . . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 4,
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
                "count": 4,
                "dir": 1
            },
            {
                "type": "teleporter",
                "count": 2,
                "pair": 0
            },
            {
                "type": "paint",
                "count": 1
            },
            {
                "type": "chonk",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 4,
                "y": 3,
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
                "y": 4,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "chonk",
                "x": 4,
                "y": 4,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 4,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 5,
                "y": 5,
                "dir": 2
            },
            {
                "type": "paint",
                "color": "orange",
                "x": 2,
                "y": 5,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 5,
                "dir": 3
            }
        ],
        "difficulty": "challenging",
        "template": "teleport",
        "seed": 46002
    },
    {
        "id": 47,
        "name": "Parting Purrs",
        "hint": "Two boxes, two paths.",
        "layout": [
            ". . ~ . . . .",
            "B . ~ ~ ~ . .",
            ". ~ A # . . .",
            ". . . . . . .",
            ". . . . . . .",
            ". . ~ ~ ~ . .",
            "# . . . . # #",
            ". . . . . . ."
        ],
        "doors": [
            {
                "side": "left",
                "at": 4,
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
                "count": 4,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 1,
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
                "x": 5,
                "y": 4,
                "dir": 1
            },
            {
                "type": "fan",
                "x": 5,
                "y": 5,
                "dir": 2
            },
            {
                "type": "fan",
                "x": 5,
                "y": 1,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 5,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 6,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 4,
                "y": 6,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 3,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 3,
                "dir": 3
            }
        ],
        "difficulty": "challenging",
        "template": "branching",
        "seed": 47000
    },
    {
        "id": 48,
        "name": "Mew Year Rush",
        "hint": "Read every order before you build.",
        "layout": [
            ". A # . . . .",
            ". . . . . B .",
            ". . . . . . .",
            ". . . . . . .",
            ". . . . . . #",
            ". . . # ~ . .",
            ". . . . . . .",
            "# . . . . . ."
        ],
        "doors": [
            {
                "side": "right",
                "at": 3,
                "cats": [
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
                        "color": "black",
                        "size": "large",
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
                "count": 1,
                "dir": 1
            },
            {
                "type": "launcher",
                "count": 1,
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
                "type": "copycat",
                "x": 5,
                "y": 3,
                "dir": 1
            },
            {
                "type": "fluff",
                "x": 5,
                "y": 4,
                "dir": 0
            },
            {
                "type": "smol",
                "x": 5,
                "y": 2,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 5,
                "y": 5,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 5,
                "dir": 3
            },
            {
                "type": "paint",
                "color": "black",
                "x": 2,
                "y": 3,
                "dir": 0
            },
            {
                "type": "teleporter",
                "x": 2,
                "y": 1,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "teleporter",
                "x": 1,
                "y": 4,
                "dir": 0,
                "pair": 0
            }
        ],
        "difficulty": "challenging",
        "template": "combo",
        "seed": 48001
    },
    {
        "id": 49,
        "name": "Paws and Effect",
        "hint": "Plan the whole route first.",
        "layout": [
            ". . ~ . . .",
            ". . . . . A",
            ". . # . # #",
            ". . . . C #",
            ". . . . . .",
            ". . . . B .",
            ". . . . . ."
        ],
        "doors": [
            {
                "pad": {
                    "x": 1,
                    "y": 6
                },
                "dir": 3,
                "cats": [
                    {
                        "color": "orange",
                        "size": "medium"
                    }
                ]
            },
            {
                "pad": {
                    "x": 5,
                    "y": 4
                },
                "dir": 2,
                "cats": [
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
                        "size": "large",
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
                "count": 4,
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
                "y": 4,
                "dir": 1
            },
            {
                "type": "chonk",
                "x": 1,
                "y": 3,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 5,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 3,
                "dir": 0
            },
            {
                "type": "smol",
                "x": 3,
                "y": 5,
                "dir": 0
            },
            {
                "type": "fluff",
                "x": 3,
                "y": 3,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 1,
                "dir": 0
            }
        ],
        "difficulty": "challenging",
        "template": "combo",
        "seed": 49001
    }
];
