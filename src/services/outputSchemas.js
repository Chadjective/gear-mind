// JSON schemas for structured outputs. Every object needs additionalProperties: false.
const object = (properties) => ({
  type: 'object',
  properties,
  required: Object.keys(properties),
  additionalProperties: false
});
const array = (items) => ({ type: 'array', items });
const string = { type: 'string' };
const integer = { type: 'integer' };
const nullable = (schema) => ({ anyOf: [schema, { type: 'null' }] });

export const CURRICULUM_SCHEMA = object({
  title: string,
  description: string,
  estimatedTotalTime: integer,
  modules: array(object({
    id: string,
    title: string,
    description: string,
    order: integer,
    estimatedTime: integer,
    lessons: array(object({
      id: string,
      moduleId: string,
      title: string,
      order: integer,
      estimatedTime: integer,
      prerequisites: array(string),
      objectives: array(string)
    }))
  }))
});

export const LESSON_SCHEMA = object({
  conceptExplanation: string,
  steps: array(object({ order: integer, instruction: string, tip: nullable(string) })),
  exercise: object({ title: string, description: string, successCriteria: string }),
  selfCheckQuestions: array(object({
    id: string,
    question: string,
    type: { type: 'string', enum: ['yes_no', 'multiple_choice'] },
    options: nullable(array(string)),
    correctAnswer: { anyOf: [string, integer] }
  })),
  nextSteps: string
});
