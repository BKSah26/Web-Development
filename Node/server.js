var fs = require('fs');
var os = require('os');
var _ = require('lodash');

var user = os.userInfo();
console.log(user);

fs.appendFile("message.txt", "Hi " + user.username + "!\n", function() {
    console.log("File is updated.");
});

var notes = require('./notes.js');
console.log(notes.name);
console.log(notes.age);
var result = notes.add(10, 5);
console.log("Sum is: "+result);

var data = [1, 2, 3, 1, 3, 4, 5, 1, 2, 3, 4, 5, "1", "2", "3", "4", "5", "1", "4"];
var uniqueData = _.uniq(data);
console.log("Unique Data: " + uniqueData);

var length = uniqueData.length;
for (var i=0; i<length; i++){
    console.log("Data: "+uniqueData[i]);
    console.log("Is String: "+_.isString(uniqueData[i]));
}