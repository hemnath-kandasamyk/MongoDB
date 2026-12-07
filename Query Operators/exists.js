// It checks whether a particular field exists inside a MongoDB document.

// syntax

db.collection.find({
    fieldName: { $exists: true }
});

// Find students having a projects field.

db.rec.find({
    projects: { $exists: true }
});

// Find students who don't have a salary field.

db.rec.find({
    salary: { $exists: false }
});

// Find students whose marks field exists and whose marks are greater than 80.
db.rec.find({
    marks: {
        $exists: true,
        $gt: 80
    }
});

// Find students with a skills field containing an array.

db.rec.find({
    skills: {
        $exists: true,
        $type: "array"
    }
});
