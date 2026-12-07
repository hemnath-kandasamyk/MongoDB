// regex used for Pattern Matching 

db.rec.find({
    name: { $regex: "PATTERN" }
});

// $regex : '^n' starts with n

db.rec.find(
    {
        name : { $regex : '^A' }
    }
);

// $regex : 'n$' ends with n

db.rec.find(
    {
        name : { $regex : 'a$'}
    }
);

// Find names containing exactly four characters.

db.rec.find({
    name: { $regex: "^....$" }
});

// Find names starting with A, B or C.

db.rec.find({
    name: { $regex: "^[ABC]" }
});

// Find names that start with a letter between A and M inclusive.

db.rec.find({
    name: { $regex: "^[A-M]" }
});

// Quantifiers – How many characters?

// Names containing at least 5 characters

db.rec.find({
    name: { $regex: "^.{5,}$" }
});

//Names starting with A and having at least 3 more characters

db.rec.find({
    name: { $regex: "^A.{3,}$" }
});

// Names with exactly 5 characters

db.rec.find({
    name: { $regex: "^.{5}$" }
});

// Case-insensitive matching

db.rec.find({
    name: {
        $regex: "^a",
        $options: "i"
    }
});
