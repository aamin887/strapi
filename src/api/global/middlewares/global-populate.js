'use strict';

/**
 * `global-populate` middleware
 */

const populate = {
    banner: {
     populate: {
       link: true
     }
    },
    header: {
      populate: {
        logo: {
          populate: {
            image:{
              fields: ["url", "alternativeText"]
            }
          }
        },
        navItems: true,
        cta: true
      }
    },
    footer:{
      populate: {
          logo: {
            populate: {
              image: true,
            }
          },
          socialLinks: {
            populate: {
              image: {
                fields: ["url", "alternativeText"]
              }
            }
          }
      }
    }
};

module.exports = (config, { strapi }) => {
  // Add your own logic here.
  return async (ctx, next) => {
    strapi.log.info('In global-populate middleware.');
    console.log(ctx.query);

    ctx.query.populate = populate;

    await next();
  };
};