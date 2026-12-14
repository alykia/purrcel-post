/**
 * Generated campaign levels (13-49, except the hand-made slots).
 * Written by tools/build-campaign.ts from fixed seeds. Do not edit by hand: change the plan or
 * the generator and run the tool again.
 */
import { LevelDef } from './DATA_Levels';

export const CAMPAIGN_GEN: LevelDef[] = [
    {
        "id": 13,
        "name": "Paw-dicure",
        "hint": "Read the order. Make it so.",
        "layout": [
            ". # . . .",
            ". . . . .",
            ". A ~ . .",
            ". . . . .",
            ". . . . ."
        ],
        "doors": [
            {
                "side": "right",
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
                "type": "redirector",
                "x": 1,
                "y": 1,
                "dir": 1
            }
        ],
        "difficulty": "easy",
        "template": "transform",
        "seed": 13000
    },
    {
        "id": 14,
        "name": "Scenic Route",
        "hint": "Every slide counts.",
        "layout": [
            ". . . . .",
            ". . . . .",
            ". . . . .",
            ". . . ~ .",
            ". . . . .",
            ". . A . ."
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
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 2,
                "y": 2,
                "dir": 1
            }
        ],
        "difficulty": "easy",
        "template": "directional",
        "seed": 14000
    },
    {
        "id": 15,
        "name": "Cat Rush Hour",
        "hint": "Here they come!",
        "layout": [
            ". . . ~ .",
            "B . . . A",
            ". ~ . . .",
            ". . . . .",
            ". . . . .",
            ". . . . ."
        ],
        "doors": [
            {
                "side": "bottom",
                "at": 2,
                "cats": [
                    {
                        "color": "white",
                        "size": "small"
                    },
                    {
                        "color": "white",
                        "size": "medium"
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
                        "size": "small",
                        "fluffy": true,
                        "count": 1
                    },
                    {
                        "color": "white",
                        "size": "medium",
                        "fluffy": true,
                        "count": 1
                    },
                    {
                        "color": "orange",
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
                        "color": "white",
                        "size": "small",
                        "fluffy": true,
                        "count": 1
                    },
                    {
                        "color": "white",
                        "size": "medium",
                        "fluffy": true,
                        "count": 1
                    },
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
                "type": "copycat",
                "count": 1,
                "dir": 0
            },
            {
                "type": "fluff",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "fluff",
                "x": 2,
                "y": 3,
                "dir": 0
            },
            {
                "type": "copycat",
                "x": 2,
                "y": 1,
                "dir": 0
            }
        ],
        "difficulty": "easy",
        "template": "chaos",
        "seed": 15000
    },
    {
        "id": 16,
        "name": "Over the Puddle",
        "hint": "Up and over!",
        "layout": [
            ". . ~ A .",
            ". . . . .",
            ". . . # .",
            ". . . ~ .",
            ". . ~ . #",
            ". . . . ."
        ],
        "doors": [
            {
                "side": "bottom",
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
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "launcher",
                "count": 1,
                "dir": 3
            }
        ],
        "solution": [
            {
                "type": "launcher",
                "x": 3,
                "y": 4,
                "dir": 3
            }
        ],
        "difficulty": "easy",
        "template": "airborne",
        "seed": 16000
    },
    {
        "id": 17,
        "name": "Seeing Double",
        "hint": "One cat in, more cats out.",
        "layout": [
            ". # . B .",
            ". . # . .",
            ". . . . .",
            "A . . . .",
            ". . . . ."
        ],
        "doors": [
            {
                "side": "left",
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
                "dir": 2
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
            }
        ],
        "difficulty": "easy",
        "template": "duplicate",
        "seed": 17000
    },
    {
        "id": 18,
        "name": "Beam Me Up, Kitty",
        "hint": "Some walls need a shortcut.",
        "layout": [
            ". . . ~ #",
            ". . . ~ A",
            ". . . ~ .",
            ". . . ~ .",
            ". . . ~ .",
            ". . . ~ ."
        ],
        "doors": [
            {
                "side": "bottom",
                "at": 2,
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
            }
        ],
        "tray": [
            {
                "type": "teleporter",
                "count": 2,
                "pair": 0
            }
        ],
        "solution": [
            {
                "type": "teleporter",
                "x": 2,
                "y": 3,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "teleporter",
                "x": 4,
                "y": 5,
                "dir": 0,
                "pair": 0
            }
        ],
        "difficulty": "easy",
        "template": "teleport",
        "seed": 18002
    },
    {
        "id": 19,
        "name": "Priority Purr",
        "hint": "A little bit of everything.",
        "layout": [
            ". . . . .",
            ". . # . .",
            "A . . . .",
            ". . ~ . .",
            ". . . . .",
            ". . . . ."
        ],
        "doors": [
            {
                "side": "bottom",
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
                "dir": 2
            },
            {
                "type": "paint",
                "count": 1,
                "color": "white"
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
                "x": 3,
                "y": 3,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 2,
                "dir": 2
            },
            {
                "type": "chonk",
                "x": 2,
                "y": 2,
                "dir": 0
            }
        ],
        "difficulty": "easy",
        "template": "mixed",
        "seed": 19000
    },
    {
        "id": 20,
        "name": "Sibling Rivalry",
        "hint": "Copies first, makeovers after.",
        "layout": [
            ". . . . .",
            ". . # B #",
            ". . . . .",
            ". . . . ~",
            ". . . . .",
            ". . . A ."
        ],
        "doors": [
            {
                "side": "right",
                "at": 2,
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
            }
        ],
        "tray": [
            {
                "type": "copycat",
                "count": 1,
                "dir": 1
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
                "y": 2,
                "dir": 1
            },
            {
                "type": "fluff",
                "x": 3,
                "y": 3,
                "dir": 0
            }
        ],
        "difficulty": "easy",
        "template": "specialize",
        "seed": 20000
    },
    {
        "id": 21,
        "name": "Warehouse Maze",
        "hint": "Crates bonk. Plan around them.",
        "layout": [
            ". . . . . #",
            ". . . . . .",
            ". # . ~ . .",
            ". ~ . . . .",
            "A . . # . .",
            "# . . . # .",
            ". ~ . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 4,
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
            }
        ],
        "tray": [
            {
                "type": "redirector",
                "count": 4,
                "dir": 1
            }
        ],
        "solution": [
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
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 4,
                "dir": 2
            }
        ],
        "difficulty": "medium",
        "template": "obstacle",
        "seed": 21000
    },
    {
        "id": 22,
        "name": "Too Many Cats",
        "hint": "Everyone gets the treatment.",
        "layout": [
            "# . . . .",
            ". . B . .",
            ". . . . .",
            ". . . # .",
            ". . . . .",
            ". . A . ."
        ],
        "doors": [
            {
                "side": "right",
                "at": 2,
                "cats": [
                    {
                        "color": "white",
                        "size": "medium"
                    },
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
                        "count": 2
                    }
                ]
            },
            {
                "id": "B",
                "wants": [
                    {
                        "color": "black",
                        "size": "medium",
                        "count": 2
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
                "count": 1,
                "color": "black"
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
                "type": "copycat",
                "x": 2,
                "y": 2,
                "dir": 1
            }
        ],
        "difficulty": "easy",
        "template": "chaos",
        "seed": 22000
    },
    {
        "id": 24,
        "name": "Fur-st Class",
        "hint": "Some places need a lift.",
        "layout": [
            ". . . . . .",
            ". # . . . .",
            ". . . . # .",
            ". # . . . .",
            ". # . . . .",
            ". . . . . A",
            ". . . . . ."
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
                "type": "redirector",
                "x": 1,
                "y": 5,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "airborne",
        "seed": 24000
    },
    {
        "id": 25,
        "name": "Fork in the Road",
        "hint": "Split them up!",
        "layout": [
            "# . . A .",
            ". . . . .",
            ". # . . ~",
            ". B . . #",
            ". . . . ."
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
                "x": 2,
                "y": 3,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 3,
                "dir": 3
            }
        ],
        "difficulty": "medium",
        "template": "branching",
        "seed": 25000
    },
    {
        "id": 27,
        "name": "Questionably Fast Shipping",
        "hint": "Some walls need a shortcut.",
        "layout": [
            "~ . . ~ .",
            ". . . ~ .",
            "~ . . ~ A",
            ". . # ~ .",
            ". # . ~ .",
            ". . . ~ ."
        ],
        "doors": [
            {
                "side": "bottom",
                "at": 2,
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
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "teleporter",
                "count": 2,
                "pair": 0
            }
        ],
        "solution": [
            {
                "type": "teleporter",
                "x": 2,
                "y": 4,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "teleporter",
                "x": 4,
                "y": 3,
                "dir": 0,
                "pair": 0
            }
        ],
        "difficulty": "medium",
        "template": "teleport",
        "seed": 27000
    },
    {
        "id": 28,
        "name": "Glow Up",
        "hint": "Spa treatment first, then delivery.",
        "layout": [
            ". . . . . ~",
            ". . . . . .",
            ". . . . . .",
            ". . . . . .",
            ". . . . ~ .",
            ". . . . . A",
            ". . . . . ."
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
                "type": "paint",
                "count": 1,
                "color": "orange"
            },
            {
                "type": "smol",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "paint",
                "color": "white",
                "x": 3,
                "y": 3,
                "dir": 0
            },
            {
                "type": "smol",
                "x": 3,
                "y": 4,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 5,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "transform",
        "seed": 28000
    },
    {
        "id": 29,
        "name": "Two for One",
        "hint": "One cat in, more cats out.",
        "layout": [
            ". . . . .",
            ". B . . .",
            ". . # . .",
            ". . . . A",
            ". ~ . # ."
        ],
        "doors": [
            {
                "side": "bottom",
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
            }
        ],
        "solution": [
            {
                "type": "copycat",
                "x": 2,
                "y": 3,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 3,
                "dir": 3
            }
        ],
        "difficulty": "medium",
        "template": "duplicate",
        "seed": 29000
    },
    {
        "id": 30,
        "name": "Family Pack",
        "hint": "Here they come!",
        "layout": [
            ". . # . . .",
            ". . . . . .",
            ". . . . . .",
            ". . . . . ~",
            "A . . . . .",
            ". . . . . .",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "right",
                "at": 4,
                "cats": [
                    {
                        "color": "orange",
                        "size": "large"
                    },
                    {
                        "color": "orange",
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
                "count": 1,
                "dir": 1
            },
            {
                "type": "paint",
                "count": 1,
                "color": "white"
            },
            {
                "type": "fluff",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "paint",
                "color": "white",
                "x": 3,
                "y": 4,
                "dir": 0
            },
            {
                "type": "fluff",
                "x": 2,
                "y": 4,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "chaos",
        "seed": 30000
    },
    {
        "id": 31,
        "name": "The Chonkening",
        "hint": "Check the order twice.",
        "layout": [
            ". . . . # .",
            ". . . . . .",
            ". . . ~ . .",
            ". . . . . .",
            ". . . . . #",
            ". . . . A .",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "left",
                "at": 1,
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
                "type": "paint",
                "count": 1,
                "color": "black"
            },
            {
                "type": "smol",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 4,
                "y": 1,
                "dir": 1
            },
            {
                "type": "smol",
                "x": 4,
                "y": 2,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "black",
                "x": 4,
                "y": 4,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "mixed",
        "seed": 31000
    },
    {
        "id": 32,
        "name": "Custom Clones",
        "hint": "Copies first, makeovers after.",
        "layout": [
            ". # . . . .",
            "B . . . . A",
            ". . . . . .",
            ". . . . . .",
            ". . . . . .",
            ". . . . # .",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "top",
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
                        "size": "small",
                        "count": 1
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
                "type": "chonk",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "copycat",
                "x": 2,
                "y": 1,
                "dir": 0
            },
            {
                "type": "chonk",
                "x": 3,
                "y": 1,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "specialize",
        "seed": 32000
    },
    {
        "id": 33,
        "name": "Turn Signal",
        "hint": "Every slide counts.",
        "layout": [
            ". . . . . .",
            ". A . . . .",
            ". . . . . #",
            ". . . ~ . .",
            ". . . ~ . .",
            ". . . . . .",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 4,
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
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 4,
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
                "type": "redirector",
                "x": 2,
                "y": 1,
                "dir": 2
            }
        ],
        "difficulty": "medium",
        "template": "directional",
        "seed": 33000
    },
    {
        "id": 34,
        "name": "Parting Purrs",
        "hint": "Split them up!",
        "layout": [
            ". . # . . .",
            ". . . . . .",
            ". . . . . B",
            ". . . . A #",
            ". # # . . ."
        ],
        "doors": [
            {
                "side": "bottom",
                "at": 3,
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
                "type": "copycat",
                "count": 1,
                "dir": 1
            }
        ],
        "solution": [
            {
                "type": "copycat",
                "x": 3,
                "y": 3,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 3,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 2,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "branching",
        "seed": 34000
    },
    {
        "id": 35,
        "name": "Bulk Order",
        "hint": "Here they come!",
        "layout": [
            "~ . . A .",
            ". . . . .",
            ". . . . #",
            ". . . . .",
            ". . . . .",
            ". . . . ."
        ],
        "doors": [
            {
                "side": "bottom",
                "at": 3,
                "cats": [
                    {
                        "color": "orange",
                        "size": "medium"
                    },
                    {
                        "color": "black",
                        "size": "medium"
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
                        "size": "small",
                        "count": 1
                    },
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
                "type": "smol",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "smol",
                "x": 3,
                "y": 4,
                "dir": 0
            }
        ],
        "difficulty": "easy",
        "template": "chaos",
        "seed": 35000
    },
    {
        "id": 36,
        "name": "Cat-apult",
        "hint": "Some places need a lift.",
        "layout": [
            ". . A # .",
            ". . . # .",
            ". ~ . . .",
            ". ~ ~ . .",
            ". ~ ~ . .",
            ". . . # .",
            ". . . . ."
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
            },
            {
                "type": "fan",
                "count": 1,
                "dir": 1
            }
        ],
        "solution": [
            {
                "type": "fan",
                "x": 1,
                "y": 1,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 5,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 2,
                "y": 5,
                "dir": 3
            }
        ],
        "difficulty": "medium",
        "template": "airborne",
        "seed": 36000
    },
    {
        "id": 37,
        "name": "Fragile: Cat",
        "hint": "Check the order twice.",
        "layout": [
            ". . # . . .",
            ". . . . . .",
            ". # . . . .",
            ". . . . . .",
            "~ . . . . .",
            ". . . . . .",
            ". . A . . .",
            ". ~ . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 1,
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
                "count": 1,
                "color": "black"
            },
            {
                "type": "fluff",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 1,
                "y": 1,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 1,
                "dir": 1
            },
            {
                "type": "paint",
                "color": "orange",
                "x": 2,
                "y": 2,
                "dir": 0
            },
            {
                "type": "fluff",
                "x": 2,
                "y": 4,
                "dir": 0
            }
        ],
        "difficulty": "challenging",
        "template": "mixed",
        "seed": 37000
    },
    {
        "id": 39,
        "name": "Shortcut",
        "hint": "Questionably fast shipping.",
        "layout": [
            ". . . # . .",
            ". # . . . .",
            ". . . # . .",
            ". . . ~ . .",
            ". . . . A ."
        ],
        "doors": [
            {
                "side": "left",
                "at": 3,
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
            }
        ],
        "solution": [
            {
                "type": "teleporter",
                "x": 2,
                "y": 3,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "teleporter",
                "x": 3,
                "y": 1,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 1,
                "dir": 1
            }
        ],
        "difficulty": "medium",
        "template": "teleport",
        "seed": 39007
    },
    {
        "id": 40,
        "name": "Odd Cat Out",
        "hint": "Same cat, different orders.",
        "layout": [
            ". . . . . .",
            "# # . ~ . .",
            "B . . . . A",
            ". . . . # .",
            ". . . ~ . .",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "top",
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
                        "size": "medium",
                        "count": 1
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
                "type": "chonk",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "copycat",
                "x": 2,
                "y": 2,
                "dir": 0
            },
            {
                "type": "chonk",
                "x": 3,
                "y": 2,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "specialize",
        "seed": 40002
    },
    {
        "id": 41,
        "name": "Some Assembly Required",
        "hint": "Read the order. Make it so.",
        "layout": [
            ". A # . .",
            ". . . . .",
            ". . ~ . .",
            ". . . . .",
            ". . . . .",
            ". . . . ."
        ],
        "doors": [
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
                "count": 1,
                "dir": 3
            },
            {
                "type": "paint",
                "count": 1,
                "color": "orange"
            }
        ],
        "solution": [
            {
                "type": "paint",
                "color": "orange",
                "x": 2,
                "y": 3,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 3,
                "dir": 3
            }
        ],
        "difficulty": "easy",
        "template": "transform",
        "seed": 41001
    },
    {
        "id": 42,
        "name": "Puddle Hopper",
        "hint": "Crates bonk. Plan around them.",
        "layout": [
            "# . . . . .",
            "A . . . . .",
            ". . . . . #",
            "# . # . . .",
            ". . . . . .",
            "~ . . # . ."
        ],
        "doors": [
            {
                "side": "left",
                "at": 2,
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
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 3,
                "y": 2,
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
                "x": 4,
                "y": 4,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 1,
                "dir": 2
            }
        ],
        "difficulty": "challenging",
        "template": "obstacle",
        "seed": 42000
    },
    {
        "id": 43,
        "name": "Not Twins",
        "hint": "Copies first, makeovers after.",
        "layout": [
            ". B . . . .",
            "~ . . . . #",
            ". . . . . .",
            "# . . . . .",
            ". . . . . ~",
            "~ . # ~ . .",
            ". . . . . A",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "left",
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
                "count": 1,
                "color": "white"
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
                "y": 4,
                "dir": 1
            },
            {
                "type": "paint",
                "color": "orange",
                "x": 1,
                "y": 5,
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
                "y": 6,
                "dir": 0
            }
        ],
        "difficulty": "challenging",
        "template": "specialize",
        "seed": 43006
    },
    {
        "id": 44,
        "name": "Meow Mix",
        "hint": "Here they come!",
        "layout": [
            ". A . . . .",
            ". . . . . .",
            "# . . . . .",
            ". . . . . .",
            ". . . . . .",
            ". . . . # .",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "bottom",
                "at": 1,
                "cats": [
                    {
                        "color": "black",
                        "size": "large"
                    },
                    {
                        "color": "orange",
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
                "count": 1,
                "dir": 1
            },
            {
                "type": "paint",
                "count": 1,
                "color": "white"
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
                "y": 5,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "white",
                "x": 1,
                "y": 3,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "chaos",
        "seed": 44001
    },
    {
        "id": 45,
        "name": "Express Airmail",
        "hint": "Some places need a lift.",
        "layout": [
            ". # . . A .",
            ". . . . . .",
            ". . . . . .",
            ". . . . . .",
            ". . . # . .",
            ". . . . . .",
            ". . ~ . . .",
            ". . . . # ."
        ],
        "doors": [
            {
                "side": "bottom",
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
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 3,
                "y": 5,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 5,
                "dir": 1
            },
            {
                "type": "launcher",
                "x": 1,
                "y": 6,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 6,
                "dir": 3
            }
        ],
        "difficulty": "challenging",
        "template": "airborne",
        "seed": 45003
    },
    {
        "id": 46,
        "name": "Signature Required",
        "hint": "A little bit of everything.",
        "layout": [
            "# . . . A .",
            ". . . . . ~",
            ". . . . ~ .",
            ". . . . ~ .",
            ". . # # ~ .",
            ". . . . . .",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 1,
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
                "type": "fan",
                "count": 1,
                "dir": 1
            },
            {
                "type": "paint",
                "count": 1,
                "color": "white"
            },
            {
                "type": "smol",
                "count": 1
            }
        ],
        "solution": [
            {
                "type": "smol",
                "x": 1,
                "y": 1,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 5,
                "dir": 0
            },
            {
                "type": "paint",
                "color": "black",
                "x": 3,
                "y": 5,
                "dir": 0
            },
            {
                "type": "fan",
                "x": 4,
                "y": 5,
                "dir": 3
            }
        ],
        "difficulty": "challenging",
        "template": "mixed",
        "seed": 46004
    },
    {
        "id": 47,
        "name": "Copy That",
        "hint": "One cat in, more cats out.",
        "layout": [
            ". . B . .",
            ". . . . .",
            ". . . . .",
            ". # . . .",
            ". . . . .",
            ". . A . ."
        ],
        "doors": [
            {
                "side": "left",
                "at": 2,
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
            }
        ],
        "difficulty": "easy",
        "template": "duplicate",
        "seed": 47000
    },
    {
        "id": 48,
        "name": "Now You See Me",
        "hint": "Some walls need a shortcut.",
        "layout": [
            ". . ~ . . .",
            ". . . . . .",
            ". . . . . .",
            ". . . # . .",
            ". . . # . .",
            ". . . . A ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 3,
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
                        "fluffy": true,
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
            {
                "type": "teleporter",
                "count": 2,
                "pair": 0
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
                "type": "teleporter",
                "x": 3,
                "y": 2,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "teleporter",
                "x": 4,
                "y": 0,
                "dir": 0,
                "pair": 0
            },
            {
                "type": "chonk",
                "x": 4,
                "y": 2,
                "dir": 0
            },
            {
                "type": "fluff",
                "x": 4,
                "y": 3,
                "dir": 0
            }
        ],
        "difficulty": "challenging",
        "template": "teleport",
        "seed": 48000
    },
    {
        "id": 49,
        "name": "Divide and Conquer",
        "hint": "Split them up!",
        "layout": [
            "# ~ . # # .",
            ". . . A . #",
            ". . . . ~ .",
            ". . . . ~ .",
            ". . . . ~ .",
            ". . . . B .",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "top",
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
                "type": "redirector",
                "x": 2,
                "y": 4,
                "dir": 2
            },
            {
                "type": "copycat",
                "x": 1,
                "y": 4,
                "dir": 1
            },
            {
                "type": "launcher",
                "x": 1,
                "y": 1,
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
                "x": 3,
                "y": 5,
                "dir": 3
            },
            {
                "type": "fan",
                "x": 4,
                "y": 1,
                "dir": 1
            }
        ],
        "difficulty": "challenging",
        "template": "branching",
        "seed": 49000
    }
];
