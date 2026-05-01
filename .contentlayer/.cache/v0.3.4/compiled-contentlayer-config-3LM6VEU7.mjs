// contentlayer.config.ts
import { defineDocumentType, makeSource } from "contentlayer/source-files";
var BlogPost = defineDocumentType(() => ({
  name: "BlogPost",
  filePathPattern: "posts/**/*.mdx",
  fields: {
    title: { type: "string", required: true },
    excerpt: { type: "string", required: true },
    category: { type: "string", required: true },
    tags: { type: "list", of: { type: "string" }, required: true },
    author: { type: "string", required: true },
    publishedAt: { type: "string", required: true },
    readingTime: { type: "number", required: true },
    featured: { type: "boolean", default: false },
    coverImage: { type: "string", required: true }
  },
  computedFields: {
    slug: { type: "string", resolve: (doc) => doc._raw.sourceFileName.replace(/\.mdx$/, "") }
  }
}));
var contentlayer_config_default = makeSource({
  contentDirPath: "content",
  documentTypes: [BlogPost]
});
export {
  BlogPost,
  contentlayer_config_default as default
};
//# sourceMappingURL=compiled-contentlayer-config-3LM6VEU7.mjs.map
