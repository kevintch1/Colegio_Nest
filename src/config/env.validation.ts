import Joi from 'joi'
export type NodeEnv = 'development';

export interface EnvVars {
    NODE_ENV: NodeEnv;
    DATABASE_URL: string;
    JWT_SECRET: string;
    PORT: number;
    API_PREFIX: string;
    JWT_EXPIRES_IN: string;
    BCRYPT_SALT_ROUNDS: number;
    SCHOOL_NAME: string;
    MIN_PASSING_GRADE1: number;
    MAX_STUDENTS_PER_COURSE: number;
}
export const envValidationSchema = Joi.object<EnvVars, true>({
    NODE_ENV: Joi.string()
        .valid('development')
        .default('development'),

    DATABASE_URL: Joi.string()
        .required(),

    JWT_SECRET: Joi.string()
        .required(),

    PORT: Joi.number()
        .port()
        .default(3000),

    API_PREFIX: Joi.string()
        .default('api'),

    JWT_EXPIRES_IN: Joi.string()
        .default('8h'),

    BCRYPT_SALT_ROUNDS: Joi.number()
        .integer()
        .min(1)
        .default(10),

    SCHOOL_NAME: Joi.string()
        .required(),

    MIN_PASSING_GRADE1: Joi.number()
        .min(0)
        .required(),

    MAX_STUDENTS_PER_COURSE: Joi.number()
        .integer()
        .positive()
        .required(),
});

export const envValidationOptions = {
    allowUnknown: true,
    abortEarly: false,
};