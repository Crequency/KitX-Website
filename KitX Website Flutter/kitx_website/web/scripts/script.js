const initializing_tasks = new Promise(async (resolve, reject) => {
  const module_animation = await import("./animation/loading-manager.min.js");
  const loadingAnimationManager = new module_animation.default();
  loadingAnimationManager.beginLoadingAnimation();

  const module_wasm_utils = await import("./wasm/utils.min.js");
  const wasmUtils = new module_wasm_utils.default();
  if (!wasmUtils.checkWebAssemblySupport()) {
    window.location.href = "./sub/wasmerr/index.html";
  }
});
