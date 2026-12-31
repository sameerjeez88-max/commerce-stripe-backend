// AI Email Reply Assistant — core logic
function replySubject(subject) {
  return subject.startsWith('Re:')?subject:'Re: '+subject;
}
module.exports = { replySubject };
