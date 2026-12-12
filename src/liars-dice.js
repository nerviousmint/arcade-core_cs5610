// bid is { quantity, face }. quantity is a positive integer, face is 1–6.
//count is the number of dice to roll
//random is a function that returns a random number between 0 and 1
export function rollDice(count, random = Math.random) {
    const dice = [];
    for (let i = 0; i < count; i++) {
        dice.push(1 + Math.floor(random() * 6));
    }
    return dice;
}

// compare the current bid with the previous bid
export function isHigherBid(bid, previousBid) {
    //if there is no previous bid, the current bid is higher
    if (previousBid == null) {
        return true;
    }
    //compare the number of dice
    if (bid.quantity > previousBid.quantity) {
        return true;
    }
    //if number equals,compare the face
    if (bid.quantity === previousBid.quantity && bid.face > previousBid.face) {
        return true;
    }
    return false;
}
//in resolveChallenge stage, count the number of matching dice
// 1 is wild: it matches every face except when the bid is on 1s
export function countMatching(allDice, face) {
    let matches = 0;
    for (const die of allDice) {
        if (die === face) {
            matches += 1;
        } else if (face !== 1 && die === 1) {
            matches += 1;
        }
    }
    return matches;
}
//compare the number of matching dice and get wins or loses
export function resolveChallenge(bid, allDice) {
    const matches = countMatching(allDice, bid.face);
    return {
        matches,
        bidHolds: matches >= bid.quantity,
    };
}
