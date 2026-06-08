import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'caseStudy',
  title: 'Case Study',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project Name',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'client',
      title: 'Client',
      type: 'string',
    }),
    defineField({
      name: 'industry',
      title: 'Industry',
      type: 'string',
    }),
    defineField({
      name: 'resultStat',
      title: 'Result Stat',
      type: 'string',
      description: 'e.g. "300% Growth"',
    }),
    defineField({
      name: 'badge',
      title: 'Badge',
      type: 'string',
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'theProblem',
      title: 'Chapter 1: The Problem',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'theInsight',
      title: 'Chapter 2: The Insight',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'theSolution',
      title: 'Chapter 3: The Solution',
      type: 'array',
      of: [{type: 'block'}, {type: 'image'}],
    }),
    defineField({
      name: 'theResult',
      title: 'Chapter 4: The Result',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'owlFinalNote',
      title: 'Owl\'s Final Note',
      type: 'text',
    }),
  ],
})
