import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {

    await knex("courses").insert([
        { name: "CSS"},
        { name: "Express.js"},
        { name: "JavaScript"},
        { name: "TypeScript"},
        { name: "React"},
        { name: "Node.js"},
        { name: "Git"},
        { name: "GitHub"},
        { name: "Database"},
    ]);
};
