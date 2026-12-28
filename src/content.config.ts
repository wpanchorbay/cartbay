import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema({
			extend: z.object({
				// How-to guides only: what their row shows in the guide lists.
				guide: z
					.object({
						added: z.coerce.date(),
						label: z.string(),
						summary: z.string(),
					})
					.optional(),
			}),
		}),
	}),
};
