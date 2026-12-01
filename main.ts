// One Pack, One Seriously Upgraded Bowl
// Writes the recipe to /output/entry.txt (the file the judge reads).
// Entry: "Peanut-Miso Golden Hour Bowl" — one pack of instant noodles,
// upgraded with a peanut-butter and miso broth, a jammy egg, peas,
// spring onion, sesame and crispy shallots.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `PEANUT-MISO GOLDEN HOUR BOWL — one pack instant noodles.

BROTH: 1 tbsp peanut butter, 1 tsp white miso, 1 tsp chilli crisp, juice of 1/2 lime.
PROTEIN: 1 egg. VEG: 40 g frozen peas, 1 spring onion, sliced.
TOPPINGS: 1 tsp sesame seeds, 1 tsp crispy shallots.

1. Boil 400 ml water on high. Add egg, boil 6 1/2 min, lift out into cold water.
2. Cook noodles in the same water 2 min on medium-high. Stir in the sachet, peanut butter and miso till silky gold.
3. Add peas, cook 1 min. Off heat, stir in chilli crisp and lime.
4. Serve, halve the peeled egg on top, scatter onion, sesame, shallots.

VARIATIONS: (1) Tahini instead of peanut butter, plus a pinch of smoked paprika. (2) 50 g sweetcorn instead of peas, plus 1 tsp honey.

TIPS: (1) Whisk peanut butter and miso into a spoonful of hot broth first so it melts smooth. (2) Stop noodles 30 seconds early — they finish in the broth and stay springy, never soggy. (3) Lime and chilli crisp go in last, off heat, so the acid stays bright.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
