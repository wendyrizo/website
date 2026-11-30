import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const books = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/books" }),
    schema: z.object({
        title: z.string(),
        author: z.string(),
        finished: z.coerce.date().optional(),
        rating: z.number().min(1).max(5).optional(),
        quotes: z.array(
            z.object({
                text: z.string(),
            })
        ).default([]),
    }),
});

export const collections = { books };
