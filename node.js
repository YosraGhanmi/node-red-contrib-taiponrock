module.exports = function(RED) {
function TaiponrockNode(config) {
RED.nodes.createNode(this,config);
var node = this;
node.on('input', function(msg) {

msg.payload = "Taiponrock";
console.log(msg.payload)
node.send(msg);
});
}
RED.nodes.registerType("taiponrock",TaiponrockNode);
}
