// AI Document QA Chatbot — core logic
function bestChunk(chunks) {
  return chunks.reduce((best,c)=>c.score>best.score?c:best,chunks[0]).id;
}
module.exports = { bestChunk };
