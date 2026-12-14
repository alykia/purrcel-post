/**
 * Reserve pool: validated levels endless mode falls back on if generation ever fails.
 * Written by tools/build-campaign.ts from fixed seeds. Do not edit by hand: change the plan or
 * the generator and run the tool again.
 */
import { LevelDef } from './DATA_Levels';

export const RESERVE: LevelDef[] = [
    {
        "id": 0,
        "name": "Turn Signal Lite",
        "hint": "Point kitty the right way.",
        "layout": [
            ". . . A .",
            ". . . . .",
            ". . ~ . .",
            ". . . . .",
            ". . . . .",
            ". . . . ."
        ],
        "doors": [
            {
                "side": "bottom",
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
                "dir": 0
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 1,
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
        "difficulty": "easy",
        "template": "directional",
        "seed": 900000
    },
    {
        "id": 0,
        "name": "Fresh Coat Deluxe",
        "hint": "Read the order. Make it so.",
        "layout": [
            ". . . # .",
            ". . . . .",
            ". . # # .",
            ". . . . .",
            ". . . . #",
            ". . # . .",
            ". A . . ."
        ],
        "doors": [
            {
                "side": "right",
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
                "y": 1,
                "dir": 0
            },
            {
                "type": "fluff",
                "x": 2,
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
        "difficulty": "medium",
        "template": "transform",
        "seed": 900031
    },
    {
        "id": 0,
        "name": "Fragile: Cat",
        "hint": "Check the order twice.",
        "layout": [
            ". . . ~ #",
            ". . . ~ .",
            ". . . . .",
            ". . # . .",
            ". . . . .",
            ". . . . .",
            ". A . . ."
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
                "y": 2,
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
                "x": 1,
                "y": 2,
                "dir": 1
            }
        ],
        "difficulty": "medium",
        "template": "mixed",
        "seed": 900062
    },
    {
        "id": 0,
        "name": "Seeing Double Extreme",
        "hint": "One cat in, more cats out.",
        "layout": [
            ". . . . . .",
            ". . . . B .",
            ". . . . . .",
            ". . # ~ . .",
            ". . . ~ # .",
            ". . . ~ ~ #",
            "# A . . . .",
            ". . . ~ . ."
        ],
        "doors": [
            {
                "side": "left",
                "at": 5,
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
                "y": 5,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 2,
                "dir": 0
            },
            {
                "type": "fan",
                "x": 3,
                "y": 2,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 6,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 4,
                "y": 6,
                "dir": 3
            }
        ],
        "difficulty": "challenging",
        "template": "duplicate",
        "seed": 900093
    },
    {
        "id": 0,
        "name": "Left at the Litter Box Lite",
        "hint": "Every slide counts.",
        "layout": [
            ". . ~ . .",
            ". . . . .",
            ". # . ~ .",
            ". . . ~ .",
            ". . . . .",
            ". . . A ~"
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
                        "size": "medium",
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
            }
        ],
        "solution": [
            {
                "type": "launcher",
                "x": 3,
                "y": 1,
                "dir": 1
            }
        ],
        "difficulty": "easy",
        "template": "directional",
        "seed": 900124
    },
    {
        "id": 0,
        "name": "Parting Purrs II",
        "hint": "Two boxes, two paths.",
        "layout": [
            ". . . . . .",
            ". # . # . #",
            ". . . A . .",
            ". . # . . .",
            ". . . . . ~",
            ". . . . . .",
            ". B . . . ."
        ],
        "doors": [
            {
                "side": "top",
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
                "y": 2,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 2,
                "dir": 1
            }
        ],
        "difficulty": "medium",
        "template": "branching",
        "seed": 900155
    },
    {
        "id": 0,
        "name": "The Chonkening II",
        "hint": "A little bit of everything.",
        "layout": [
            ". . . . A .",
            ". . . # . .",
            ". . . # . .",
            ". . . . . .",
            ". . . # . ."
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
                "type": "redirector",
                "x": 2,
                "y": 3,
                "dir": 0
            },
            {
                "type": "smol",
                "x": 3,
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
                "type": "fluff",
                "x": 4,
                "y": 2,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "mixed",
        "seed": 900186
    },
    {
        "id": 0,
        "name": "Meow Mix Supreme",
        "hint": "Here they come!",
        "layout": [
            ". . . . . .",
            ". . . . . .",
            ". . . . # .",
            ". . . . . .",
            ". . . . . .",
            "~ A . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 1,
                "cats": [
                    {
                        "color": "white",
                        "size": "large"
                    },
                    {
                        "color": "orange",
                        "size": "medium"
                    },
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
                        "size": "large",
                        "count": 1
                    },
                    {
                        "color": "orange",
                        "size": "medium",
                        "count": 2
                    }
                ]
            }
        ],
        "tray": [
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
                "type": "smol",
                "x": 1,
                "y": 1,
                "dir": 0
            },
            {
                "type": "chonk",
                "x": 1,
                "y": 2,
                "dir": 0
            }
        ],
        "difficulty": "challenging",
        "template": "chaos",
        "seed": 900217
    },
    {
        "id": 0,
        "name": "Makeover Express",
        "hint": "Read the order. Make it so.",
        "layout": [
            ". . A . .",
            ". . . . .",
            ". . . . .",
            ". . . . .",
            ". . . . .",
            ". . . # ."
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
                        "color": "black",
                        "size": "medium",
                        "count": 1
                    }
                ]
            }
        ],
        "tray": [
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
                "type": "smol",
                "x": 2,
                "y": 3,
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
        "difficulty": "easy",
        "template": "transform",
        "seed": 900248
    },
    {
        "id": 0,
        "name": "Box Canyon II",
        "hint": "Crates bonk. Plan around them.",
        "layout": [
            "# # . . .",
            ". . . . .",
            ". # # . .",
            ". . . . .",
            ". A # . ~",
            ". . . . ."
        ],
        "doors": [
            {
                "side": "left",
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
                "count": 4,
                "dir": 1
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 3,
                "y": 1,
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
                "x": 1,
                "y": 3,
                "dir": 1
            }
        ],
        "difficulty": "medium",
        "template": "obstacle",
        "seed": 900279
    },
    {
        "id": 0,
        "name": "Purr-plicate II",
        "hint": "The order says more than one.",
        "layout": [
            ". . . . . .",
            ". . . . . .",
            ". . . . . B",
            ". . ~ ~ # .",
            ". . . . . .",
            "# . . . . .",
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
                "x": 1,
                "y": 3,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 4,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 4,
                "y": 4,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 2,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "duplicate",
        "seed": 900310
    },
    {
        "id": 0,
        "name": "Cat Rush Hour Max",
        "hint": "Everyone gets the treatment.",
        "layout": [
            ". . . . . .",
            ". . . . . .",
            ". . . # . .",
            "B . . . . A",
            ". . . . . ~",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 2,
                "cats": [
                    {
                        "color": "white",
                        "size": "large"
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
                        "size": "large",
                        "fluffy": true,
                        "count": 1
                    },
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
                    },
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
                "type": "copycat",
                "count": 1,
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
                "type": "paint",
                "color": "black",
                "x": 2,
                "y": 1,
                "dir": 0
            },
            {
                "type": "copycat",
                "x": 2,
                "y": 3,
                "dir": 0
            },
            {
                "type": "fluff",
                "x": 3,
                "y": 3,
                "dir": 0
            }
        ],
        "difficulty": "challenging",
        "template": "chaos",
        "seed": 900341
    },
    {
        "id": 0,
        "name": "Not Twins",
        "hint": "Same cat, different orders.",
        "layout": [
            ". . . . .",
            ". . # B .",
            ". . . . .",
            ". . . . .",
            ". . . . .",
            ". . # A ."
        ],
        "doors": [
            {
                "side": "left",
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
                "type": "paint",
                "count": 1,
                "color": "white"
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
                "type": "paint",
                "color": "white",
                "x": 3,
                "y": 3,
                "dir": 0
            }
        ],
        "difficulty": "easy",
        "template": "specialize",
        "seed": 900372
    },
    {
        "id": 0,
        "name": "Cat-apult II",
        "hint": "Up and over!",
        "layout": [
            ". . # . . .",
            ". . . . . .",
            ". . . ~ . .",
            ". . . ~ . .",
            ". . . ~ . .",
            ". . . . . A",
            ". . # . . ."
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
                "type": "fan",
                "count": 1,
                "dir": 1
            }
        ],
        "solution": [
            {
                "type": "fan",
                "x": 3,
                "y": 1,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 3,
                "y": 5,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "airborne",
        "seed": 900403
    },
    {
        "id": 0,
        "name": "Priority Purr",
        "hint": "Check the order twice.",
        "layout": [
            "~ A . . .",
            ". . . . .",
            ". . . . .",
            ". . . . .",
            ". . # . .",
            ". . . . .",
            ". . . . ."
        ],
        "doors": [
            {
                "side": "right",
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
                "count": 2,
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
                "x": 2,
                "y": 5,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 5,
                "dir": 3
            },
            {
                "type": "chonk",
                "x": 1,
                "y": 4,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "mixed",
        "seed": 900434
    },
    {
        "id": 0,
        "name": "Double Trouble Extreme",
        "hint": "One cat in, more cats out.",
        "layout": [
            ". . . . . .",
            "B . . # . #",
            ". # . . . .",
            ". . # . # .",
            ". . . . ~ .",
            ". ~ # . . ~",
            ". . . . . .",
            ". . . . A ."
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
                "type": "launcher",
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
                "y": 2,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 2,
                "dir": 3
            },
            {
                "type": "launcher",
                "x": 4,
                "y": 2,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 1,
                "dir": 2
            }
        ],
        "difficulty": "challenging",
        "template": "duplicate",
        "seed": 900465
    },
    {
        "id": 0,
        "name": "Fork in the Road",
        "hint": "Two boxes, two paths.",
        "layout": [
            ". B . . .",
            ". . . . .",
            ". . ~ . .",
            ". . . . ~",
            ". . . . A",
            ". . . . ."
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
                "count": 2,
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
                "type": "redirector",
                "x": 3,
                "y": 3,
                "dir": 2
            },
            {
                "type": "copycat",
                "x": 1,
                "y": 3,
                "dir": 1
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 4,
                "dir": 0
            }
        ],
        "difficulty": "easy",
        "template": "branching",
        "seed": 900496
    },
    {
        "id": 0,
        "name": "Cat-apult",
        "hint": "Some places need a lift.",
        "layout": [
            "# A . . . .",
            ". . . . . .",
            ". . ~ ~ . .",
            ". . . . # #",
            ". . . . ~ ."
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
                "type": "launcher",
                "x": 4,
                "y": 2,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 2,
                "dir": 3
            }
        ],
        "difficulty": "medium",
        "template": "airborne",
        "seed": 900527
    },
    {
        "id": 0,
        "name": "Meow Mix",
        "hint": "Everyone gets the treatment.",
        "layout": [
            "# . . . .",
            ". . . . .",
            ". . . . .",
            ". . . . .",
            ". A ~ . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 1,
                "cats": [
                    {
                        "color": "orange",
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
                        "size": "small",
                        "count": 2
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
                "type": "paint",
                "color": "black",
                "x": 1,
                "y": 1,
                "dir": 0
            },
            {
                "type": "smol",
                "x": 1,
                "y": 2,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "chaos",
        "seed": 900558
    },
    {
        "id": 0,
        "name": "Two for One",
        "hint": "One cat in, more cats out.",
        "layout": [
            ". . . . . .",
            "B . . . . .",
            "# . . . . .",
            ". . . . . .",
            "# . . . . .",
            "# A . . . .",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "left",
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
                "count": 4,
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
                "y": 3,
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
        "template": "duplicate",
        "seed": 900589
    },
    {
        "id": 0,
        "name": "Custom Order",
        "hint": "Spa treatment first, then delivery.",
        "layout": [
            ". . . . .",
            ". . . . .",
            ". . # . .",
            ". . # . .",
            ". . . . A",
            ". . . . ."
        ],
        "doors": [
            {
                "side": "top",
                "at": 1,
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
                "dir": 0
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
                "x": 1,
                "y": 2,
                "dir": 0
            },
            {
                "type": "smol",
                "x": 1,
                "y": 3,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 4,
                "dir": 0
            }
        ],
        "difficulty": "easy",
        "template": "transform",
        "seed": 900620
    },
    {
        "id": 0,
        "name": "Not Twins",
        "hint": "Same cat, different orders.",
        "layout": [
            ". . . B .",
            ". # ~ . ~",
            ". . . . .",
            ". . . . #",
            ". . . . .",
            ". . . A ."
        ],
        "doors": [
            {
                "side": "right",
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
                        "color": "orange",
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
                "type": "paint",
                "count": 1,
                "color": "white"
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
                "type": "paint",
                "color": "black",
                "x": 3,
                "y": 3,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "specialize",
        "seed": 900651
    },
    {
        "id": 0,
        "name": "Divide and Conquer II",
        "hint": "Two boxes, two paths.",
        "layout": [
            ". . . . . .",
            ". . . . # .",
            "# . . . A #",
            ". . ~ # B .",
            ". . . . . #",
            ". . . . . ."
        ],
        "doors": [
            {
                "side": "left",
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
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 3,
                "y": 1,
                "dir": 1
            },
            {
                "type": "copycat",
                "x": 3,
                "y": 2,
                "dir": 0
            },
            {
                "type": "redirector",
                "x": 1,
                "y": 2,
                "dir": 1
            },
            {
                "type": "launcher",
                "x": 1,
                "y": 3,
                "dir": 0
            }
        ],
        "difficulty": "medium",
        "template": "branching",
        "seed": 900682
    },
    {
        "id": 0,
        "name": "Fork in the Road Extreme",
        "hint": "Two boxes, two paths.",
        "layout": [
            ". B # . . .",
            ". . . A . .",
            ". . . ~ . .",
            ". # . . . .",
            ". . . . . .",
            "# . . . . .",
            ". . . ~ ~ ."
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
                "count": 5,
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
            }
        ],
        "solution": [
            {
                "type": "redirector",
                "x": 3,
                "y": 4,
                "dir": 1
            },
            {
                "type": "copycat",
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
                "x": 4,
                "y": 3,
                "dir": 2
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 3,
                "dir": 3
            },
            {
                "type": "redirector",
                "x": 2,
                "y": 1,
                "dir": 0
            },
            {
                "type": "launcher",
                "x": 1,
                "y": 5,
                "dir": 3
            }
        ],
        "difficulty": "challenging",
        "template": "branching",
        "seed": 900713
    }
];
