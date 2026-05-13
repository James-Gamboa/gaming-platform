module.exports = [
  "[project]/lang/messages/en.json.[json].cjs [app-rsc] (ecmascript, async loader)",
  (__turbopack_context__) => {
    __turbopack_context__.v((parentImport) => {
      return Promise.all(
        ["server/chunks/ssr/lang_messages_en_json_[json]_cjs_02f8qcp._.js"].map(
          (chunk) => __turbopack_context__.l(chunk),
        ),
      ).then(() => {
        return parentImport(
          "[project]/lang/messages/en.json.[json].cjs [app-rsc] (ecmascript)",
        );
      });
    });
  },
  "[project]/lang/messages/es.json.[json].cjs [app-rsc] (ecmascript, async loader)",
  (__turbopack_context__) => {
    __turbopack_context__.v((parentImport) => {
      return Promise.all(
        ["server/chunks/ssr/lang_messages_es_json_[json]_cjs_0~0khh4._.js"].map(
          (chunk) => __turbopack_context__.l(chunk),
        ),
      ).then(() => {
        return parentImport(
          "[project]/lang/messages/es.json.[json].cjs [app-rsc] (ecmascript)",
        );
      });
    });
  },
];
