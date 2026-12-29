const cadet = {
	appt: "SCC",
	name: "Amit Poonia",
	course: 149,
	sports: ["Volleyball, Basketball, Hockey"],
	cgpa: 7.5
}
console.log(cadet);
console.log(typeof cadet);
console.log(cadet.appt);
console.log(cadet["name"]);
console.log(typeof cadet.name);
console.log(typeof cadet.course);
console.log(typeof cadet.sports);

cadet["appt"]="DCC";
cadet.name = "Gopal Balyan";
cadet.cgpa = 8.5;
console.log(cadet);

