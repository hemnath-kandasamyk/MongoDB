// $type – BSON Data Type Checking.

// $type checks the BSON data type of a particular field in a document.

db.collection.find({
    fieldName: {
        $type: "dataType"
    }
});

// find students whose marks field is stored as a number:

db.rec.find({
    marks: { $type: "number" }
});

// Find records where name is a string.

db.rec.find({
    name: { $type: "string" }
});

// Find records where active is Boolean.

db.rec.find({
    active: { $type: "bool" }
});

// Find records where skills is an array.

db.rec.find({
    skills: { $type: "array" }
});

// Find records where projects is an integer.

db.rec.find({
    projects : {$type : "int" }
});

// Multiple data types using an array

db.rec.find({
    marks: {
        $type: ["int", "double"]
    }
});

// type null in mongodb

db.typePractice.find({
    value: { $type: "null" }
});

