"use strict";
const mount = document.getElementById("swagger-ui");
async function displayDocs() {
  try {
    const response = await fetch("./swagger.json", {credentials:"omit"});
    if (!response.ok) throw new Error("OpenAPI file unavailable");
    const spec = await response.json();
    SwaggerUIBundle({
      spec, dom_id:"#swagger-ui", layout:"BaseLayout",
      deepLinking:true, docExpansion:"list", defaultModelsExpandDepth:1,
      supportedSubmitMethods:[], tryItOutEnabled:false, validatorUrl:null,
      persistAuthorization:false, queryConfigEnabled:false,
      requestInterceptor:() => { throw new Error("This page is read-only."); },
      onComplete:() => {
        const section = mount.querySelector("section.models");
        if (section) section.id = "models";
      }
    });
  } catch {
    mount.textContent = "Unable to display the API reference. Reload this page or download the OpenAPI JSON file.";
  }
}
displayDocs();
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click",event => {
    const target = link.hash === "#models" ? document.querySelector("section.models") :
      document.getElementById("operations-tag-" + link.hash.slice(2));
    if (!target) return;
    event.preventDefault();
    const toggle = target.querySelector('button[aria-expanded="false"]');
    if (toggle) toggle.click();
    target.scrollIntoView({block:"start"});
    history.replaceState(null, "", link.hash);
  });
});
