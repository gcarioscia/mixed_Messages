let fictionalCharacter = {
    nationality: ["American", "Canadian", "Mexican", "Brazilian", "Argentinian", "British", "French", "German", "Italian", "Spanish"],

    profession: ["Engineer", "Doctor", "Artist", "Teacher", "Chef", "Musician", "Writer", "Designer", "Photographer", "Developer"],

    hobby: ["painting", "cycling", "hiking", "gaming", "cooking", "reading", "traveling", "swimming", "dancing", "gardening"],

    personalityTrait: ["adventurous", "creative", "thoughtful", "energetic", "curious", "kind", "ambitious", "funny", "reliable", "optimistic"],

    country: ["United States", "Canada", "Mexico", "Brazil", "Argentina", "United Kingdom", "France", "Germany", "Italy", "Spain"]
};

function getRandomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function generateCharacter() {
    nationality = getRandomElement(fictionalCharacter.nationality),
    profession = getRandomElement(fictionalCharacter.profession),
    hobby = getRandomElement(fictionalCharacter.hobby),
    personalityTrait = getRandomElement(fictionalCharacter.personalityTrait),
    country = getRandomElement(fictionalCharacter.country)

    return `You are a ${nationality} ${profession} who loves ${hobby}. You are known for being very ${personalityTrait} and you live in ${country}!`;
}

console.log(generateCharacter());