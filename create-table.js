import { sql } from "./db.js";

// sql`DROP TABLE IF EXISTS videos`.then(()=>{console.log('Excluded table!')})

sql`
    CREATE TABLE videos (
        id TEXT PRIMARY KEY,
        title TEXT,
        description TEXT,
        duration INT
    );
`.then(()=>{
    console.log('Criated table!')
})