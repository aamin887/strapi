"use strict";

/**
 * `page-populate` middleware
 */

const populate = {
  blocks: {
    on: {
      "blocks.hero": {
        populate: {
          links: true,
          image: {
            fields: ["alternativeText", "url"],
          },
        },
      },
      "blocks.section-heading": true,
      "blocks.card-grid": {
        populate: {
          card: true,
        },
      },
      "blocks.content-with-image": {
        populate: {
          links: true,
          image: {
            fields: ["alternativeText", "url"],
          },
        },
      },
      "blocks.markdown": true,
      "blocks.person-content": {
        populate: {
          image: {
            fields: ["alternativeText", "url"],
          },
        },
      },
      "blocks.faqs": {
        populate: {
          faq: true,
        },
      },
      "blocks.newsletter": true,
      "layout.header": true,
    },
  },
};

module.exports = (config, { strapi }) => {
  // Add your own logic here.
  return async (ctx, next) => {
    strapi.log.info("In page-populate middleware.");
    ctx.query.populate = populate;
    await next();
  };
};
