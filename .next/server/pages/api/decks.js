"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/api/decks";
exports.ids = ["pages/api/decks"];
exports.modules = {

/***/ "@prisma/client":
/*!*********************************!*\
  !*** external "@prisma/client" ***!
  \*********************************/
/***/ ((module) => {

module.exports = require("@prisma/client");

/***/ }),

/***/ "(api)/./src/pages/api/decks/index.ts":
/*!**************************************!*\
  !*** ./src/pages/api/decks/index.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ handler)\n/* harmony export */ });\n/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @prisma/client */ \"@prisma/client\");\n/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_prisma_client__WEBPACK_IMPORTED_MODULE_0__);\n\nconst prisma = new _prisma_client__WEBPACK_IMPORTED_MODULE_0__.PrismaClient();\nasync function handler(req, res) {\n    try {\n        if (req.method === \"GET\") {\n            const decks = await prisma.deck.findMany({\n                include: {\n                    cards: true\n                },\n                orderBy: {\n                    createdAt: \"desc\"\n                }\n            });\n            return res.status(200).json(decks);\n        }\n        if (req.method === \"POST\") {\n            const { name, category } = req.body;\n            const deck = await prisma.deck.create({\n                data: {\n                    name,\n                    category\n                }\n            });\n            return res.status(201).json(deck);\n        }\n        res.setHeader(\"Allow\", [\n            \"GET\",\n            \"POST\"\n        ]);\n        res.status(405).end(`Method ${req.method} Not Allowed`);\n    } catch (error) {\n        console.error(error);\n        res.status(500).json({\n            error: \"Server error\"\n        });\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9zcmMvcGFnZXMvYXBpL2RlY2tzL2luZGV4LnRzIiwibWFwcGluZ3MiOiI7Ozs7OztBQUM2QztBQUU3QyxNQUFNQyxTQUFTLElBQUlELHdEQUFZQTtBQUVoQixlQUFlRSxRQUFRQyxHQUFtQixFQUFFQyxHQUFvQjtJQUM3RSxJQUFJO1FBQ0YsSUFBSUQsSUFBSUUsTUFBTSxLQUFLLE9BQU87WUFDeEIsTUFBTUMsUUFBUSxNQUFNTCxPQUFPTSxJQUFJLENBQUNDLFFBQVEsQ0FBQztnQkFBRUMsU0FBUztvQkFBRUMsT0FBTztnQkFBSztnQkFBR0MsU0FBUztvQkFBRUMsV0FBVztnQkFBTztZQUFFO1lBQ3BHLE9BQU9SLElBQUlTLE1BQU0sQ0FBQyxLQUFLQyxJQUFJLENBQUNSO1FBQzlCO1FBRUEsSUFBSUgsSUFBSUUsTUFBTSxLQUFLLFFBQVE7WUFDekIsTUFBTSxFQUFFVSxJQUFJLEVBQUVDLFFBQVEsRUFBRSxHQUFHYixJQUFJYyxJQUFJO1lBQ25DLE1BQU1WLE9BQU8sTUFBTU4sT0FBT00sSUFBSSxDQUFDVyxNQUFNLENBQUM7Z0JBQUVDLE1BQU07b0JBQUVKO29CQUFNQztnQkFBUztZQUFFO1lBQ2pFLE9BQU9aLElBQUlTLE1BQU0sQ0FBQyxLQUFLQyxJQUFJLENBQUNQO1FBQzlCO1FBRUFILElBQUlnQixTQUFTLENBQUMsU0FBUztZQUFDO1lBQU87U0FBTztRQUN0Q2hCLElBQUlTLE1BQU0sQ0FBQyxLQUFLUSxHQUFHLENBQUMsQ0FBQyxPQUFPLEVBQUVsQixJQUFJRSxNQUFNLENBQUMsWUFBWSxDQUFDO0lBQ3hELEVBQUUsT0FBT2lCLE9BQU87UUFDZEMsUUFBUUQsS0FBSyxDQUFDQTtRQUNkbEIsSUFBSVMsTUFBTSxDQUFDLEtBQUtDLElBQUksQ0FBQztZQUFFUSxPQUFPO1FBQWU7SUFDL0M7QUFDRiIsInNvdXJjZXMiOlsid2VicGFjazovL290LWRlY2stZ2FtZS8uL3NyYy9wYWdlcy9hcGkvZGVja3MvaW5kZXgudHM/MWQ2OSJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgdHlwZSB7IE5leHRBcGlSZXF1ZXN0LCBOZXh0QXBpUmVzcG9uc2UgfSBmcm9tICduZXh0J1xuaW1wb3J0IHsgUHJpc21hQ2xpZW50IH0gZnJvbSAnQHByaXNtYS9jbGllbnQnXG5cbmNvbnN0IHByaXNtYSA9IG5ldyBQcmlzbWFDbGllbnQoKVxuXG5leHBvcnQgZGVmYXVsdCBhc3luYyBmdW5jdGlvbiBoYW5kbGVyKHJlcTogTmV4dEFwaVJlcXVlc3QsIHJlczogTmV4dEFwaVJlc3BvbnNlKSB7XG4gIHRyeSB7XG4gICAgaWYgKHJlcS5tZXRob2QgPT09ICdHRVQnKSB7XG4gICAgICBjb25zdCBkZWNrcyA9IGF3YWl0IHByaXNtYS5kZWNrLmZpbmRNYW55KHsgaW5jbHVkZTogeyBjYXJkczogdHJ1ZSB9LCBvcmRlckJ5OiB7IGNyZWF0ZWRBdDogJ2Rlc2MnIH0gfSlcbiAgICAgIHJldHVybiByZXMuc3RhdHVzKDIwMCkuanNvbihkZWNrcylcbiAgICB9XG5cbiAgICBpZiAocmVxLm1ldGhvZCA9PT0gJ1BPU1QnKSB7XG4gICAgICBjb25zdCB7IG5hbWUsIGNhdGVnb3J5IH0gPSByZXEuYm9keVxuICAgICAgY29uc3QgZGVjayA9IGF3YWl0IHByaXNtYS5kZWNrLmNyZWF0ZSh7IGRhdGE6IHsgbmFtZSwgY2F0ZWdvcnkgfSB9KVxuICAgICAgcmV0dXJuIHJlcy5zdGF0dXMoMjAxKS5qc29uKGRlY2spXG4gICAgfVxuXG4gICAgcmVzLnNldEhlYWRlcignQWxsb3cnLCBbJ0dFVCcsICdQT1NUJ10pXG4gICAgcmVzLnN0YXR1cyg0MDUpLmVuZChgTWV0aG9kICR7cmVxLm1ldGhvZH0gTm90IEFsbG93ZWRgKVxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoZXJyb3IpXG4gICAgcmVzLnN0YXR1cyg1MDApLmpzb24oeyBlcnJvcjogJ1NlcnZlciBlcnJvcicgfSlcbiAgfVxufVxuIl0sIm5hbWVzIjpbIlByaXNtYUNsaWVudCIsInByaXNtYSIsImhhbmRsZXIiLCJyZXEiLCJyZXMiLCJtZXRob2QiLCJkZWNrcyIsImRlY2siLCJmaW5kTWFueSIsImluY2x1ZGUiLCJjYXJkcyIsIm9yZGVyQnkiLCJjcmVhdGVkQXQiLCJzdGF0dXMiLCJqc29uIiwibmFtZSIsImNhdGVnb3J5IiwiYm9keSIsImNyZWF0ZSIsImRhdGEiLCJzZXRIZWFkZXIiLCJlbmQiLCJlcnJvciIsImNvbnNvbGUiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(api)/./src/pages/api/decks/index.ts\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("(api)/./src/pages/api/decks/index.ts"));
module.exports = __webpack_exports__;

})();