// AI Product Description Generator — core logic
function seoTitle(name,benefit) {
  return (name+' | '+benefit).slice(0,60);
}
module.exports = { seoTitle };
