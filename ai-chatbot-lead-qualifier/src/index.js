// AI Chatbot Lead Qualifier — core logic
function leadScore(budget,timeline,fit) {
  return (budget?40:0)+(timeline?30:0)+(fit?30:0);
}
module.exports = { leadScore };
