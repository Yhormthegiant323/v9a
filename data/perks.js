export const PERKS = [

/* COMBAT */
{
 id:"gunslinger",
 name:"Gunslinger",
 category:"combat",
 ranks:[
  "+2 Guns, Pistols -1 AP",
  "+3 Guns, Pistols -1 AP",
  "+4 Guns, Pistols -2 AP"
 ],
 requirements:[{minLevel:3,minSkills:{guns:3},minSpecial:{}}]
},
{
 id:"commando",
 name:"Commando",
 category:"combat",
 ranks:[
  "+2 Guns (Rifles), Ignore 1 DR",
  "+3 Guns (Rifles), Ignore 2 DR",
  "+4 Guns (Rifles), Ignore 3 DR"
 ],
 requirements:[{minLevel:3,minSkills:{guns:3},minSpecial:{}}]
},
{
 id:"shotgun_surgeon",
 name:"Shotgun Surgeon",
 category:"combat",
 ranks:[
  "Ignore 2 DR",
  "Ignore 3 DR",
  "Ignore 4 DR"
 ],
 requirements:[{minLevel:6,minSkills:{guns:4},minSpecial:{}}]
},
{
 id:"laser_commander",
 name:"Laser Commander",
 category:"combat",
 ranks:[
  "+1 hit/dmg (Energy)",
  "+2 hit/dmg (Energy)",
  "+3 hit/dmg (Energy)"
 ],
 requirements:[{minLevel:6,minSkills:{science:3},minSpecial:{}}]
},
{
 id:"demolition_expert",
 name:"Demolition Expert",
 category:"combat",
 ranks:[
  "+1 explosive dmg die",
  "+2 explosive dmg die",
  "+3 explosive dmg die"
 ],
 requirements:[{minLevel:3,minSkills:{explosives:3},minSpecial:{}}]
},
{
 id:"super_slam",
 name:"Super Slam",
 category:"combat",
 ranks:[
  "Knock prone on crit",
  "Knock prone on hit",
  "Stun on crit"
 ],
 requirements:[{minLevel:6,minSkills:{melee:3},minSpecial:{STR:7}}]
},
{
 id:"slayer",
 name:"Slayer",
 category:"combat",
 ranks:[
  "+1 melee/unarmed dmg",
  "+2 melee/unarmed dmg",
  "+3 melee/unarmed dmg"
 ],
 requirements:[{minLevel:6,minSkills:{melee:4},minSpecial:{AGI:6}}]
},
{
 id:"sniper",
 name:"Sniper",
 category:"combat",
 ranks:[
  "Ignore half cover",
  "Ignore 3/4 cover",
  "Ignore all cover"
 ],
 requirements:[{minLevel:6,minSkills:{guns:4},minSpecial:{PER:7}}]
},

/* STEALTH / MOBILITY */
{
 id:"ninja",
 name:"Ninja",
 category:"stealth_mobility",
 ranks:[
  "+2 Sneak +1d6",
  "+3 Sneak +2d6",
  "+4 Sneak +3d6"
 ],
 requirements:[{minLevel:1,minSkills:{sneak:2},minSpecial:{AGI:6}}]
},
{
 id:"silent_running",
 name:"Silent Running",
 category:"stealth_mobility",
 ranks:[
  "No move penalty",
  "+2 Sneak moving",
  "+3 Sneak moving"
 ],
 requirements:[{minLevel:6,minSkills:{sneak:4},minSpecial:{AGI:7}}]
},
{
 id:"thief",
 name:"Thief",
 category:"stealth_mobility",
 ranks:[
  "+2 Lockpick/Steal",
  "+3 Lockpick/Steal",
  "+4 Lockpick/Steal"
 ],
 requirements:[{minLevel:1,minSkills:{lockpick:2},minSpecial:{PER:6}}]
},
{
 id:"action_boy",
 name:"Action Boy",
 category:"stealth_mobility",
 ranks:[
  "+1 AP regen",
  "+2 AP regen",
  "+3 AP regen"
 ],
 requirements:[{minLevel:3,minSkills:{},minSpecial:{AGI:7}}]
},
{
 id:"ghostwalker",
 name:"Ghostwalker",
 category:"stealth_mobility",
 ranks:[
  "+2 Sneak dark",
  "+3 Sneak dark",
  "+4 Sneak dark"
 ],
 requirements:[{minLevel:6,minSkills:{sneak:4},minSpecial:{AGI:7}}]
},
{
 id:"backstabber",
 name:"Backstabber",
 category:"stealth_mobility",
 ranks:[
  "x2 melee sneak",
  "x2.5 melee sneak",
  "x3 melee sneak"
 ],
 requirements:[{minLevel:6,minSkills:{melee:4},minSpecial:{STR:6}}]
},
{
 id:"tunnel_rat",
 name:"Tunnel Rat",
 category:"stealth_mobility",
 ranks:[
  "+2 underground",
  "+3 underground",
  "+4 underground"
 ],
 requirements:[{minLevel:3,minSkills:{survival:3},minSpecial:{}}]
},
{
 id:"chameleon_skin",
 name:"Chameleon Skin",
 category:"stealth_mobility",
 ranks:[
  "Still invis",
  "+1 round move",
  "+2 round move"
 ],
 requirements:[{minLevel:10,minSkills:{sneak:5},minSpecial:{AGI:8}}]
},

/* SURVIVAL / MEDICINE */
{
 id:"hunter",
 name:"Hunter",
 category:"survival_medicine",
 ranks:[
  "+2 vs beasts",
  "+3 vs beasts",
  "+4 vs beasts"
 ],
 requirements:[{minLevel:1,minSkills:{survival:2},minSpecial:{}}]
},
{
 id:"rapid_metabolism",
 name:"Rapid Metabolism",
 category:"survival_medicine",
 ranks:[
  "+2 heal",
  "+3 heal",
  "+4 heal"
 ],
 requirements:[{minLevel:3,minSkills:{medicine:3},minSpecial:{}}]
},
{
 id:"toughness",
 name:"Toughness",
 category:"survival_medicine",
 ranks:[
  "+1 DR",
  "+2 DR",
  "+3 DR"
 ],
 requirements:[{minLevel:1,minSkills:{},minSpecial:{END:6}}]
},
{
 id:"field_medic",
 name:"Field Medic",
 category:"survival_medicine",
 ranks:[
  "Free stabilize",
  "Half AP stabilize",
  "Bonus heal"
 ],
 requirements:[{minLevel:3,minSkills:{medicine:3},minSpecial:{}}]
},

/* CRAFTING / TECH */
{
 id:"jury_rigging",
 name:"Jury Rigging",
 category:"crafting_technical",
 ranks:[
  "Repair w/ junk",
  "Cheaper repair",
  "No break"
 ],
 requirements:[{minLevel:3,minSkills:{repair:3},minSpecial:{}}]
},
{
 id:"scrapper",
 name:"Scrapper",
 category:"crafting_technical",
 ranks:[
  "+1 scrap",
  "+2 scrap",
  "+3 scrap"
 ],
 requirements:[{minLevel:1,minSkills:{},minSpecial:{INT:6}}]
},
{
 id:"weapon_artisan",
 name:"Weapon Artisan",
 category:"crafting_technical",
 ranks:[
  "+1 weapon",
  "+2 weapon",
  "+3 weapon"
 ],
 requirements:[{minLevel:6,minSkills:{repair:4},minSpecial:{INT:7}}]
},
{
 id:"computer_whiz",
 name:"Computer Whiz",
 category:"crafting_technical",
 ranks:[
  "Auto hack",
  "+1 terminal",
  "+2 terminal"
 ],
 requirements:[{minLevel:3,minSkills:{science:3},minSpecial:{INT:6}}]
}

];