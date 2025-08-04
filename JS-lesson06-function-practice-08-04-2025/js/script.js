var startMyDay = function () {
   return 'Time for tea and a shower!';
};

console.log(startMyDay());

var favoriteCookie = function (cookie) {
    return 'My favorite cookie is ${cookie}.';
};

console.log(favoriteCookie("Oatmeal"));

var introduce = function (name, occupation) {
    return '${name} has a degree that supports being a ${occupation} for a living.';
};

console.log(introduce("Bill", "lawyer"));

var hydrationFeedback = function () {
    var numGlasses = Number(prompt("How many glasses of water did you have today?"));
    if (numGlasses > 8) {
        alert("You drank enough water for the day.");
    } else {
        alert("Not bad. Not bad. Let's try for a bit more tomorrow.");
    };
};

hydrationFeedback();
