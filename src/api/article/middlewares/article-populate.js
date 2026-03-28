"use strict";

/**
 * `article-populate` middleware
 */

const populate = {
  featuredImage: {
    fields: ["alternativeText", "url"],
  },
  author: {
    populate: {
      image: {
        fields: ["alternativeText", "url"],
      },
      articles: {
        fields: ["documentId", "title"],
      },
    },
  },
  contentTags: true,
};

module.exports = (config, { strapi }) => {
  // Add your own logic here.
  return async (ctx, next) => {
    strapi.log.info("In article-populate middleware.");

    ctx.query.populate = populate;

    await next();
  };
};
