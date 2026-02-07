const officialChannels = require("../config/officialChannels");

module.exports = function isOfficialChannel(channelName, type) {
  if (!channelName || !type) return false;

  const list = officialChannels[type];
  if (!list) return false;

  return list.some(
    official =>
      channelName.toLowerCase().includes(official.toLowerCase())
  );
};
