"use strict";
// Only supplemental directions; the 18 original transfer prompts/starter code remain unchanged.
const CHALLENGE_CLARIFICATIONS={
 "general-01":"Choose your own tray counts and seedling limit. Return or print the count that meets the challenge rule.",
 "game-development-01":"Choose your own health values and health limit. Return or print the count that meets the challenge rule.",
 "game-development-02":"Choose a starting balance, unit price and quantity. Subtract the total purchase cost from the starting balance. Test zero purchases."
};
function challengeClarification(card){return CHALLENGE_CLARIFICATIONS[card.id]??""}
