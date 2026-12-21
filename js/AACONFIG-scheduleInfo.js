// This file defines the class periods and final exam days.

courseInfo.classPeriods = [
	{
		topic: new DoubleTopic("Lecture 1: Intro to Algorithms and Insertion Sort", "lectures/lecture01.html","Insertion Sort Pseudocode", "handouts/lecture01-insertalg.pdf"),
		reading: "Ch. 1, Ch. 2.1",
	},
	{
		topic: new TripleTopic("Lecture 2: Insertion Sort - Analysis", "lectures/lecture02.html", "Sort Visualization", "http://math.hws.edu/eck/js/sorting/xSortLab.html", "Bubble Sort Data (.csv)", "lectures/images/lecture02/BubbleData.csv"),
		reading: "Ch. 2.2",
	},
	{
		topic: new DoubleTopic("Lecture 3: Asymptotic Notation", "lectures/lecture03.html", "Assignment 1 Due", "assign/assign01.html"),
		reading: "Ch. 3",
	},
	{
		topic: new DoubleTopic("Lecture 4: Merge Sort", "lectures/lecture04.html", "Merge Sort Pseudocode", "handouts/lecture04-mergealg.pdf"),
		reading: "Ch. 2.3",
	},
	{
		topic: new FourTopic("Lecture 5: Master Theorem", "lectures/lecture05.html", "Master Theorem Reference", "handouts/lecture05-masterref.pdf", "Master Theorem Practice Activity", "handouts/lecture05-masteract.pdf", "Master Theorem Solution", "handouts/lecture05-masteract-sol.pdf"),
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
 		topic: new DoubleTopic("Lecture 6: Heapsort", "lectures/lecture06.html", "Heap Sort Pseudocode", "handouts/lecture06-heapalg.pdf"),
 		reading: "Ch. 6",
 	},
 	{
 		topic: new TripleTopic("Lecture 7: Quicksort and Linear Sorting", "lectures/lecture07.html", "Quick Sort Pseudocode", "handouts/lecture07-quickalg.pdf", "Counting Sort Pseudocode", "handouts/lecture07-countalg.pdf"),
 		reading: "Ch. 7",
 	},
 	{
 		topic: new FourTopic("Lecture 8: Dynamic Programming - Rod Cutting", "lectures/lecture08.html", "Rod Cutting Pseudocode", "handouts/lecture08-rodcutalg.pdf", "Rod Cutting Example", "handouts/lecture12-rodcutex.pdf", "Assignment 3 Due", "assign/assign03.html"),
 		reading: "Ch. 15",
 	},
 	{
 		topic: new FourTopic("Lecture 9: Dynamic Programming - LCS", "lectures/lecture09.html", "LCS Pseudocode", "handouts/lecture09-LCSalg.pdf", "LCS Example", "handouts/lecture09-LCSex.pdf", "LCS Practice Activity", "handouts/lecture09-LCSact.pdf", "LCS Solution", "handouts/lecture09-LCSact-sol.pdf"),
 		reading: "Ch. 15",
 	},
 	{
 		topic: new TripleTopic("Lecture 10: Greedy Algorithms - Activity Selection", "lectures/lecture10.html", "Greedy Activity Selection Pseudocode", "handouts/lecture10-actselalg.pdf", "Activity Selection Example", "handouts/lecture10-actselex.pdf"),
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
 		topic: new FiveTopic("Lecture 11: Graph Theory and Breadth First Search", "lectures/lecture11.html", "BFS Pseudocode", "handouts/lecture16-bfsalg.pdf", "BFS Example", "handouts/lecture16-bfsex.pdf", "BFS Practice Activity", "handouts/lecture16-bfsact.pdf", "BFS Solution", "handouts/lecture16-bfsact-sol.pdf"),
 		reading: "Appendix B.4, Ch. 22.2",
 	},
  	{
 		topic: new TenTopic("Lecture 12: Depth-First Search", "lectures/lecture17.html", "DFS Pseudocode", "handouts/lecture12-dfsalg.pdf", "DFS Example", "handouts/lecture12-dfsex.pdf", "DFS Practice Activity", "handouts/lecture12-dfsact.pdf", "DFS Solution", "handouts/lecture12-dfsact-sol.pdf", "DFS Application Pseudocode", "handouts/lecture12-dfsappalg.pdf", "DFS Application Examples", "handouts/lecture12-dfsappex.pdf", "DFS Application Practice Activity", "handouts/lecture12-dfsappact.pdf", "DFS Application Solution", "handouts/lecture12-dfsappact-sol.pdf", "Empirical Comparison Report Due - 3/12", "assign/emp_comp.html"),
 		reading: "Ch. 22.3&ndash;22.5"
 	},
 	{
 		topic: new TenTopic("Lecture 13: Minimum Spanning Trees", "lectures/lecture13.html", "Kruskal Pseudocode", "handouts/lecture13-Kruskalalg.pdf", "Kruskal Example", "handouts/lecture13-Kruskalex.pdf", "Kruskal Practice Activity", "handouts/lecture13-Kruskalact.pdf", "Kruskal Solution", "handouts/lecture13-Kruskalactsol.pdf", "Prim Pseudocode", "handouts/lecture13-Primalg.pdf", "Prim Example", "handouts/lecture13-Primex.pdf","Prim Practice Activity", "handouts/lecture13-Primact.pdf", "Prim Solution", "handouts/lecture13-Primactsol.pdf", "Assignment 5 Due", "assign/assign05.html"),
 		reading: "Ch. 23.1&ndash;23.2",
 	},
 	{
 		topic: new EightTopic("Lecture 14: Shortest Path", "lectures/lecture14.html", "Bellman-Ford Pseudocode", "handouts/lecture14-BellmanFordalg.pdf", "Bellman-Ford Example", "handouts/lecture14-BellmanFordex.pdf", "Dijkstra Pseudocode", "handouts/lecture14-Dijkstraalg.pdf", "Dijkstra Example", "handouts/lecture14-Dijkstraex.pdf", "SSSP Practice Activity", "handouts/lecture14-ssspact.pdf", "SSSP Solution", "handouts/lecture14-ssspactsol.pdf", "Floyd-Warshall Pseudocode", "handouts/lecture14-FloydWarshallalg.pdf"),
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
 		topic: new FiveTopic("Lecture 15: Maximal Flow", "lectures/lecture15.html", "Ford-Fulkerson Pseudocode", "handouts/lecture15-FordFulkersonalg.pdf", "Ford-Fulkerson (Edmonds-Karp) Example", "handouts/lecture15-FordFulkersonex.pdf", "Max Flow Practice Activity", "handouts/lecture15-maxflowact.pdf", "Max Flow Solution", "handouts/lecture15-maxflowactsol.pdf"),
 		reading: "Ch. 26.1&ndash;26.2",
 	},
 	{
 		topic: new Topic("Lecture 16: NP Completeness", "lectures/lecture16.html"),
 		reading: "Ch. 34.1&ndash;34.3",
 	},
 	{
 		topic: new FourTopic("Lecture 17: NP Complete Problems", "lectures/lecture17.html", "Clique Example", "handouts/lecture17-cliqueblank.pdf", "Vertex Cover and TSP Example", "handouts/lecture17-VerCovTSPex.pdf", "Assignment 7 Due", "assign/assign07.html"),
 		reading: "Ch. 34.4",
 	},
 	{
 		topic: new TripleTopic("Lecture 18: Approximation Algorithms", "lectures/lecture18.html", "Approx Vertex Cover Example", "handouts/lecture18-appvertcoverblank.pdf", "Approx TSP Example", "handouts/lecture18-approxTSPblank.pdf"),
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
