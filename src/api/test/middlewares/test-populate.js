'use strict';

/**
 * `test-populate` middleware
 */

const populate ={ photo: true,
    link: {
      populate: {
        image: true
      }
    }};

module.exports = (config, { strapi }) => {
  // Add your own logic here.
  return async (ctx, next) => {
    strapi.log.info('In test-populate middleware.');
    // ctx
    ctx.query.populate = populate;
    // ctx
    await next();
  };
};
