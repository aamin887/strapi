"use strict";

/**
 * `article-populate` middleware
 */

const populate = {
  featuredImage: {
    fields: ["alternativeText", "url"],
  },
};

module.exports = (config, { strapi }) => {
  // Add your own logic here.
  return async (ctx, next) => {
    strapi.log.info("In article-populate middleware.");
    console.log("hiii");
    ctx.query.populate = populate;

    await next();
  };
};
