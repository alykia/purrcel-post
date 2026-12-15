/**
 * GEN_Names
 * ---------
 * Short, silly names and one-line hints for generated levels, picked by template so a name
 * fits what happens (a copy level is never called "Spa Day").
 */
import type { TemplateId, Tier } from './GEN_Generator';

const NAMES: Record<TemplateId, string[]> = {
    directional: ['Return to Sender', 'Left at the Litter Box', 'Scenic Route', 'Turn Signal', 'Wrong Way, Kitty', 'Corner Office', 'Detour Ahead', 'Zig, Then Zag'],
    obstacle: ['Crate Expectations', 'Box Canyon', 'Mind the Crates', 'Obstacle Purrse', 'Warehouse Maze', 'Tight Squeeze', 'Puddle Hopper'],
    transform: ['Makeover Express', 'Spa Day', 'Fresh Coat', 'New Me, Who Dis', 'Glow Up', 'Paw-dicure', 'Custom Order', 'Some Assembly Required'],
    duplicate: ['Double Trouble', 'Unauthorized Cloning', 'Seeing Double', 'Two for One', 'Copy That', 'Purr-plicate'],
    branching: ['Fork in the Road', 'Split Shipment', 'Two Ways Home', 'Parting Purrs', 'Divide and Conquer'],
    specialize: ['Not Twins', 'Odd Cat Out', 'Same Cat, Different Day', 'Custom Clones', 'Sibling Rivalry'],
    airborne: ['Air Meow', 'Frequent Flyer', 'Over the Puddle', 'Cat-apult', 'Express Airmail', 'Fur-st Class'],
    teleport: ['Questionably Fast Shipping', 'Portal Purrsonnel', 'Beam Me Up, Kitty', 'Shortcut', 'Now You See Me'],
    mixed: ['Handle With Paws', 'The Chonkening', 'Fragile: Cat', 'Deluxe Package', 'Signature Required', 'Priority Purr'],
    chaos: ['Too Many Cats', 'Cat Rush Hour', 'Bulk Order', 'Meow Mix', 'Family Pack', 'Kitten Caboodle'],
    combo: ['The Works', 'Rube Goldbergian', 'Overnight Delivery', 'Purr-fect Storm', 'Department of Cats', 'Full Service', 'Kitty Logistics', 'Cat-astrophe Averted', 'Grand Central Purr', 'Paws and Effect', 'Mew Year Rush', 'Feline Fine Print'],
};

const TIER_SUFFIX: Record<Tier, string[]> = {
    easy: ['', '', ' Jr.', ' Lite'],
    medium: ['', '', ' II', ' Deluxe'],
    challenging: ['', ' Supreme', ' Extreme', ' Max'],
};

export const TEMPLATE_HINTS: Record<TemplateId, string[]> = {
    directional: ['Point kitty the right way.', 'Every slide counts.'],
    obstacle: ['Crates bonk. Plan around them.', 'Find the way through the warehouse.'],
    transform: ['Read the order. Make it so.', 'Spa treatment first, then delivery.'],
    duplicate: ['One cat in, more cats out.', 'The order says more than one.'],
    branching: ['Two boxes, two paths.', 'Split them up!'],
    specialize: ['Copies first, makeovers after.', 'Same cat, different orders.'],
    airborne: ['Some places need a lift.', 'Up and over!'],
    teleport: ['Questionably fast shipping.', 'Some walls need a shortcut.'],
    mixed: ['A little bit of everything.', 'Check the order twice.'],
    chaos: ['Here they come!', 'Everyone gets the treatment.'],
    combo: ['Everything you know. All at once.', 'Read every order before you build.', 'Some cats can share a machine.', 'Plan the whole route first.'],
};

export function levelName(r: () => number, tpl: TemplateId, tier: Tier): string {
    const list = NAMES[tpl];
    const base = list[Math.floor(r() * list.length)];
    const suf = TIER_SUFFIX[tier];
    return base + suf[Math.floor(r() * suf.length)];
}
