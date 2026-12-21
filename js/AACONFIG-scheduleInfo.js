// This file defines the class periods and final exam days.

courseInfo.classPeriods = [
	{
		topic: new Topic("Lecture 1: Intro to Algorithms and Insertion Sort", "lectures/lecture01.html"),
		reading: "Ch. 1, Ch. 2.1",
	},
	{
		topic: new DoubleTopic("Lecture 2: Insertion Sort - Analysis", "lectures/lecture02.html", "Sort Visualization", "http://math.hws.edu/eck/js/sorting/xSortLab.html"),
		reading: "Ch. 2.2",
	},
	{
		topic: new DoubleTopic("Lecture 3: Asymptotic Notation", "lectures/lecture03.html", "Assignment 1 Due", "assign/assign01.html"),
		reading: "Ch. 3",
	},
	{
		topic: new Topic("Lecture 4: Merge Sort", "lectures/lecture04.html"),
		reading: "Ch. 2.3",
	},
	{
		topic: new Topic("Lecture 5: Master Theorem", "lectures/lecture05.html"),
		reading: "Ch. 4.5",
	},
 	{
 		topic: new DoubleTopic("Exam 1 Review", "", "Assignment 2 Due", "assign/assign02.html"),
 		reading: "",
 	},
 	{
 		topic: new Topic("** Exam 1", "")
 	},
	{
 		topic: new Topic("Lecture 6: Heapsort", "lectures/lecture06.html"),
 		reading: "Ch. 6",
 	},
 	{
 		topic: new Topic("Lecture 7: Quicksort and Linear Sorting", "lectures/lecture07.html"),
 		reading: "Ch. 7",
 	},
 	{
 		topic: new DoubleTopic("Lecture 8: Dynamic Programming - Rod Cutting", "lectures/lecture08.html", "Assignment 3 Due", "assign/assign03.html"),
 		reading: "Ch. 15",
 	},
 	{
 		topic: new Topic("Lecture 9: Dynamic Programming - LCS", "lectures/lecture09.html"),
 		reading: "Ch. 15",
 	},
 	{
 		topic: new Topic("Lecture 10: Greedy Algorithms - Activity Selection", "lectures/lecture10.html"),
 		reading: "Ch. 16",
 	},
 	{
 		topic: new DoubleTopic("Exam 2 Review", "", "Assignment 4 Due", "assign/assign04.html"),
 		reading: "",
 	},
 	{
 		topic: new Topic("** Exam 2", "")
 	},
 	{
 		topic: new Topic("Lecture 11: Graph Theory and Breadth First Search", "lectures/lecture11.html"),
 		reading: "Appendix B.4, Ch. 22.2",
 	},
  	{
 		topic: new DoubleTopic("Lecture 12: Depth-First Search", "lectures/lecture12.html", "Empirical Comparison Report Due - 3/12", "assign/emp_comp.html"),
 		reading: "Ch. 22.3&ndash;22.5"
 	},
 	{
 		topic: new DoubleTopic("Lecture 13: Minimum Spanning Trees", "lectures/lecture13.html", "Assignment 5 Due", "assign/assign05.html"),
 		reading: "Ch. 23.1&ndash;23.2",
 	},
 	{
 		topic: new Topic("Lecture 14: Shortest Path", "lectures/lecture14.html", "Bellman-Ford Pseudocode"),
 		reading: "Ch. 24.1&ndash;24.2&ndash;24.3, 26.1",
 	},
 	{
 		topic: new DoubleTopic("Exam 3 Review", "", "Assignment 6 Due", "assign/assign06.html"),
 		reading: "",
 	},
 	{
 		topic: new Topic("** Exam 3", "")
 	},
 	{
 		topic: new Topic("Lecture 15: Maximal Flow", "lectures/lecture15.html"),
 		reading: "Ch. 26.1&ndash;26.2",
 	},
 	{
 		topic: new Topic("Lecture 16: NP Completeness", "lectures/lecture16.html"),
 		reading: "Ch. 34.1&ndash;34.3",
 	},
 	{
 		topic: new DoubleTopic("Lecture 17: NP Complete Problems", "lectures/lecture17.html", "Assignment 7 Due", "assign/assign07.html"),
 		reading: "Ch. 34.4",
 	},
 	{
 		topic: new Topic("Lecture 18: Approximation Algorithms", "lectures/lecture18.html"),
 		reading: "Ch. 35.1-35.2",
 	},
 	{
 		topic: new DoubleTopic("Exam 4 Review", "", "Assignment 8 Due", "assign/assign08.html"),
 		reading: "",
 	},
 	{
 		topic: new Topic("** Exam 4", "")
 	},
 	{
 		topic: new Topic("Machine Learning", "")
 	},
 	{
 		topic: new Topic("Machine Learning", "")
 	},
];

// The following is for the college-scheduled final exam.
// It is not used if final is on last day of class"
courseInfo.finalExamDates = [
		new FinalExamDay("Student Presentations 10:15am-12:15pm", new Date("05/04/2027 10:15:00")),
//		new FinalExamDay("103", new Date("12/13/2019 12:45:00")),
//		new FinalExamDay("104", new Date("12/13/2019 15:00:00"))
];

// vim:ts=2:
