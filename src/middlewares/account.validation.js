import Joi from 'joi';

const roles = ['USER', 'MODERATOR', 'ADMINISTRATOR'];

const schemas = {
    createAccount: Joi.object({
        login: Joi.string().required(),
        password: Joi.string().required(),
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
    }),

    updateAccount: Joi.object({
        firstName: Joi.string(),
        lastName: Joi.string(),
    }).min(1),

    addRole: Joi.object({
        login: Joi.string().required(),
        role: Joi.string().valid(...roles).required(),
    }),

    deleteRole: Joi.object({
        login: Joi.string().required(),
        role: Joi.string().valid(...roles).required(),
    }),
};

const validate = (schemaName, target = 'body') => (req, res, next) => {
    const schema = schemas[schemaName];

    if (!schema) {
        return next(new Error('Invalid schema name'));
    }

    const { error } = schema.validate(req[target]);

    if (error) {
        return res.status(400).send({
            message: error.details[0].message,
            code: 400,
            status: 'Bad Request',
            timestamp: new Date().toISOString(),
            path: req.path
        });
    }

    return next();
};

export default validate;
export { schemas };