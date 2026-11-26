// Runs only the first time the database volume is created.
db = db.getSiblingDB('bikeshopconnect');
db.createCollection('users');
